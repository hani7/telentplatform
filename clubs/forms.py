from django import forms
from .models import ClubProfile


class ClubProfileForm(forms.ModelForm):
    class Meta:
        model = ClubProfile
        fields = ["club_name", "logo_url", "league", "country", "logo_image"]
        widgets = {
            "club_name": forms.TextInput(attrs={"placeholder": "Nom du club"}),
            "logo_url": forms.HiddenInput(),
            "logo_image": forms.FileInput(attrs={"accept": "image/png,image/jpeg,image/webp"}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs["class"] = "form-control-custom"
        self.fields["club_name"].widget.attrs["autocomplete"] = "off"

    def clean_logo_image(self):
        logo = self.cleaned_data["logo_image"]
        if "logo_image" not in self.files:
            return logo
        if logo.size > 5 * 1024 * 1024:
            raise forms.ValidationError("Le logo doit faire 5 Mo maximum.")
        if logo.image.format not in {"PNG", "JPEG", "WEBP"}:
            raise forms.ValidationError("Choisissez une image PNG, JPEG ou WebP.")
        return logo

    def clean(self):
        cleaned = super().clean()
        if "logo_image" in self.files and cleaned.get("logo_image"):
            cleaned["logo_url"] = ""
        elif cleaned.get("logo_url") or "club_name" in self.changed_data:
            cleaned["logo_image"] = False
        return cleaned


class ClubFunctionForm(forms.ModelForm):
    class Meta:
        model = ClubProfile
        fields = ["function"]
        widgets = {
            "function": forms.TextInput(attrs={
                "class": "form-control-custom",
                "placeholder": "Ex: Président, Directeur sportif...",
            }),
        }
