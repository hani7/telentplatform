from urllib.parse import urlencode
from uuid import uuid4

from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.core import signing
from django.db import transaction
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from django.views.decorators.cache import cache_page
from django.views.decorators.vary import vary_on_cookie
from django.urls import reverse

from accounts.models import User
from players.models import PlayerProfile
from players.countries import COUNTRY_TO_ISO
from coaches.models import CoachProfile
from offers.models import Offer
from search.utils import split_by_visibility, get_viewer_context
from .models import ClubProfile
from .forms import ClubFunctionForm, ClubInviteForm, ClubProfileForm

INVITE_SALT = "clubs.member-invitation"
INVITE_MAX_AGE = 7 * 24 * 60 * 60

# Minimum columns for list rendering
_PLAYER_LIST_FIELDS = (
    "id", "first_name", "last_name", "position", "status", "foot",
    "height_cm", "desired_salary", "availability",
    "current_club_name", "current_club_country",
    "nationality_id",
    "visibility_mode", "visibility_filters", "visibility_exceptions",
    "user_id",
)
_COACH_LIST_FIELDS = (
    "id", "first_name", "last_name", "status",
    "current_club_name", "current_club_country",
    "diplomas_certificates",
    "nationality_id",
    "visibility_mode", "visibility_filters", "visibility_exceptions",
    "user_id",
)


@login_required
def club_profile_edit(request):
    """Club profile completion / edit page."""
    if request.user.role != User.Role.CLUB:
        return redirect("home")
    profile, _ = ClubProfile.objects.get_or_create(
        user=request.user,
        defaults={"club_name": request.user.first_name or ""},
    )

    function_step = request.GET.get("step") == "2"
    if profile.parent_club_id and not function_step:
        return redirect(reverse("clubs:profile_edit") + "?step=2")
    form_class = ClubFunctionForm if function_step else ClubProfileForm
    first_completion = function_step and not (profile.member_first_name and profile.member_last_name)

    if request.method == "POST":
        form = form_class(request.POST, request.FILES, instance=profile)
        if form.is_valid():
            form.save()
            if not function_step:
                return redirect(reverse("clubs:profile_edit") + "?step=2")
            if first_completion and not profile.parent_club_id:
                return redirect("clubs:profile_success")
            messages.success(request, "Profil club mis à jour ✅")
            return redirect("clubs:profile")
    else:
        form = form_class(instance=profile)

    return render(request, "clubs/profile_edit.html", {
        "form": form,
        "profile": profile,
        "function_step": function_step,
        "country_codes": COUNTRY_TO_ISO,
    })


@login_required
def club_profile_success(request):
    if request.user.role != User.Role.CLUB:
        return redirect("home")
    profile = get_object_or_404(ClubProfile, user=request.user)
    if not profile.member_first_name or not profile.member_last_name or profile.parent_club_id:
        return redirect("clubs:profile")
    return render(request, "clubs/profile_edit.html", {
        "profile_success": True,
        **club_share_context(request, profile),
    })


@login_required
def club_profile(request):
    if request.user.role != User.Role.CLUB:
        return redirect("home")
    profile = ClubProfile.objects.filter(user=request.user).first()
    if not profile or not profile.member_first_name or not profile.member_last_name:
        return redirect("clubs:profile_edit")

    club = profile.parent_club or profile
    return render(request, "clubs/profile_edit.html", {
        "profile": profile,
        "club": club,
        "overview": True,
        **club_share_context(request, club),
    })


def club_share_context(request, club):
    token = signing.dumps(club.pk, salt=INVITE_SALT)
    invite_url = request.build_absolute_uri(reverse("clubs:invite", args=[token]))
    invite_text = f"Rejoins {club.club_name} sur FOOTOP : {invite_url}"
    return {
        "invite_url": invite_url,
        "whatsapp_url": "https://wa.me/?" + urlencode({"text": invite_text}),
        "email_url": "mailto:?" + urlencode({
            "subject": "Invitation FOOTOP", "body": invite_text,
        }).replace("+", "%20"),
    }


def club_invite(request, token):
    try:
        club_id = signing.loads(token, salt=INVITE_SALT, max_age=INVITE_MAX_AGE)
    except signing.BadSignature:
        return render(request, "clubs/profile_edit.html", {"invalid_invite": True}, status=400)
    club = get_object_or_404(ClubProfile, pk=club_id, user__role=User.Role.CLUB)
    form = ClubInviteForm(request.POST, request.FILES) if request.method == "POST" else ClubInviteForm()
    if request.method == "POST" and form.is_valid():
        with transaction.atomic():
            member = form.save(commit=False)
            user = User.objects.create_user(
                username=f"club-{uuid4().hex[:16]}",
                password=form.cleaned_data["password"],
                first_name=member.member_first_name,
                last_name=member.member_last_name,
                role=User.Role.CLUB,
            )
            member.user = user
            member.parent_club = club
            for field in ("club_name", "country", "league", "logo_url", "logo_image"):
                setattr(member, field, getattr(club, field))
            member.save()
        login(request, user, backend="django.contrib.auth.backends.ModelBackend")
        return redirect("clubs:profile")
    return render(request, "clubs/profile_edit.html", {
        "form": form, "club": club, "function_step": True, "invite": True,
    })


