from datetime import date

from django.contrib import messages
from django.contrib.auth import logout
from django.contrib.auth.decorators import user_passes_test
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.views import LoginView
from django.core.paginator import Paginator
from django.db.models import Q
from django.shortcuts import get_object_or_404, redirect, render
from django.urls import reverse, reverse_lazy
from django.utils import timezone

from agents.models import AgentProfile
from clubs.models import ClubProfile
from coaches.models import CoachProfile
from players.club_utils import get_club_logo_url
from players.countries import get_flag_url
from players.models import PlayerProfile


def _is_admin(user):
    return user.is_authenticated and user.is_active and user.is_staff


admin_required = user_passes_test(
    _is_admin,
    login_url=reverse_lazy("admin_portal:login"),
)


class AdminAuthenticationForm(AuthenticationForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["username"].label = "Identifiant ou adresse e-mail"
        self.fields["username"].widget.attrs.update(
            {"placeholder": "admin@footop.com", "autocomplete": "username"}
        )
        self.fields["password"].label = "Mot de passe"
        self.fields["password"].widget.attrs.update(
            {"placeholder": "Votre mot de passe", "autocomplete": "current-password"}
        )


class AdminLoginView(LoginView):
    template_name = "admin_portal/login.html"
    authentication_form = AdminAuthenticationForm
    redirect_authenticated_user = True

    def get_success_url(self):
        return reverse_lazy("admin_portal:dashboard")

    def form_valid(self, form):
        if not _is_admin(form.get_user()):
            form.add_error(None, "Ce compte ne possède pas d’accès administrateur.")
            return self.form_invalid(form)
        return super().form_valid(form)


def admin_logout(request):
    logout(request)
    messages.success(request, "Vous avez été déconnecté en toute sécurité.")
    return redirect("admin_portal:login")


def _month_start(value):
    return value.replace(day=1)


def _shift_month(value, offset):
    month = value.month - 1 + offset
    return date(value.year + month // 12, month % 12 + 1, 1)


def _profile_name(profile):
    return getattr(profile, "club_name", "") or " ".join(
        filter(None, [getattr(profile, "first_name", ""), getattr(profile, "last_name", "")])
    ) or profile.user.get_full_name() or profile.user.username


def _recent_profiles():
    profiles = []
    for role, queryset in (
        ("Joueur", PlayerProfile.objects.select_related("user", "nationality")),
        ("Entraîneur", CoachProfile.objects.select_related("user", "nationality")),
        ("Agent", AgentProfile.objects.select_related("user", "nationality")),
        ("Club", ClubProfile.objects.select_related("user")),
    ):
        for profile in queryset.order_by("-created_at")[:5]:
            country = str(getattr(profile, "nationality", "") or getattr(profile, "current_club_country", "") or "—")
            profiles.append(
                {
                    "name": _profile_name(profile),
                    "email": profile.user.email,
                    "role": role,
                    "country": country,
                    "country_flag_url": get_flag_url(country),
                    "active": profile.is_active,
                    "created_at": profile.created_at,
                }
            )
    return sorted(profiles, key=lambda item: item["created_at"], reverse=True)[:6]


@admin_required
def dashboard(request):
    today = timezone.localdate()
    first_month = _shift_month(_month_start(today), -5)
    models = (PlayerProfile, CoachProfile, AgentProfile, ClubProfile)
    chart = []
    for offset in range(6):
        start = _shift_month(first_month, offset)
        end = _shift_month(start, 1)
        chart.append(
            {
                "label": start.strftime("%b").capitalize(),
                "value": sum(model.objects.filter(created_at__date__gte=start, created_at__date__lt=end).count() for model in models),
            }
        )
    max_value = max([point["value"] for point in chart] + [1])
    for point in chart:
        point["height"] = max(8, round(point["value"] / max_value * 100))

    counts = {
        "players": PlayerProfile.objects.count(),
        "coaches": CoachProfile.objects.count(),
        "agents": AgentProfile.objects.count(),
        "clubs": ClubProfile.objects.count(),
    }
    active_total = sum(model.objects.filter(is_active=True).count() for model in models)
    pending_total = sum(model.objects.filter(is_active=False).count() for model in models)
    context = {
        "active_nav": "dashboard",
        "counts": counts,
        "profiles_total": sum(counts.values()),
        "active_total": active_total,
        "pending_total": pending_total,
        "new_this_month": chart[-1]["value"],
        "recent_profiles": _recent_profiles(),
        "chart": chart,
    }
    return render(request, "admin_portal/dashboard.html", context)


DIRECTORIES = {
    "players": {
        "title": "Joueurs",
        "singular": "joueur",
        "model": PlayerProfile,
        "select": ("user", "nationality"),
        "search": Q(),
    },
    "coaches": {
        "title": "Entraîneurs",
        "singular": "entraîneur",
        "model": CoachProfile,
        "select": ("user", "nationality"),
        "search": Q(),
    },
    "agents": {
        "title": "Agents",
        "singular": "agent",
        "model": AgentProfile,
        "select": ("user", "nationality"),
        "search": Q(),
    },
    "clubs": {
        "title": "Clubs",
        "singular": "club",
        "model": ClubProfile,
        "select": ("user",),
        "search": Q(),
    },
}


def _format_money(amount, currency):
    if amount is None or amount == "":
        return ""
    try:
        val = float(amount)
        if val.is_integer():
            formatted = f"{int(val):,}".replace(",", " ")
        else:
            formatted = f"{val:,.2f}".replace(",", " ")
        return f"{formatted} {currency or 'EUR'}"
    except (ValueError, TypeError):
        return f"{amount} {currency or 'EUR'}"


def _directory_row(profile, section):
    user = profile.user
    profile_photo = getattr(profile, "profile_photo", None)
    current_club_name = getattr(profile, "current_club_name", "") or ""
    current_club_division = getattr(profile, "current_club_division", "") or ""
    availability = getattr(profile, "availability", "")

    age = None
    if callable(getattr(profile, "age", None)):
        try:
            age = profile.age()
        except Exception:
            age = None

    if section == "players":
        detail = profile.position or profile.get_status_display() or "Profil joueur"
        country = str(profile.nationality or profile.current_club_country or "—")
        club_name = current_club_name.strip()
        division = current_club_division.strip() or "—"
        is_free = (availability == profile.Availability.FREE) and not club_name
    elif section == "coaches":
        detail = profile.diplomas_certificates.splitlines()[0][:60] if profile.diplomas_certificates else (profile.get_status_display() or "Profil entraîneur")
        country = str(profile.nationality or profile.current_club_country or "—")
        club_name = current_club_name.strip()
        division = current_club_division.strip() or "—"
        is_free = (availability == profile.Availability.FREE) and not club_name
    elif section == "agents":
        detail = profile.agency_name or profile.get_specialization_display()
        country = str(profile.nationality or "—")
        club_name = (profile.agency_name or "").strip()
        division = "—"
        is_free = False
    else:
        detail = profile.function or "Club partenaire"
        country = "—"
        club_name = (profile.club_name or "").strip()
        division = "—"
        is_free = False

    if section in {"players", "coaches"}:
        if profile.availability == profile.Availability.FREE:
            sport_state = "Libre"
            sport_state_class = "is-free"
        elif profile.status == profile.Status.PRO:
            sport_state = "Pro"
            sport_state_class = "is-pro"
        elif profile.availability == profile.Availability.IN_CLUB:
            sport_state = "En poste"
            sport_state_class = "is-club"
        elif profile.status == profile.Status.AMATEUR:
            sport_state = "Amateur"
            sport_state_class = "is-amateur"
        else:
            sport_state = "—"
            sport_state_class = "is-empty"
    else:
        sport_state = "—"
        sport_state_class = "is-empty"

    club_logo_url = get_club_logo_url(club_name) if club_name else None

    return {
        "name": _profile_name(profile),
        "initials": "".join(word[0] for word in _profile_name(profile).split()[:2]).upper(),
        "photo_url": profile_photo.url if profile_photo else "",
        "age": age,
        "detail": detail,
        "country": country,
        "country_flag_url": get_flag_url(country),
        "club_name": club_name,
        "club_logo_url": club_logo_url,
        "division": division,
        "is_free": is_free,
        "email": user.email or "—",
        "phone": user.phone or "",
        "active": profile.is_active,
        "sport_state": sport_state,
        "sport_state_class": sport_state_class,
        "created_at": profile.created_at,
        "admin_url": f"/admin/{profile._meta.app_label}/{profile._meta.model_name}/{profile.pk}/change/",
        "delete_url": reverse("admin_portal:profile_delete", kwargs={"section": section, "pk": profile.pk}),
        "view_url": reverse_lazy("admin_portal:profile_detail", kwargs={"section": section, "pk": profile.pk}),
    }


def _field_groups(profile, section):
    if section == "players":
        age_str = f"{profile.age()} ans" if callable(getattr(profile, "age", None)) and profile.age() is not None else ""
        parent_rel = profile.parent_relation_other if profile.parent_relation == "AUTRE" else (profile.get_parent_relation_display() if profile.parent_relation else "")

        groups = [
            {
                "title": "Identité & Caractéristiques sportives",
                "icon": "ti ti-user",
                "description": "Données physiques et profil sportif",
                "fields": [
                    ("Poste", profile.position),
                    ("Niveau / Statut", profile.get_status_display()),
                    ("Disponibilité", profile.get_availability_display()),
                    ("Date de naissance", profile.birth_date),
                    ("Âge", age_str),
                    ("Lieu de naissance", profile.birth_place),
                    ("Sexe", profile.get_gender_display()),
                    ("Nationalité", str(profile.nationality) if profile.nationality else ""),
                    ("Pied fort", profile.get_foot_display()),
                    ("Taille", f"{profile.height_cm} cm" if profile.height_cm else ""),
                    ("Poids", f"{profile.weight_kg} kg" if profile.weight_kg else ""),
                ],
            },
            {
                "title": "Club actuel & Contrat",
                "icon": "ti ti-shield",
                "description": "Informations contractuelles en cours",
                "fields": [
                    ("Club actuel", profile.current_club_name),
                    ("Pays du club", profile.current_club_country),
                    ("Division", profile.current_club_division),
                    ("Date de début au club", profile.current_club_start),
                    ("Date de fin au club", profile.current_club_end),
                    ("Fin de contrat", profile.contract_end_date),
                ],
            },
            {
                "title": "Objectifs, Valeur & Transfermarkt",
                "icon": "ti ti-target",
                "description": "Objectifs de carrière, rémunération et visibilité",
                "fields": [
                    ("Objectif recherché", profile.search_objective),
                    ("Salaire souhaité", _format_money(profile.desired_salary, profile.currency)),
                    ("Valeur estimée du joueur", _format_money(profile.player_value, profile.currency)),
                    ("Devise", profile.currency),
                    ("Profil Transfermarkt", "Oui" if profile.has_transfermarkt else ("Non" if profile.has_transfermarkt is not None else "")),
                    ("Lien / Identifiant Transfermarkt", profile.transfermarkt_username),
                    ("Clubs visés (notes)", profile.target_club_notes),
                ],
            },
            {
                "title": "Représentation & Agent",
                "icon": "ti ti-briefcase",
                "description": "Mandat et statut d'agent",
                "fields": [
                    ("Contrat avec un agent", "Oui" if profile.has_agent_contract else ("Non" if profile.has_agent_contract is not None else "")),
                    ("Nom complet de l'agent", profile.agent_full_name),
                    ("Identifiant / N° agent", profile.agent_id),
                    ("Début contrat agent", profile.agent_contract_start),
                    ("Fin contrat agent", profile.agent_contract_end),
                    ("Cherche un agent", "Oui" if profile.looking_for_agent else ("Non" if profile.looking_for_agent is not None else "")),
                    ("Auto-représentation", "Oui" if profile.represent_self else ("Non" if profile.represent_self is not None else "")),
                ],
            },
            {
                "title": "Représentant légal & Renseignements parentaux",
                "icon": "ti ti-users",
                "description": "Informations relatives aux joueurs mineurs",
                "fields": [
                    ("Joueur mineur", "Oui" if profile.is_minor else "Non"),
                    ("Statut du consentement", profile.get_profile_status_display() if hasattr(profile, "get_profile_status_display") else ""),
                    ("Nom du parent / tuteur", profile.parent_name),
                    ("Lien de parenté", parent_rel),
                    ("Date de naissance du parent", profile.parent_birth_date),
                    ("Nationalité du parent", str(profile.parent_nationality) if profile.parent_nationality else ""),
                    ("Adresse du parent", profile.parent_address),
                    ("E-mail du parent", profile.parent_email),
                    ("Téléphone du parent", profile.parent_phone),
                    ("Notes des parents", profile.parents_notes),
                ],
            },
        ]
        return groups

    if section == "coaches":
        age_str = f"{profile.age()} ans" if callable(getattr(profile, "age", None)) and profile.age() is not None else ""
        parent_rel = profile.parent_relation_other if profile.parent_relation == "AUTRE" else (profile.get_parent_relation_display() if profile.parent_relation else "")

        groups = [
            {
                "title": "Identité & Profil entraîneur",
                "icon": "ti ti-user",
                "description": "Données personnelles et statut",
                "fields": [
                    ("Niveau / Statut", profile.get_status_display()),
                    ("Disponibilité", profile.get_availability_display()),
                    ("Date de naissance", profile.birth_date),
                    ("Âge", age_str),
                    ("Lieu de naissance", profile.birth_place),
                    ("Sexe", profile.get_gender_display()),
                    ("Nationalité", str(profile.nationality) if profile.nationality else ""),
                ],
            },
            {
                "title": "Diplômes, Palmarès & Carrière",
                "icon": "ti ti-certificate",
                "description": "Qualifications officielles et palmarès",
                "fields": [
                    ("Diplômes & Certificats", profile.diplomas_certificates),
                    ("Palmarès & Réalisations", profile.achievements),
                ],
            },
            {
                "title": "Club actuel & Contrat",
                "icon": "ti ti-shield",
                "description": "Situation sportive actuelle",
                "fields": [
                    ("Club actuel", profile.current_club_name),
                    ("Pays du club", profile.current_club_country),
                    ("Division", profile.current_club_division),
                    ("Date de début au club", profile.current_club_start),
                    ("Date de fin au club", profile.current_club_end),
                    ("Fin de contrat", profile.contract_end_date),
                ],
            },
            {
                "title": "Objectifs, Salaires & Transfermarkt",
                "icon": "ti ti-coin",
                "description": "Attentes financières et visibilité",
                "fields": [
                    ("Objectif recherché", profile.search_objective),
                    ("Salaire minimum", _format_money(profile.salary_min, profile.currency)),
                    ("Salaire maximum", _format_money(profile.salary_max, profile.currency)),
                    ("Devise", profile.currency),
                    ("Profil Transfermarkt", "Oui" if profile.has_transfermarkt else ("Non" if profile.has_transfermarkt is not None else "")),
                    ("Lien / Identifiant Transfermarkt", profile.transfermarkt_username),
                    ("Clubs visés (notes)", profile.target_club_notes),
                ],
            },
            {
                "title": "Représentation & Agent",
                "icon": "ti ti-briefcase",
                "description": "Mandat et agent",
                "fields": [
                    ("Contrat avec un agent", "Oui" if profile.has_agent_contract else ("Non" if profile.has_agent_contract is not None else "")),
                    ("Nom de l'agent", profile.agent_full_name),
                    ("Identifiant / N° agent", profile.agent_id),
                    ("Début contrat agent", profile.agent_contract_start),
                    ("Fin contrat agent", profile.agent_contract_end),
                    ("Cherche un agent", "Oui" if profile.looking_for_agent else ("Non" if profile.looking_for_agent is not None else "")),
                ],
            },
        ]
        if profile.is_minor or profile.parent_name:
            groups.append({
                "title": "Représentant légal",
                "icon": "ti ti-users",
                "description": "Informations parentales",
                "fields": [
                    ("Entraîneur mineur", "Oui" if profile.is_minor else "Non"),
                    ("Nom du parent / tuteur", profile.parent_name),
                    ("Lien de parenté", parent_rel),
                    ("Date de naissance", profile.parent_birth_date),
                    ("Nationalité", str(profile.parent_nationality) if profile.parent_nationality else ""),
                    ("Adresse", profile.parent_address),
                    ("E-mail", profile.parent_email),
                    ("Téléphone", profile.parent_phone),
                    ("Notes", profile.parents_notes),
                ],
            })
        return groups

    if section == "agents":
        age_str = f"{profile.age()} ans" if callable(getattr(profile, "age", None)) and profile.age() is not None else ""
        return [
            {
                "title": "Informations professionnelles & Agence",
                "icon": "ti ti-briefcase",
                "description": "Licence et activité d'agent",
                "fields": [
                    ("Nom de l'agence", profile.agency_name),
                    ("Numéro de licence", profile.license_number),
                    ("Spécialisation", profile.get_specialization_display()),
                    ("Expérience", f"{profile.years_experience} ans" if profile.years_experience is not None else ""),
                    ("Biographie", profile.bio),
                ],
            },
            {
                "title": "Identité & État civil",
                "icon": "ti ti-user",
                "description": "Données personnelles",
                "fields": [
                    ("Date de naissance", profile.birth_date),
                    ("Âge", age_str),
                    ("Lieu de naissance", profile.birth_place),
                    ("Sexe", profile.get_gender_display()),
                    ("Nationalité", str(profile.nationality) if profile.nationality else ""),
                ],
            },
        ]

    return [
        {
            "title": "Informations du club",
            "icon": "ti ti-shield",
            "description": "Structure et fonction",
            "fields": [
                ("Nom du club", profile.club_name),
                ("Fonction", profile.function),
            ],
        }
    ]


def _detail_fields(profile, section):
    fields = []
    for group in _field_groups(profile, section):
        for label, val in group["fields"]:
            if val is not None and str(val).strip():
                fields.append((label, val))
    return fields


@admin_required
def profile_detail(request, section, pk):
    config = DIRECTORIES.get(section)
    if not config:
        return redirect("admin_portal:dashboard")

    queryset = config["model"].objects.select_related(*config["select"])
    if section == "players":
        queryset = queryset.select_related("parent_nationality").prefetch_related(
            "previous_clubs__seasons", "files"
        )
    elif section == "coaches":
        queryset = queryset.select_related("parent_nationality").prefetch_related(
            "previous_clubs__seasons", "files"
        )

    profile = get_object_or_404(queryset, pk=pk)
    name = _profile_name(profile)
    photo = getattr(profile, "profile_photo", None)

    club_name = getattr(profile, "current_club_name", "") or ""
    club_country = getattr(profile, "current_club_country", "") or ""
    nationality_name = str(profile.nationality) if getattr(profile, "nationality", None) else ""
    parent_nationality_name = str(profile.parent_nationality) if getattr(profile, "parent_nationality", None) else ""

    club_logo_url = get_club_logo_url(club_name) if club_name else None
    club_flag_url = get_flag_url(club_country) if club_country else None
    nationality_flag_url = get_flag_url(nationality_name) if nationality_name else None
    parent_nationality_flag_url = get_flag_url(parent_nationality_name) if parent_nationality_name else None

    delete_url = reverse("admin_portal:profile_delete", kwargs={"section": section, "pk": profile.pk})

    parents_declaration = getattr(profile, "parents_declaration", None)
    parents_declaration_url = parents_declaration.url if parents_declaration else ""

    context = {
        "active_nav": section,
        "section": section,
        "section_title": config["title"],
        "profile": profile,
        "name": name,
        "initials": "".join(word[0] for word in name.split()[:2]).upper(),
        "photo_url": photo.url if photo else "",
        "fields": [(label, value) for label, value in _detail_fields(profile, section) if value],
        "field_groups": _field_groups(profile, section),
        "admin_url": f"/admin/{profile._meta.app_label}/{profile._meta.model_name}/{profile.pk}/change/",
        "delete_url": delete_url,
        "club_name": club_name,
        "club_logo_url": club_logo_url,
        "club_flag_url": club_flag_url,
        "nationality_flag_url": nationality_flag_url,
        "parent_nationality_flag_url": parent_nationality_flag_url,
        "previous_clubs": profile.previous_clubs.all() if hasattr(profile, "previous_clubs") else [],
        "uploaded_files": profile.files.all() if hasattr(profile, "files") else [],
        "parents_declaration_url": parents_declaration_url,
    }
    return render(request, "admin_portal/profile_detail.html", context)


@admin_required
def profile_delete(request, section, pk):
    config = DIRECTORIES.get(section)
    if not config:
        return redirect("admin_portal:dashboard")

    profile = get_object_or_404(
        config["model"].objects.select_related(*config["select"]), pk=pk
    )
    name = _profile_name(profile)
    if request.method == "POST":
        profile.delete()
        messages.success(request, f'Le profil « {name} » a été supprimé.')
        return redirect("admin_portal:directory", section=section)

    return render(
        request,
        "admin_portal/profile_confirm_delete.html",
        {
            "active_nav": section,
            "section": section,
            "section_title": config["title"],
            "name": name,
        },
    )


@admin_required
def directory(request, section):
    config = DIRECTORIES.get(section)
    if not config:
        return redirect("admin_portal:dashboard")

    queryset = config["model"].objects.select_related(*config["select"]).order_by("-created_at")
    query = request.GET.get("q", "").strip()
    status = request.GET.get("status", "").strip()
    if query:
        if section == "clubs":
            queryset = queryset.filter(Q(club_name__icontains=query) | Q(user__email__icontains=query) | Q(function__icontains=query))
        elif section in {"players", "coaches"}:
            queryset = queryset.filter(
                Q(first_name__icontains=query) |
                Q(last_name__icontains=query) |
                Q(user__email__icontains=query) |
                Q(current_club_name__icontains=query) |
                Q(current_club_division__icontains=query)
            )
        else:
            queryset = queryset.filter(Q(first_name__icontains=query) | Q(last_name__icontains=query) | Q(user__email__icontains=query))
    if status in {"active", "pending"}:
        queryset = queryset.filter(is_active=status == "active")

    page_obj = Paginator(queryset, 12).get_page(request.GET.get("page"))
    rows = [_directory_row(profile, section) for profile in page_obj.object_list]
    context = {
        "active_nav": section,
        "section": section,
        "title": config["title"],
        "singular": config["singular"],
        "total": queryset.count(),
        "query": query,
        "status": status,
        "page_obj": page_obj,
        "rows": rows,
    }
    return render(request, "admin_portal/directory.html", context)
