from django import forms
from .models import ClubProfile


class ClubProfileForm(forms.ModelForm):
    class Meta:
        model = ClubProfile
        fields = ["club_name", "logo_url", "league", "country", "function"]
        widgets = {
            "club_name": forms.TextInput(attrs={"placeholder": "Nom du club"}),
            "function": forms.TextInput(attrs={"placeholder": "Ex: Président, Directeur sportif..."}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for field in self.fields.values():
            field.widget.attrs["class"] = "form-control-custom"
        self.fields["club_name"].widget.attrs["autocomplete"] = "off"
