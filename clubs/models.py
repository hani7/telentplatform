from django.conf import settings
from django.db import models


class ClubProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="club_profile",
    )

    club_name = models.CharField("Nom du club", max_length=140)
    logo_url = models.URLField("URL du logo", max_length=500, blank=True)
    logo_image = models.ImageField("Logo du club", upload_to="clubs/logos/", blank=True)
    league = models.CharField("Championnat", max_length=140, blank=True)
    country = models.CharField("Pays", max_length=140, blank=True)
    parent_club = models.ForeignKey(
        "self", on_delete=models.SET_NULL, null=True, blank=True, related_name="members"
    )
    member_first_name = models.CharField("Prénom", max_length=150, blank=True)
    member_last_name = models.CharField("Nom", max_length=150, blank=True)
    member_email = models.EmailField("E-mail", blank=True)
    member_phone = models.CharField("Téléphone", max_length=30, blank=True)
    member_photo = models.ImageField("Photo de profil", upload_to="clubs/members/", blank=True)
    function = models.CharField(
        "Fonction",
        max_length=80,
        blank=True,
        help_text="Ex: Président, Directeur sportif, Recruteur...",
    )

    is_active = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.club_name or f"Club #{self.pk}"
