from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib import messages
from .models import CoachProfile
from .forms import CoachProfileForm, PreviousClubFormSet, FileFormSet, SeasonStatFormSet

@login_required
def coach_profile_edit(request):
    profile, _ = CoachProfile.objects.get_or_create(
        user=request.user,
        defaults={"first_name": request.user.first_name or "", "last_name": request.user.last_name or ""}
    )

    if request.method == "POST":
        form = CoachProfileForm(request.POST, request.FILES, instance=profile)
        clubs_fs = PreviousClubFormSet(request.POST, instance=profile)
        files_fs = FileFormSet(request.POST, request.FILES, instance=profile)

        if form.is_valid() and clubs_fs.is_valid() and files_fs.is_valid():
            form.save()
            clubs_fs.save()
            
            for i, club_form in enumerate(clubs_fs.forms):
                if club_form.cleaned_data.get('DELETE'):
                    continue
                club_instance = club_form.instance
                if not club_instance.pk:
                    continue
                prefix = f"seasons_form_{i}"
                season_fs = SeasonStatFormSet(request.POST, instance=club_instance, prefix=prefix)
                if season_fs.is_valid():
                    seasons = season_fs.save(commit=False)
                    for s in seasons:
                        s.coach = profile
                        s.club = club_instance
                        s.save()
                    for obj in season_fs.deleted_objects:
                        obj.delete()

            files_fs.save()
            return redirect("coaches:profile_success")
    else:
        form = CoachProfileForm(instance=profile)
        clubs_fs = PreviousClubFormSet(instance=profile)
        files_fs = FileFormSet(instance=profile)

    clubs_with_seasons = []
    for i, club_form in enumerate(clubs_fs.forms):
        club_instance = club_form.instance
        prefix = f"seasons_form_{i}"
        if club_instance.pk:
            season_fs = SeasonStatFormSet(instance=club_instance, prefix=prefix)
        else:
            season_fs = SeasonStatFormSet(prefix=prefix)
        clubs_with_seasons.append((club_form, season_fs))

    return render(request, "coaches/profile_edit.html", {
        "form": form, "clubs_fs": clubs_fs, "clubs_with_seasons": clubs_with_seasons, "files_fs": files_fs, "profile": profile
    })

@login_required
def coach_activate_ad(request):
    profile = get_object_or_404(CoachProfile, user=request.user)
    if not profile.is_complete_for_activation():
        messages.error(request, "Complète les champs obligatoires avant d’activer l’annonce.")
        return redirect("coaches:profile_edit")
    if profile.files.count() == 0:
        messages.error(request, "Ajoute au moins un fichier (CV/Photo/Vidéo) avant activation.")
        return redirect("coaches:profile_edit")

    profile.is_active = True
    profile.save(update_fields=["is_active"])
    messages.success(request, "Annonce activée ✅")
    return redirect("coaches:profile_edit")

@login_required
def coach_deactivate_ad(request):
    profile = get_object_or_404(CoachProfile, user=request.user)
    profile.is_active = False
    profile.save(update_fields=["is_active"])
    messages.info(request, "Annonce désactivée.")
    return redirect("coaches:profile_edit")

def _coach_profile_context(profile, is_public=False):
    personal_fields = ['first_name', 'last_name', 'birth_date', 'nationality', 'gender']
    personal_filled = sum(1 for f in personal_fields if getattr(profile, f, None))
    personal_progress = int((personal_filled / len(personal_fields)) * 100)

    coaching_fields = ['diplomas_certificates', 'current_club_name', 'status']
    coaching_filled = sum(1 for f in coaching_fields if getattr(profile, f, None))
    coaching_progress = int((coaching_filled / len(coaching_fields)) * 100)

    clubs_progress = min(profile.previous_clubs.count() * 50, 100)
    files_progress = min(profile.files.count() * 25, 100)
    completion_percentage = int((personal_progress + coaching_progress + clubs_progress + files_progress) / 4)

    return {
        'profile': profile,
        'previous_clubs': profile.previous_clubs.all(),
        'stats': profile.stats.select_related('club').all(),
        'files': profile.files.all(),
        'completion_percentage': completion_percentage,
        'personal_progress': personal_progress,
        'coaching_progress': coaching_progress,
        'clubs_progress': clubs_progress,
        'files_progress': files_progress,
        'is_public': is_public,
    }

def coach_public_profile(request, pk):
    profile = get_object_or_404(CoachProfile, pk=pk, is_active=True)
    return render(request, "coaches/profile_complete.html", _coach_profile_context(profile, is_public=True))

@login_required
def profile_complete(request):
    """Show profile completion progress for coaches"""
    profile, _ = CoachProfile.objects.get_or_create(
        user=request.user,
        defaults={"first_name": request.user.first_name or "", "last_name": request.user.last_name or ""}
    )

    context = _coach_profile_context(profile)
    return render(request, 'coaches/profile_complete.html', context)

@login_required
def profile_success(request):
    profile, _ = CoachProfile.objects.get_or_create(
        user=request.user,
        defaults={"first_name": request.user.first_name or "", "last_name": request.user.last_name or ""}
    )
    return render(request, "coaches/profile_success.html", {"profile": profile})
