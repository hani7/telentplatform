from django.contrib.auth.backends import ModelBackend
from django.db.models import Q
from .models import User


class FlexibleAuthBackend(ModelBackend):
    """
    Authenticate with username, email, or phone number.
    Falls back to Django's standard ModelBackend permission checks.
    """

    def authenticate(self, request, username=None, password=None, **kwargs):
        if not username or not password:
            return None

        identifier = username.strip()
        if not identifier:
            return None

        # 1. Exact username lookup first (usernames are unique across actors)
        exact_user = User.objects.filter(username__iexact=identifier).first()
        if exact_user is not None:
            if exact_user.check_password(password) and self.user_can_authenticate(exact_user):
                return exact_user
            return None

        # 2. Email or phone lookup (supports multiple test/actor accounts per email)
        candidates = (
            User.objects.filter(
                Q(email__iexact=identifier) | Q(phone=identifier)
            )
            .distinct()
            .order_by("-is_verified", "-last_login", "-date_joined", "-id")
        )

        matched_any_candidate = False
        for candidate in candidates:
            matched_any_candidate = True
            if candidate.check_password(password) and self.user_can_authenticate(candidate):
                return candidate

        if not matched_any_candidate:
            # Run default password hasher to mitigate timing attacks
            User().set_password(password)
        return None
