from django import forms
from django.contrib.auth.password_validation import validate_password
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
    FUNCTIONS = (
        ("Directeur sportif", "Directeur sportif"),
        ("Directeur technique", "Directeur technique"),
        ("Entraîneur", "Entraîneur"),
        ("other", "Autre"),
    )
    function_choice = forms.ChoiceField(label="Fonction", choices=(("", "Sélectionner"),) + FUNCTIONS)
    function_other = forms.CharField(label="Précisez votre fonction", max_length=80, required=False)

    class Meta:
        model = ClubProfile
        fields = [
            "member_last_name", "member_first_name", "function_choice", "function_other",
            "member_email", "member_phone", "member_photo",
        ]
        widgets = {
            "member_phone": forms.TextInput(attrs={"type": "tel", "autocomplete": "tel"}),
            "member_photo": forms.FileInput(attrs={"accept": "image/png,image/jpeg,image/webp"}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs["class"] = "form-control-custom"
        for name in ("member_last_name", "member_first_name"):
            self.fields[name].required = True
        current_function = self.instance.function
        if current_function in dict(self.FUNCTIONS) and current_function != "other":
            self.initial["function_choice"] = current_function
        elif current_function:
            self.initial.update(function_choice="other", function_other=current_function)

    def clean_member_photo(self):
        photo = self.cleaned_data["member_photo"]
        if "member_photo" in self.files:
            if photo.size > 5 * 1024 * 1024 or photo.image.format not in {"PNG", "JPEG", "WEBP"}:
                raise forms.ValidationError("Choisissez une image PNG, JPEG ou WebP de 5 Mo maximum.")
        return photo

    def clean(self):
        cleaned = super().clean()
        if cleaned.get("function_choice") == "other" and not cleaned.get("function_other"):
            self.add_error("function_other", "Précisez votre fonction.")
        return cleaned

    def save(self, commit=True):
        profile = super().save(commit=False)
        choice = self.cleaned_data["function_choice"]
        profile.function = self.cleaned_data["function_other"] if choice == "other" else choice
        if commit:
            profile.save()
        return profile


class ClubInviteForm(ClubFunctionForm):
    password = forms.CharField(
        label="Mot de passe", min_length=8, strip=False, validators=[validate_password],
        widget=forms.PasswordInput(attrs={"autocomplete": "new-password"}),
    )
