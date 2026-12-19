from pathlib import Path

from django.conf import settings
from django.test import TestCase


class CoachProfileTransfermarktTests(TestCase):
    def test_yes_state_reveals_transfermarkt_username_field(self):
        template = (Path(settings.BASE_DIR) / "templates/coaches/profile_edit.html").read_text(encoding="utf-8")
        self.assertIn('id="transfermarkt-wrap"', template)
        self.assertIn("syncTransfermarkt", template)
        self.assertIn("['True','true','1','oui','yes']", template)
        self.assertIn("username.required=isYes", template)
        self.assertIn("profile.has_transfermarkt", template)
        self.assertIn("syncTransfermarktField", template)

    def test_availability_displays_current_club_when_in_post(self):
        template = (Path(settings.BASE_DIR) / "templates/coaches/profile_edit.html").read_text(encoding="utf-8")
        self.assertIn('id="current-club-wrap"', template)
        self.assertIn("syncCurrentClub", template)
        self.assertIn("['IN_CLUB','in_club','en poste']", template)
        self.assertIn("profile.availability == 'IN_CLUB'", template)
        self.assertIn("Informations du club actuel", template)

    def test_availability_uses_searchable_dropdown_like_status(self):
        from .forms import CoachProfileForm

        form = CoachProfileForm()
        self.assertNotIn("data-sd-skip", form.fields["availability"].widget.attrs)
