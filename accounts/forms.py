from django import forms
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth import authenticate
from django.core.exceptions import ValidationError
from .models import User

# Whitelisted test emails explicitly allowed to hold multiple accounts/actors
MULTI_ACCOUNT_TEST_EMAILS = {
    "rezegahmed@hotmail.fr",
}


class LoginForm(AuthenticationForm):
    """
    Login form that accepts username, email, or phone number.
    The single `username` field is relabelled as 'Identifiant' and
    the FlexibleAuthBackend resolves which field it matches.
    """
    username = forms.CharField(
        label="Identifiant",
        widget=forms.TextInput(attrs={
            "autofocus": True,
            "autocomplete": "username",
            "placeholder": "Nom d'utilisateur, email ou téléphone",
        }),
    )

    error_messages = {
        "invalid_login": (
            "Identifiants incorrects. Vérifiez votre nom d'utilisateur / "
            "email / téléphone et votre mot de passe."
        ),
        "inactive": "Ce compte est désactivé.",
    }

class BaseRegisterForm(forms.ModelForm):
    password1 = forms.CharField(
        label="Mot de passe",
        min_length=8,
        help_text="Au moins 8 caractères",
        widget=forms.PasswordInput(attrs={"autocomplete": "new-password"})
    )
    password2 = forms.CharField(
        label="Confirmer le mot de passe",
        widget=forms.PasswordInput(attrs={"autocomplete": "new-password"}),
    )
    terms = forms.BooleanField(label="Conditions d’utilisation", required=True)

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["email"].required = True
        self.order_fields([
            "email", "username", "first_name", "last_name",
            "password1", "password2", "terms", "phone",
        ])
        placeholders = {
            "email": "vous@exemple.com", "username": "Choisissez un identifiant",
            "first_name": "Votre prénom", "last_name": "Votre nom",
        }
        autocomplete = {
            "email": "email", "username": "username",
            "first_name": "given-name", "last_name": "family-name",
        }
        for name, placeholder in placeholders.items():
            self.fields[name].widget.attrs.update({
                "placeholder": placeholder, "data-placeholder": name,
                "autocomplete": autocomplete[name],
            })
        for name in ("password1", "password2"):
            self.fields[name].widget.attrs["placeholder"] = "••••••••"

    def clean_email(self):
        email = (self.cleaned_data.get("email") or "").strip().lower()
        return email

    def clean_password2(self):
        password = self.cleaned_data.get("password2")
        if self.cleaned_data.get("password1") and password != self.cleaned_data["password1"]:
            raise ValidationError("Les mots de passe ne correspondent pas.")
        return password

    class Meta:
        model = User
        fields = ["username", "email", "phone", "first_name", "last_name"]

    def save(self, commit=True, role=None):
        user = super().save(commit=False)
        if role:
            user.role = role
        user.set_password(self.cleaned_data["password1"])
        if commit:
            user.save()
        return user


class ClubRegisterForm(BaseRegisterForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for name in ("last_name", "phone", "password2", "terms"):
            self.fields.pop(name)
        club_name = self.fields["first_name"]
        club_name.label = "Nom du club"
        club_name.required = True
        club_name.widget.attrs.update({
            "placeholder": "Nom de votre club",
            "autocomplete": "organization",
        })
