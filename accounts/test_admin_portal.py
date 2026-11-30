from django.test import TestCase, override_settings
from django.urls import reverse

from accounts.models import User
from clubs.models import ClubProfile
from players.models import Nationality, PlayerProfile


@override_settings(SECURE_SSL_REDIRECT=False)
class AdminPortalTests(TestCase):
    def setUp(self):
        self.admin = User.objects.create_user(
            username="portal-admin",
            email="admin@example.com",
            password="StrongPass123!",
            role=User.Role.CLUB,
            is_staff=True,
        )
        self.member = User.objects.create_user(
            username="player-one",
            email="player@example.com",
            password="StrongPass123!",
            role=User.Role.PLAYER,
        )
        PlayerProfile.objects.create(
            user=self.member,
            first_name="Moussa",
            last_name="Diop",
            position="Attaquant",
            is_active=True,
        )

    def test_dashboard_requires_staff_access(self):
        response = self.client.get(reverse("admin_portal:dashboard"))
        self.assertRedirects(
            response,
            f"{reverse('admin_portal:login')}?next={reverse('admin_portal:dashboard')}",
        )
        self.client.force_login(self.member)
        response = self.client.get(reverse("admin_portal:dashboard"))
        self.assertEqual(response.status_code, 302)

    def test_staff_can_view_dashboard_counts(self):
        self.client.force_login(self.admin)
        response = self.client.get(reverse("admin_portal:dashboard"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Moussa Diop")
        self.assertEqual(response.context["counts"]["players"], 1)
        self.assertEqual(response.context["profiles_total"], 1)
        self.assertEqual(response.context["active_total"], 1)
        self.assertEqual(response.context["pending_total"], 0)
        self.assertContains(response, "Vue globale")
        self.assertContains(response, "Profils actifs")
        self.assertContains(response, "En attente")
        self.assertContains(response, "Ce mois")
        self.assertContains(response, "Total joueurs")
        self.assertContains(response, "Total entraîneurs")
        self.assertContains(response, "Total agents")
        self.assertContains(response, "Total clubs")

    def test_directory_search_and_status_filter(self):
        profile = PlayerProfile.objects.get(user=self.member)
        profile.availability = PlayerProfile.Availability.FREE
        profile.save(update_fields=["availability"])
        self.client.force_login(self.admin)
        response = self.client.get(
            reverse("admin_portal:directory", args=["players"]),
            {"q": "Moussa", "status": "active"},
        )
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Moussa Diop")
        self.assertContains(response, "Libre")
        self.assertEqual(response.context["total"], 1)
        self.assertNotContains(response, "Total joueurs")
        self.assertNotContains(response, "Total entraîneurs")
        self.assertNotContains(response, "Total agents")
        self.assertNotContains(response, "Total clubs")

    def test_club_directory(self):
        club_user = User.objects.create_user(
            username="club-one", email="club@example.com", role=User.Role.CLUB
        )
        ClubProfile.objects.create(user=club_user, club_name="Dakar Horizon")
        self.client.force_login(self.admin)
        response = self.client.get(reverse("admin_portal:directory", args=["clubs"]))
        self.assertContains(response, "Dakar Horizon")

    def test_directory_renders_country_flag_when_present(self):
        autriche = Nationality.objects.create(name="Autriche")
        profile = PlayerProfile.objects.get(user=self.member)
        profile.nationality = autriche
        profile.save(update_fields=["nationality"])
        self.client.force_login(self.admin)
        response = self.client.get(reverse("admin_portal:directory", args=["players"]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Autriche")
        self.assertContains(response, "https://flagcdn.com/w40/at.png")

    def test_directory_renders_club_and_division(self):
        profile = PlayerProfile.objects.get(user=self.member)
        profile.current_club_name = "USM Alger"
        profile.current_club_division = "Ligue 1"
        profile.save(update_fields=["current_club_name", "current_club_division"])
        self.client.force_login(self.admin)
        response = self.client.get(reverse("admin_portal:directory", args=["players"]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Club")
        self.assertContains(response, "Ligue / Division")
        self.assertContains(response, "USM Alger")
        self.assertContains(response, "Ligue 1")
        self.assertContains(response, "https://media.api-sports.io/football/teams/965.png")

    def test_staff_can_open_profile_detail(self):
        self.client.force_login(self.admin)
        profile = PlayerProfile.objects.get(user=self.member)
        detail_url = reverse("admin_portal:profile_detail", args=["players", profile.pk])
        listing = self.client.get(reverse("admin_portal:directory", args=["players"]))
        self.assertContains(listing, detail_url)
        response = self.client.get(detail_url)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Moussa Diop")
        self.assertContains(response, "Attaquant")

    def test_staff_can_delete_profile_after_confirmation(self):
        self.client.force_login(self.admin)
        profile = PlayerProfile.objects.get(user=self.member)
        delete_url = reverse("admin_portal:profile_delete", args=["players", profile.pk])

        response = self.client.get(delete_url)
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Supprimer Moussa Diop")
        self.assertTrue(PlayerProfile.objects.filter(pk=profile.pk).exists())

        response = self.client.post(delete_url)
        self.assertRedirects(response, reverse("admin_portal:directory", args=["players"]))
        self.assertFalse(PlayerProfile.objects.filter(pk=profile.pk).exists())

    def test_directory_renders_age_column(self):
        from datetime import date
        profile = PlayerProfile.objects.get(user=self.member)
        profile.birth_date = date(2000, 1, 1)
        profile.save(update_fields=["birth_date"])
        self.client.force_login(self.admin)

        response = self.client.get(reverse("admin_portal:directory", args=["players"]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "<th>Âge</th>")
        expected_age = profile.age()
        self.assertContains(response, f"{expected_age} ans")
        self.assertContains(response, "footop-admin-logo.png")

    def test_profile_detail_renders_all_form_sections(self):
        from datetime import date
        autriche = Nationality.objects.create(name="Autriche")
        profile = PlayerProfile.objects.get(user=self.member)
        profile.birth_date = date(2001, 6, 19)
        profile.birth_place = "Vienne"
        profile.gender = PlayerProfile.Gender.MALE
        profile.nationality = autriche
        profile.foot = PlayerProfile.Foot.RIGHT
        profile.height_cm = 169
        profile.weight_kg = 68
        profile.status = PlayerProfile.Status.AMATEUR
        profile.availability = PlayerProfile.Availability.FREE
        profile.search_objective = "Opportunités sportives"
        profile.desired_salary = 1500
        profile.player_value = 150000
        profile.currency = "EUR"
        profile.has_agent_contract = True
        profile.agent_full_name = "Jean Agent"
        profile.agent_id = "AGT-999"
        profile.save()

        self.client.force_login(self.admin)
        response = self.client.get(reverse("admin_portal:profile_detail", args=["players", profile.pk]))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Identité &amp; Caractéristiques sportives")
        self.assertContains(response, "169 cm")
        self.assertContains(response, "68 kg")
        self.assertContains(response, "Droit")
        self.assertContains(response, "1 500 EUR")
        self.assertContains(response, "150 000 EUR")
        self.assertContains(response, "Jean Agent")
        self.assertContains(response, "AGT-999")
        self.assertContains(response, "Vienne")

    def test_coach_profile_form_saves_nationality_string_without_value_error(self):
        from coaches.forms import CoachProfileForm
        from coaches.models import CoachProfile
        coach_user = User.objects.create_user(
            username="coach-de", email="coach@example.com", role=User.Role.COACH
        )
        coach_profile = CoachProfile.objects.create(
            user=coach_user, first_name="Hans", last_name="Flick"
        )
        data = {
            "first_name": "Hans",
            "last_name": "Flick",
            "birth_date": "1965-02-24",
            "nationality": "Allemagne",
            "status": "PRO",
            "availability": "FREE",
        }
        form = CoachProfileForm(data=data, instance=coach_profile)
        self.assertTrue(form.is_valid(), form.errors)
        saved = form.save()
        self.assertEqual(saved.nationality.name, "Allemagne")
