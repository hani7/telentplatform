from unittest.mock import patch
from django.core import mail

from django.test import TestCase, override_settings
from django.template.loader import render_to_string
from django.urls import reverse

from .forms import BaseRegisterForm
from .models import OTPCode, User
from .utils import EmailDeliveryError, send_otp_email


class LanguagePersistenceTests(TestCase):
    def test_first_page_and_auth_pages_use_the_same_persistent_key(self):
        for url_name, script_name in (
            ("home", "js/welcome.js"),
            ("accounts:login", "js/registration.js"),
            ("accounts:register_role", "js/registration.js"),
        ):
            with self.subTest(url_name=url_name):
                response = self.client.get(reverse(url_name))
                self.assertEqual(response.status_code, 200)
                self.assertContains(response, script_name)

    def test_global_layout_loads_persistent_language_runtime(self):
        rendered = render_to_string("base.html")
        self.assertIn("js/i18n.js", rendered)


@override_settings(SECURE_SSL_REDIRECT=False)
class RegistrationTests(TestCase):
    def payload(self, **changes):
        data = {
            "email": "talent@example.com", "username": "newtalent",
            "first_name": "New", "last_name": "Talent",
            "password1": "football-strong-2026", "password2": "football-strong-2026",
            "terms": "on",
        }
        return {**data, **changes}

    @override_settings(EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend")
    def test_password_reset_email_contains_styled_and_plain_versions(self):
        user = User.objects.create_user(
            username="reset-test", email="reset@example.com", password="football-strong-2026"
        )
        response = self.client.post(reverse("accounts:password_reset"), {"email": user.email})
        self.assertRedirects(response, reverse("accounts:password_reset_done"))
        self.assertEqual(len(mail.outbox), 1)
        message = mail.outbox[0]
        reset_link = next(line for line in message.body.splitlines() if "/accounts/reset/" in line)
        html, content_type = message.alternatives[0]
        self.assertEqual(content_type, "text/html")
        self.assertIn(f'href="{reset_link}"', html)
        self.assertIn("footop-logo-asset1-v2.png", html)

    def test_role_selection_routes_and_forms(self):
        response = self.client.get(reverse("accounts:register_role"))
        self.assertContains(response, 'name="role"', count=4)
        for role in User.Role.values:
            url = reverse(f"accounts:register_{role.lower()}")
            response = self.client.post(reverse("accounts:register_role"), {"role": role})
            self.assertRedirects(response, url)
            response = self.client.get(url)
            self.assertContains(response, f'data-role="{role}"')
            if role == User.Role.CLUB:
                self.assertEqual(list(response.context["form"].fields), [
                    "email", "username", "first_name", "password1", "password2",
                ])
                self.assertContains(response, "Nom du club")
                self.assertNotContains(response, 'name="terms"')
            else:
                self.assertContains(response, 'name="password2"')
                self.assertContains(response, 'name="terms"')

    @patch("accounts.views._send_otp_email")
    def test_club_registration_requires_matching_password_confirmation(self, send_email):
        password = "football-strong-2026"
        url = reverse("accounts:register_club")
        data = {
            "email": "club@example.com",
            "username": "newclub",
            "first_name": "New Club",
            "password1": password,
        }
        for confirmation in ("", "different-password"):
            with self.subTest(confirmation=confirmation):
                response = self.client.post(url, {**data, "password2": confirmation})
                self.assertContains(response, 'id="id_password2_error"')
                self.assertFalse(User.objects.filter(username="newclub").exists())
        send_email.assert_not_called()

        response = self.client.post(url, {**data, "password2": password})
        self.assertRedirects(response, reverse("accounts:verify_otp"), fetch_redirect_response=False)
        user = User.objects.get(username="newclub", role=User.Role.CLUB)
        self.assertTrue(user.check_password(password))
        from clubs.models import ClubProfile
        self.assertTrue(ClubProfile.objects.filter(user=user, club_name="New Club").exists())
        send_email.assert_called_once()

    def test_password_confirmation_and_displayed_requirements(self):
        for changes, field in (
            ({"password2": "different-password"}, "password2"),
            ({"password1": "short", "password2": "short"}, "password1"),
            ({"terms": ""}, "terms"),
            ({"email": ""}, "email"),
        ):
            with self.subTest(field=field):
                form = BaseRegisterForm(self.payload(**changes))
                self.assertFalse(form.is_valid())
                self.assertIn(field, form.errors)

    def test_invalid_form_preserves_input_without_creating_user(self):
        response = self.client.post(reverse("accounts:register_player"), self.payload(password2="wrong"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'value="newtalent"')
        self.assertContains(response, 'id="id_password2_error"')
        self.assertFalse(User.objects.exists())

    @patch("accounts.utils.send_mail", return_value=1)
    def test_otp_mail_waits_for_confirmed_delivery(self, send_mail):
        user = User.objects.create_user(
            username="mail-test", email="mail@example.com", password="strong-password-2026"
        )
        self.assertTrue(send_otp_email(user, "123456"))
        send_mail.assert_called_once()
        mail_kwargs = send_mail.call_args.kwargs
        self.assertIn("html_message", mail_kwargs)
        self.assertIn("123456", mail_kwargs["html_message"])
        self.assertIn("footop-logo-asset1-v2.png", mail_kwargs["html_message"])

    @patch("accounts.views._send_otp_email", side_effect=EmailDeliveryError("SMTP unavailable"))
    def test_resend_reports_delivery_failure_instead_of_false_success(self, send_email):
        user = User.objects.create_user(
            username="retry-test", email="retry@example.com", password="strong-password-2026"
        )
        session = self.client.session
        session["otp_user_id"] = user.pk
        session["otp_role"] = User.Role.PLAYER
        session.save()

        response = self.client.post(reverse("accounts:resend_otp"), follow=True)

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Impossible d")
        self.assertContains(response, 'class="error-summary"')
        self.assertTrue(self.client.session["otp_delivery_failed"])

    @patch("accounts.views._send_otp_email")
    def test_valid_registration_creates_profile_and_continues_to_otp(self, send_email):
        for role in User.Role.values:
            with self.subTest(role=role):
                username = f"new_{role.lower()}"
                response = self.client.post(
                    reverse(f"accounts:register_{role.lower()}"), self.payload(username=username),
                )
                self.assertRedirects(response, reverse("accounts:verify_otp"))
                user = User.objects.get(username=username)
                self.assertEqual(user.role, role)
                self.assertTrue(user.check_password("football-strong-2026"))
                self.assertTrue(hasattr(user, f"{role.lower()}_profile"))
                self.assertTrue(OTPCode.objects.filter(user=user, is_used=False).exists())
                self.assertEqual(self.client.session["otp_user_id"], user.pk)
        self.assertEqual(send_email.call_count, 4)

    @patch("accounts.views._send_otp_email")
    def test_test_email_can_register_and_login_multiple_actors(self, send_email):
        test_email = "rezegahmed@hotmail.fr"
        for idx, role in enumerate(User.Role.values, start=1):
            username = f"ahmed_{role.lower()}"
            password = f"football-pass-{idx}-2026"
            response = self.client.post(
                reverse(f"accounts:register_{role.lower()}"),
                self.payload(
                    email=test_email,
                    username=username,
                    password1=password,
                    password2=password,
                ),
            )
            self.assertRedirects(response, reverse("accounts:verify_otp"))
            user = User.objects.get(username=username)
            self.assertEqual(user.email, test_email)
            self.assertEqual(user.role, role)

        self.assertEqual(User.objects.filter(email=test_email).count(), 4)
        self.assertEqual(send_email.call_count, 4)

        # Login by username works for each actor, and login by shared email resolves matching password
        for idx, role in enumerate(User.Role.values, start=1):
            username = f"ahmed_{role.lower()}"
            password = f"football-pass-{idx}-2026"
            self.client.logout()
            login_by_username = self.client.post(
                reverse("accounts:login"),
                {"username": username, "password": password},
            )
            self.assertEqual(login_by_username.status_code, 302)
            self.assertEqual(int(self.client.session["_auth_user_id"]), User.objects.get(username=username).pk)

            self.client.logout()
            login_by_email = self.client.post(
                reverse("accounts:login"),
                {"username": test_email, "password": password},
            )
            self.assertEqual(login_by_email.status_code, 302)
            self.assertEqual(int(self.client.session["_auth_user_id"]), User.objects.get(username=username).pk)

    @patch("accounts.views._send_otp_email")
    def test_default_otp_000000_for_test_email(self, send_email):
        response = self.client.post(
            reverse("accounts:register_player"),
            self.payload(email="rezegahmed@hotmail.fr", username="ahmed_otp_player"),
        )
        self.assertRedirects(response, reverse("accounts:verify_otp"))
        user = User.objects.get(username="ahmed_otp_player")
        otp = OTPCode.objects.get(user=user, is_used=False)
        self.assertEqual(otp.code, "000000")
        send_email.assert_called_once_with(user, "000000")

        # OTP page pre-fills 0 0 0 0 0 0 and hidden otp_code="000000"
        otp_page = self.client.get(reverse("accounts:verify_otp"))
        self.assertEqual(otp_page.status_code, 200)
        self.assertContains(otp_page, 'value="0"', count=6)
        self.assertContains(otp_page, 'id="otp_code" value="000000"')

        # Resending also generates 000000
        resend_resp = self.client.post(reverse("accounts:resend_otp"))
        self.assertRedirects(resend_resp, reverse("accounts:verify_otp"))
        self.assertEqual(
            OTPCode.objects.filter(user=user, is_used=False).latest("created_at").code,
            "000000",
        )

        # Submitting 000000 verifies the account and logs in
        verify_resp = self.client.post(reverse("accounts:verify_otp"), {"otp_code": "000000"})
        self.assertRedirects(verify_resp, reverse("players:profile_edit"))
        user.refresh_from_db()
        self.assertTrue(user.is_verified)

        # Normal emails do NOT get pre-filled 000000 on the OTP page
        self.client.logout()
        self.client.post(
            reverse("accounts:register_player"),
            self.payload(email="normal@example.com", username="normal_otp_player"),
        )
        normal_otp_page = self.client.get(reverse("accounts:verify_otp"))
        self.assertNotContains(normal_otp_page, 'id="otp_code" value="000000"')
