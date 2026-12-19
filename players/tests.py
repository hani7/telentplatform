from pathlib import Path

from django.conf import settings
from django.test import TestCase
from django.urls import reverse

from accounts.models import User
from .forms import PlayerProfileForm
from .countries import COUNTRIES, get_country_iso, get_flag_emoji
from .models import PlayerPreviousClub, PlayerProfile, PlayerStat


class PlayerProfileOptionalFieldsTests(TestCase):
    def test_edit_does_not_render_unsaved_extra_club_or_season(self):
        user = User.objects.create_user(
            username="single-club", password="strong-password-2026", role=User.Role.PLAYER
        )
        profile = PlayerProfile.objects.create(user=user)
        club = PlayerPreviousClub.objects.create(
            player=profile,
            club_name="Club 1",
            country="France",
            division="Ligue 1",
            season="2023-2024",
        )
        PlayerStat.objects.create(
            player=profile,
            club=club,
            season="2023-2024",
            matches=10,
        )
        self.client.force_login(user)

        response = self.client.get(reverse("players:profile_edit") + "?step=2")

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Club 1")
        self.assertContains(response, "Saison 1")
        self.assertNotContains(response, "Club 2")
        self.assertNotContains(response, "Saison 2")

    def test_currency_is_optional_in_form_and_profile_ui(self):
        form = PlayerProfileForm()
        self.assertFalse(form.fields["currency"].required)
        self.assertEqual(form.fields["player_value"].label, "Valeur joueur")
        self.assertNotIn("data-sd-skip", form.fields["availability"].widget.attrs)
        template = (Path(settings.BASE_DIR) / "templates/players/profile_edit.html").read_text(encoding="utf-8")
        self.assertIn("'currency'", template.split("const skipRequired =", 1)[1].split("];", 1)[0])
        self.assertIn("availSelect.value === 'IN_CLUB'", template)
        self.assertIn("/players/api/clubs/search/", template)
        self.assertIn("/players/api/clubs/division/", template)
        self.assertIn("name=\"_save_action\"", template)
        self.assertIn("requestSubmit()", template)
        footer_markup = template.split('<nav class="footer-dock">', 1)[1].split('</nav>', 1)[0]
        self.assertNotIn("Réclamations", footer_markup)
        self.assertNotIn("Accueil", footer_markup)
        self.assertIn('class="col-12 pays-col"', template)
        self.assertIn('class="col-12 div-col"', template)
        self.assertIn("ti ti-trophy field-ico", template)
        self.assertIn("matchedOption", template)
        self.assertIn("triggerValue", template)

    def test_every_country_has_an_iso_code_and_flag_label(self):
        self.assertGreaterEqual(len(COUNTRIES), 190)
        for value, label in COUNTRIES:
            with self.subTest(country=value):
                self.assertIsNotNone(get_country_iso(value))
                self.assertTrue(label.startswith(get_flag_emoji(value)))

        labels = dict(COUNTRIES)
        self.assertIn("🇸🇦", labels["Arabie Saoudite"])
        self.assertIn("🇬🇧", labels["Royaume-Uni"])

    def test_next_action_saves_profile_and_returns_to_requested_step(self):
        user = User.objects.create_user(
            username="step-save", password="strong-password-2026", role=User.Role.PLAYER
        )
        profile = PlayerProfile.objects.create(user=user)
        self.client.force_login(user)
        response = self.client.post(reverse("players:profile_edit"), {
            "first_name": "Saved",
            "last_name": "Player",
            "birth_date": "2000-01-02",
            "nationality": "Arabie Saoudite",
            "_current_step": "2",
            "_save_action": "next",
            "previous_clubs-TOTAL_FORMS": "0",
            "previous_clubs-INITIAL_FORMS": "0",
            "previous_clubs-MIN_NUM_FORMS": "0",
            "previous_clubs-MAX_NUM_FORMS": "1000",
            "files-TOTAL_FORMS": "0",
            "files-INITIAL_FORMS": "0",
            "files-MIN_NUM_FORMS": "0",
            "files-MAX_NUM_FORMS": "1000",
        })
        self.assertRedirects(response, reverse("players:profile_edit") + "?step=2")
        profile.refresh_from_db()
        self.assertEqual(profile.first_name, "Saved")
        self.assertEqual(profile.last_name, "Player")
        self.assertEqual(profile.birth_date.isoformat(), "2000-01-02")
        self.assertEqual(profile.nationality.name, "Arabie Saoudite")
        PlayerPreviousClub.objects.create(
            player=profile,
            club_name="Al-Hilal Saudi FC",
            country="Arabie Saoudite",
            division="Pro League",
            season="2023-2024",
        )

        edit_again = self.client.get(reverse("players:profile_edit"))
        self.assertContains(edit_again, 'name="birth_date" value="2000-01-02"')
        self.assertContains(edit_again, 'value="Arabie Saoudite"')
        self.assertContains(edit_again, 'option value="Arabie Saoudite"')

        overview = self.client.get(reverse("players:profile_complete"))
        self.assertEqual(overview.status_code, 200)
        self.assertContains(overview, "New FOOTOP stadium / glass profile design")
        self.assertContains(overview, "register-stadium.png")
        self.assertContains(overview, "club-history-card")
        self.assertContains(overview, "football/teams/2939.png")
        self.assertContains(overview, "flagcdn.com/w40/sa.png")
        self.assertContains(overview, "Pro League")
        self.assertContains(overview, "avatar-edit-btn")
        self.assertContains(overview, "?step=3#profile-photo-upload")
        self.assertContains(overview, 'class="footer-pill-item', count=3)

        offers = self.client.get(reverse("offers:my_offers"))
        self.assertEqual(offers.status_code, 200)
        self.assertContains(offers, "offers-heading")
        self.assertContains(offers, "register-stadium.png")
        self.assertContains(offers, 'class="footer-pill-item', count=3)

        success = self.client.get(reverse("players:profile_success"))
        self.assertEqual(success.status_code, 200)
        self.assertContains(success, "success-card")
        self.assertContains(success, "Tout est")
        self.assertContains(success, reverse("players:public_profile", args=[profile.pk]))
        self.assertContains(success, 'class="dock-item', count=3)

        public = self.client.get(reverse("players:public_profile", args=[profile.pk]))
        self.assertEqual(public.status_code, 200)
        self.assertContains(public, 'class="footer-pill-item', count=3)

# Create your tests here.