@login_required
@vary_on_cookie
@cache_page(60 * 5)                # ✅ cache dashboard HTML for 5 minutes
def club_dashboard(request):
    """
    Club dashboard: browse players + coaches with filters.
    Same optimisations as agent_dashboard (only, select_related, split_by_visibility).
    """
    if request.user.role != User.Role.CLUB:
        messages.error(request, "Accès réservé aux Clubs.")
        return redirect("home")

    role_filter = request.GET.get("role", "ALL")
    viewer = get_viewer_context(request.user)

    players = []
    coaches = []

    # ── Players ────────────────────────────────────────────────────────────────
    if role_filter in ("ALL", "PLAYER"):
        qs = (
            PlayerProfile.objects
            .filter(is_active=True)
            .select_related("nationality")
            .only(*_PLAYER_LIST_FIELDS)
        )

        if role_filter == "PLAYER":
            position   = (request.GET.get("position") or "").strip()
            country    = (request.GET.get("country") or "").strip()
            status     = (request.GET.get("status") or "").strip()
            foot       = (request.GET.get("foot") or "").strip()
            height_min = request.GET.get("height_min")
            height_max = request.GET.get("height_max")
            salary_min = request.GET.get("salary_min")
            salary_max = request.GET.get("salary_max")

            if position:    qs = qs.filter(position__icontains=position)
            if country:     qs = qs.filter(current_club_country__icontains=country)
            if status:      qs = qs.filter(status=status)
            if foot:        qs = qs.filter(foot=foot)
            if height_min:  qs = qs.filter(height_cm__gte=int(height_min))
            if height_max:  qs = qs.filter(height_cm__lte=int(height_max))
            if salary_min:  qs = qs.filter(desired_salary__gte=int(salary_min))
            if salary_max:  qs = qs.filter(desired_salary__lte=int(salary_max))

        qs = qs.order_by("-id")  # unsliced — split_by_visibility slices internally
        players = split_by_visibility(
            qs,
            viewer_country=viewer["viewer_country"],
            viewer_division=viewer["viewer_division"],
            viewer_club=viewer["viewer_club"],
            limit=50,
        )

    # ── Coaches ────────────────────────────────────────────────────────────────
    if role_filter in ("ALL", "COACH"):
        qs = (
            CoachProfile.objects
            .filter(is_active=True)
            .select_related("nationality")
            .only(*_COACH_LIST_FIELDS)
        )

        if role_filter == "COACH":
            status     = (request.GET.get("status") or "").strip()
            country    = (request.GET.get("country") or "").strip()
            diploma_kw = (request.GET.get("diploma") or "").strip()

            if status:      qs = qs.filter(status=status)
            if country:     qs = qs.filter(current_club_country__icontains=country)
            if diploma_kw:  qs = qs.filter(diplomas_certificates__icontains=diploma_kw)

        qs = qs.order_by("-id")  # unsliced — split_by_visibility slices internally
        coaches = split_by_visibility(
            qs,
            viewer_country=viewer["viewer_country"],
            viewer_division=viewer["viewer_division"],
            viewer_club=viewer["viewer_club"],
            limit=50,
        )

    return render(request, "clubs/dashboard.html", {
        "role_filter": role_filter,
        "players": players,
        "coaches": coaches,
    })


@login_required
def club_send_offer(request):
    """Quick offer send from club dashboard (POST only)."""
    if request.user.role != User.Role.CLUB:
        messages.error(request, "Accès réservé aux Clubs.")
        return redirect("home")

    if request.method == "POST":
        recipient_id = request.POST.get("recipient_id")
        title        = request.POST.get("title", "").strip()
        message_text = request.POST.get("message", "").strip()

        if not recipient_id or not title or not message_text:
            messages.error(request, "Tous les champs sont obligatoires.")
        else:
            recipient = get_object_or_404(
                User.objects.only("id", "role", "first_name", "last_name", "username"),
                pk=recipient_id
            )
            if recipient.role not in (User.Role.PLAYER, User.Role.COACH):
                messages.error(request, "Destinataire invalide.")
            else:
                Offer.objects.create(
                    sender=request.user,
                    recipient=recipient,
                    title=title,
                    message=message_text,
                )
                messages.success(
                    request,
                    f"Offre envoyée à {recipient.get_full_name() or recipient.username} ✅",
                )

    return redirect("clubs:dashboard")
