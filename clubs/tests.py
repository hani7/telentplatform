from django.contrib.auth import get_user_model
from django.core import signing
from django.test import TestCase, override_settings
from django.urls import reverse

from .models import ClubProfile
from .views import INVITE_SALT


@override_settings(SECURE_SSL_REDIRECT=False)
class ClubMemberFlowTests(TestCase):
    def test_profile_completion_and_invited_member(self):
        users = get_user_model()
        owner = users.objects.create_user(username="club-owner", role=users.Role.CLUB)
        club = ClubProfile.objects.create(user=owner, club_name="FC Exemple", country="France")
        self.client.force_login(owner)
        overview = reverse("clubs:profile")
        step = reverse("clubs:profile_edit") + "?step=2"
        member_data = {
            "member_first_name": "Camille",
            "member_last_name": "Martin",
            "function_choice": "other",
            "phone_code": "+213",
            "member_phone": "0783773657",
        }
        response = self.client.post(step, member_data)
        self.assertContains(response, "Précisez votre fonction.")
        response = self.client.post(step, {**member_data, "function_other": "Recruteur"})
        success = reverse("clubs:profile_success")
        self.assertRedirects(response, success)
        response = self.client.get(success)
        self.assertContains(response, "Le profil de votre club a bien été créé.")
        self.assertContains(response, "Partager le club")
        self.assertContains(response, 'id="club-invite-url"')
        self.assertContains(response, f'href="{overview}">Consulter mon profil')
        self.assertContains(response, f'href="{step}">Modifier mes informations')
        response = self.client.post(step, {**member_data, "function_other": "Recruteur"})
        self.assertRedirects(response, overview)
        response = self.client.get(overview)
        self.assertContains(response, "FC Exemple")
        self.assertContains(response, "Recruteur")
        self.assertContains(response, "+213783773657")
        response = self.client.get(step)
        self.assertEqual(response.context["form"]["phone_code"].value(), "+213")
        self.assertEqual(response.context["form"]["member_phone"].value(), "783773657")
        invite_path = reverse("clubs:invite", args=[signing.dumps(club.pk, salt=INVITE_SALT)])
        self.client.logout()

        response = self.client.get(invite_path)
        self.assertContains(response, 'name="password"')
        self.assertNotContains(response, 'name="club_name"')
        response = self.client.post(invite_path, {
            "member_first_name": "Alex",
            "member_last_name": "Durand",
            "function_choice": "Recruteur",
            "password": "member-example-pass-926!",
        })
        self.assertRedirects(response, overview)
        member = ClubProfile.objects.get(parent_club=club)
        self.assertEqual(member.club_name, club.club_name)
        self.assertEqual(member.country, "France")
        self.assertEqual(member.function, "Recruteur")
        self.assertTrue(member.user.check_password("member-example-pass-926!"))
        self.assertEqual(int(self.client.session["_auth_user_id"]), member.user_id)

    def test_invalid_link_is_rejected(self):
        response = self.client.get(reverse("clubs:invite", args=["invalid"]))
        self.assertEqual(response.status_code, 400)
