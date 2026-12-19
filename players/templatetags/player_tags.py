from django import template
from players.countries import COUNTRY_TO_ISO, get_country_iso, get_flag_url
from players.club_utils import get_club_logo_url

register = template.Library()


@register.filter
def flag_url(country_name):
    """
    Returns the URL to the flag image for a given country name using flagcdn.
    Returns None if the country is not recognized or is empty.
    """
    return get_flag_url(country_name)


@register.filter
def club_logo_url(club_name):
    return get_club_logo_url(club_name)
