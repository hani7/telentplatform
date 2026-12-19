import logging

from django.conf import settings
from django.core.mail import send_mail
from django.template.loader import render_to_string

logger = logging.getLogger(__name__)

class EmailDeliveryError(RuntimeError):
    """Raised when the mail server does not accept an OTP message."""


def send_otp_email(user, otp_code):
    """
    Send an OTP verification code to the user's email address.
    Shared between the web views (accounts/views.py) and the API views (accounts/api_views.py).
    """
    subject = "Votre code de verification FOOTOP"
    message = (
        f"Bonjour {user.first_name or user.username},\n\n"
        f"Votre code de vérification FOOTOP est :\n\n"
        f"    {otp_code}\n\n"
        f"Ce code expire dans 10 minutes.\n"
        f"Si vous n'avez pas créé de compte, ignorez cet email.\n\n"
        f"— L'équipe FOOTOP"
    )
    html_message = render_to_string("accounts/otp_verification_email.html", {
        "first_name": user.first_name or user.username,
        "otp_code": otp_code,
    })

    try:
        delivered = send_mail(
            subject, message, settings.DEFAULT_FROM_EMAIL, [user.email],
            fail_silently=False,
            html_message=html_message,
        )
    except Exception as exc:
        logger.exception("OTP email delivery failed for user_id=%s", user.pk)
        raise EmailDeliveryError("The verification email could not be delivered.") from exc

    if delivered != 1:
        logger.error("OTP mail backend accepted no message for user_id=%s", user.pk)
        raise EmailDeliveryError("The verification email was not accepted by the mail server.")
    return True
