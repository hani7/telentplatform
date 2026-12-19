from django import forms
from django.forms import inlineformset_factory
from .models import PlayerProfile, PlayerPreviousClub, PlayerStat, PlayerFile
from .countries import COUNTRIES


class PlayerProfileForm(forms.ModelForm):
    # Override nationality to use choices directly instead of ForeignKey
    nationality = forms.ChoiceField(
        choices=[('', '-- Sélectionner une nationalité --')] + COUNTRIES,
        required=True,
        label="Nationalité",
        widget=forms.Select(attrs={"class": "form-control"})
    )
    
    # Override current_club_country to use choices
    current_club_country = forms.ChoiceField(
        choices=[('', '-- Sélectionner un pays --')] + COUNTRIES,
        required=False,  # not required when availability=FREE
        label="Pays"
    )

    # Override parent_nationality to use choices (avoids empty dropdown when Nationality table is empty)
    parent_nationality = forms.ChoiceField(
        choices=[('', '-- Nationalité du parent --')] + COUNTRIES,
        required=False,
        label="Nationalité",
        widget=forms.Select()
    )
    
    currency = forms.ChoiceField(
        choices=[
            ('EUR', 'Euro (€)'),
            ('USD', 'US Dollar ($)'),
            ('GBP', 'Livre Sterling (£)'),
            ('DZD', 'Dinar Algérien (DZD)'),
            ('MAD', 'Dirham Marocain (MAD)'),
            ('TND', 'Dinar Tunisien (TND)'),
            ('XOF', 'Franc CFA BCEAO (XOF)'),
            ('XAF', 'Franc CFA BEAC (XAF)'),
            ('ZAR', 'Rand Sud-Africain (ZAR)'),
            ('SAR', 'Riyal Saoudien (SAR)'),
            ('AED', 'Dirham EAU (AED)'),
            ('QAR', 'Riyal Qatari (QAR)'),
            ('CHF', 'Franc Suisse (CHF)'),
            ('CAD', 'Dollar Canadien (CAD)'),
            ('AUD', 'Dollar Australien (AUD)'),
            ('JPY', 'Yen Japonais (JPY)'),
            ('CNY', 'Yuan Chinois (CNY)'),
            ('INR', 'Roupie Indienne (INR)'),
            ('BRL', 'Réal Brésilien (BRL)'),
            ('MXN', 'Peso Mexicain (MXN)'),
            ('RUB', 'Rouble Russe (RUB)'),
            ('TRY', 'Livre Turque (TRY)'),
            ('NGN', 'Naira Nigérian (NGN)'),
            ('EGP', 'Livre Égyptienne (EGP)'),
            ('SEK', 'Couronne Suédoise (SEK)'),
            ('NOK', 'Couronne Norvégienne (NOK)'),
            ('DKK', 'Couronne Danoise (DKK)'),
            ('PLN', 'Zloty Polonais (PLN)'),
            ('OTHER', 'Autre devise')
        ],
        required=False,
        label="Devise",
        widget=forms.Select()
    )
    
    # Override position to be a dropdown
    position = forms.ChoiceField(
        choices=[
            ('', '-- Sélectionner un poste --'),
            ('Gardien de but', 'Gardien de but'),
            ('Défenseur central', 'Défenseur central'),
            ('Arrière droit', 'Arrière droit'),
            ('Arrière gauche', 'Arrière gauche'),
            ('Piston droit', 'Piston droit'),
            ('Piston gauche', 'Piston gauche'),
            ('Milieu défensif', 'Milieu défensif'),
            ('Milieu central', 'Milieu central'),
            ('Milieu droit', 'Milieu droit'),
            ('Milieu gauche', 'Milieu gauche'),
            ('Milieu offensif', 'Milieu offensif'),
            ('Ailier droit', 'Ailier droit'),
            ('Ailier gauche', 'Ailier gauche'),
            ('Deuxième attaquant', 'Deuxième attaquant'),
            ('Avant-centre / Attaquant', 'Avant-centre / Attaquant'),
        ],
        required=False,
        label="Poste",
        widget=forms.Select(attrs={"class": "form-control"})
    )
    
    search_objective = forms.ChoiceField(
        choices=[
            ('', '-- Sélectionner --'),
            ('Opportunités sportives', 'Opportunités sportives'),
            ('Contrats', 'Contrats'),
            ('Clubs', 'Clubs'),
            ('Développement', 'Développement'),
            ('Visibilité', 'Visibilité'),
            ('Relance de carrière', 'Relance de carrière'),
            ('Accompagnement', 'Accompagnement'),
        ],
        required=False,
        label="Je cherche...",
        widget=forms.Select(attrs={"class": "form-control"})
    )
    
    class Meta:
        model = PlayerProfile
        fields = [
            "first_name", "last_name", "birth_date", "birth_place", "gender", "profile_photo",
            # NOTE: nationality is a class-level ChoiceField resolved in save() — not in Meta.fields
            "is_minor",
            "parents_notes",
            "parent_name", "parent_relation", "parent_relation_other",
            "parent_birth_date",
            # NOTE: parent_nationality is a class-level ChoiceField resolved in save() — not in Meta.fields
            "parent_address",
            "parent_email", "parent_phone",

            "status", "position", "desired_salary", "foot",
            "height_cm", "weight_kg",

            "availability", "current_club_name", "current_club_country", "current_club_division",
            "current_club_start", "current_club_end",

            "player_value", "currency", "search_objective",

            "has_agent_contract", "agent_full_name", "agent_id", 
            "agent_contract_start", "agent_contract_end", "looking_for_agent",

            "has_transfermarkt", "transfermarkt_username",
            "target_club_notes",
        ]

        labels = {
            "first_name": "Prénom",
            "last_name": "Nom",
            "birth_date": "Date de naissance",
            "birth_place": "Lieu de naissance",
            "gender": "Sexe",
            "profile_photo": "Photo de profil",
            "nationality": "Nationalité",

            "is_minor": "Joueur mineur ?",
            "parents_notes": "Renseignements / Notes des parents",
            "parent_name": "Nom et prénom du parent ou tuteur légal",
            "parent_relation": "Lien avec le joueur",
            "parent_relation_other": "Autre (Précisez)",
            "parent_birth_date": "Date de naissance",
            "parent_nationality": "Nationalité",
            "parent_address": "Adresse",
            "parent_email": "Email",
            "parent_phone": "Téléphone",

            "status": "Statut",
            "position": "Poste",
            "desired_salary": "Salaire souhaité",
            "player_value": "Valeur joueur",
            "currency": "Devise",
            "foot": "Pied",
            "height_cm": "Taille (cm)",
            "weight_kg": "Poids (kg)",

            "availability": "Disponibilité actuelle",
            "current_club_name": "Nom du club",
            "current_club_country": "Pays",
            "current_club_division": "Division",
            "current_club_start": "Date début",
            "current_club_end": "Date fin",

            "player_value": "Valeur joueur",
            "search_objective": "Je cherche...",

            "has_agent_contract": "Contrat avec un Agent ?",
            "agent_full_name": "Nom complet",
            "agent_id": "ID",
            "agent_contract_start": "Date début",
            "agent_contract_end": "Date fin",
            "looking_for_agent": "Cherchez-vous un agent ?",
            "represent_self": "Voulez-vous vous représenter … ?",

            "target_club_notes": "Vous visez quel club ? (notes)",

            "has_transfermarkt": "Avez-vous un profil sur Transfermarkt ?",
            "transfermarkt_username": "Username ou lien",
        }

        help_texts = {
            "desired_salary": "Exemple : 1500.00",
            "player_value": "Exemple : 150000.00",
        }

        widgets = {
            # Dates
            "birth_date": forms.DateInput(format="%Y-%m-%d", attrs={"type": "date"}),
            "current_club_start": forms.DateInput(format="%Y-%m-%d", attrs={"type": "date"}),
            "current_club_end": forms.DateInput(format="%Y-%m-%d", attrs={"type": "date"}),
            "agent_contract_start": forms.DateInput(format="%Y-%m-%d", attrs={"type": "date"}),
            "agent_contract_end": forms.DateInput(format="%Y-%m-%d", attrs={"type": "date"}),

            # Integer
            "height_cm": forms.NumberInput(attrs={"type": "number", "min": 0, "step": 1}),
            "weight_kg": forms.NumberInput(attrs={"type": "number", "min": 0, "step": 1}),

            # Decimal
            "desired_salary": forms.NumberInput(attrs={"type": "number", "min": 0, "step": "0.01"}),
            "player_value": forms.NumberInput(attrs={"type": "number", "min": 0, "step": "0.01"}),

            # Textareas
            "parents_notes": forms.Textarea(attrs={"rows": 2, "placeholder": "Infos utiles (optionnel)"}),
            "target_club_notes": forms.Textarea(attrs={"rows": 2, "placeholder": "Ex: clubs souhaités, pays, division…"}),

            "parent_email": forms.EmailInput(attrs={"type": "email", "placeholder": "Email du parent/tuteur"}),
            "parent_phone": forms.TextInput(attrs={"type": "tel", "placeholder": "Téléphone du parent/tuteur"}),
            "parent_relation": forms.Select(attrs={"id": "id_parent_relation"}),
            "parent_relation_other": forms.TextInput(attrs={"id": "id_parent_relation_other"}),
            "parent_birth_date": forms.DateInput(format="%Y-%m-%d", attrs={"type": "date"}),
            # parent_nationality widget is defined on the class-level ChoiceField override
            "parent_address": forms.TextInput(attrs={"placeholder": "Adresse complète"}),

            "gender": forms.Select(),
            "foot": forms.Select(),
            # Use the same searchable bottom-sheet selector as Statut/Poste.
            "availability": forms.Select(),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if not self.is_bound and self.instance and self.instance.pk:
            if self.instance.nationality_id:
                self.fields['nationality'].initial = self.instance.nationality.name
            if self.instance.parent_nationality_id:
                self.fields['parent_nationality'].initial = self.instance.parent_nationality.name
        bool_choices = [(True, 'Oui'), (False, 'Non')]
        for field in ['has_agent_contract', 'looking_for_agent', 'has_transfermarkt']:
            self.fields[field].widget = forms.Select(
                choices=[('', '---------')] + bool_choices,
                attrs={"class": "form-control"}
            )
        self.fields['has_transfermarkt'].required = False
        self.fields['has_agent_contract'].required = False
        self.fields['looking_for_agent'].required = False

    def clean(self):
        cleaned = super().clean()

        if cleaned.get("has_transfermarkt"):
            if not cleaned.get("transfermarkt_username"):
                self.add_error("transfermarkt_username", "Veuillez renseigner votre username ou lien Transfermarkt.")
        else:
            cleaned["transfermarkt_username"] = ""

        if cleaned.get("has_agent_contract"):
            if not cleaned.get("agent_full_name"):
                self.add_error("agent_full_name", "Veuillez renseigner le nom de l’agent (contrat = OUI).")
            cleaned["looking_for_agent"] = False
        else:
            cleaned["agent_full_name"] = ""
            cleaned["agent_id"] = ""
            cleaned["agent_contract_start"] = None
            cleaned["agent_contract_end"] = None

        if cleaned.get("is_minor"):
            if not cleaned.get("parent_name"):
                self.add_error("parent_name", "Le nom et prénom du parent ou tuteur légal est obligatoire.")
            if not cleaned.get("parent_email"):
                self.add_error("parent_email", "L'adresse email du parent ou tuteur légal est obligatoire.")
            if not cleaned.get("parent_phone"):
                self.add_error("parent_phone", "Le numéro de téléphone du parent ou tuteur légal est obligatoire.")

        if cleaned.get("availability") == "FREE":
            cleaned["current_club_name"] = ""
            cleaned["current_club_country"] = ""
            cleaned["current_club_division"] = ""
            cleaned["current_club_start"] = None
            cleaned["current_club_end"] = None

        return cleaned

    def save(self, commit=True):
        instance = super().save(commit=False)

        from .models import Nationality

        # Convert nationality string → Nationality FK
        nationality_name = self.cleaned_data.get('nationality')
        if nationality_name:
            nationality_obj, _ = Nationality.objects.get_or_create(name=nationality_name)
            instance.nationality = nationality_obj
        else:
            instance.nationality = None

        # Convert parent_nationality string → Nationality FK
        parent_nat_name = self.cleaned_data.get('parent_nationality')
        if parent_nat_name:
            parent_nat_obj, _ = Nationality.objects.get_or_create(name=parent_nat_name)
            instance.parent_nationality = parent_nat_obj
        else:
            instance.parent_nationality = None

        if commit:
            instance.save()
        return instance


# --------- Formset : Clubs précédents ---------
class PreviousClubForm(forms.ModelForm):
    country = forms.ChoiceField(
        choices=[('', '-- Sélectionner un pays --')] + COUNTRIES,
        required=False,
        label="Pays"
    )
    
    class Meta:
        model = PlayerPreviousClub
        fields = ["club_name", "country", "division", "season"]
        labels = {
            "club_name": "Nom du club",
            "division": "Division",
            "season": "Saison",
        }
        widgets = {
            "season": forms.TextInput(attrs={"placeholder": "Ex: 2023-2024"}),
        }

PreviousClubFormSet = inlineformset_factory(
    PlayerProfile,
    PlayerPreviousClub,
    form=PreviousClubForm,
    extra=1,
    can_delete=True,
)

# --------- Formset : Saisons/Stats par Club ---------
COMPETITION_CHOICES = [
    ('championnat', 'Championnat'),
    ('coupe_nationale', 'Coupe nationale'),
    ('coupe_regionale', 'Coupe régionale'),
    ('ligue_champions', 'Ligue des champions continentale'),
    ('tournoi_international', 'Tournoi international'),
    ('matchs_amicaux', 'Matchs amicaux'),
    ('autre_competition', 'Autre'),
]

COLLECTIVE_RESULT_CHOICES = [
    ('champion', 'Champion'),
    ('vice_champion', 'Vice-champion'),
    ('promotion', 'Promotion'),
    ('maintien', 'Maintien'),
    ('qualification_continentale', 'Qualification continentale'),
    ('vainqueur_coupe', 'Vainqueur de coupe'),
    ('relegation', 'Relégation'),
    ('autre_resultat', 'Autre'),
]

class SeasonStatForm(forms.ModelForm):
    competitions = forms.MultipleChoiceField(
        choices=COMPETITION_CHOICES,
        required=False,
        label="Compétitions disputées",
        widget=forms.CheckboxSelectMultiple()
    )
    competitions_other = forms.CharField(
        required=False,
        widget=forms.Textarea(attrs={"rows": 2, "placeholder": "Précisez l'autre compétition...", "style": "display:none;", "class": "form-control"})
    )
    collective_results = forms.MultipleChoiceField(
        choices=COLLECTIVE_RESULT_CHOICES,
        required=False,
        label="Résultats collectifs",
        widget=forms.CheckboxSelectMultiple()
    )
    collective_results_other = forms.CharField(
        required=False,
        widget=forms.Textarea(attrs={"rows": 2, "placeholder": "Précisez l'autre résultat...", "style": "display:none;", "class": "form-control"})
    )

    class Meta:
        model = PlayerStat
        fields = ["season", "matches", "goals", "assists", "clean_sheets", "saves", "goals_conceded", "tackles", "interceptions", "key_passes", "dribbles", "shots", "competitions", "competitions_other", "collective_results", "collective_results_other"]
        labels = {
            "season": "Saison",
            "matches": "Matchs",
            "goals": "Buts",
            "assists": "Passes décisives",
            "clean_sheets": "Clean sheets",
            "saves": "Arrêts",
            "goals_conceded": "Buts encaissés",
            "tackles": "Tacles",
            "interceptions": "Interceptions",
            "key_passes": "Passes clés",
            "dribbles": "Dribbles",
            "shots": "Tirs",
        }
        widgets = {
            "season": forms.TextInput(attrs={"placeholder": "Ex: 2023-2024"}),
            "matches": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "goals": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "assists": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "clean_sheets": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "saves": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "goals_conceded": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "tackles": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "interceptions": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "key_passes": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "dribbles": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
            "shots": forms.NumberInput(attrs={"min": 0, "step": 1, "placeholder": "0"}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Pre-populate multi-choice fields from JSON
        if self.instance.pk:
            self.initial['competitions'] = self.instance.competitions or []
            self.initial['collective_results'] = self.instance.collective_results or []

    def clean_competitions(self):
        return self.cleaned_data.get('competitions', [])

    def clean_collective_results(self):
        return self.cleaned_data.get('collective_results', [])

SeasonStatFormSet = inlineformset_factory(
    PlayerPreviousClub,
    PlayerStat,
    form=SeasonStatForm,
    extra=1,
    can_delete=True,
)


# --------- Formset : Fichiers ---------
FileFormSet = inlineformset_factory(
    PlayerProfile,
    PlayerFile,
    fields=["file_type", "file"],
    extra=1,
    can_delete=True
)
