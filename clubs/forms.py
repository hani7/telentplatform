from django import forms
from .models import ClubProfile


class ClubProfileForm(forms.ModelForm):
    class Meta:
        model = ClubProfile
        fields = ["club_name", "logo_url", "league", "country"]
        widgets = {
            "club_name": forms.TextInput(attrs={"placeholder": "Nom du club"}),
            "logo_url": forms.HiddenInput(),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs["class"] = "form-control-custom"
        self.fields["club_name"].widget.attrs["autocomplete"] = "off"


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
