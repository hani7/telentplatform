from django.urls import path
from . import views

app_name = "clubs"

urlpatterns = [
    path("me/", views.club_profile_edit, name="profile_edit"),
    path("me/profile/", views.club_profile, name="profile"),
    path("me/success/", views.club_profile_success, name="profile_success"),
    path("join/<str:token>/", views.club_invite, name="invite"),
    path("dashboard/", views.club_dashboard, name="dashboard"),
    path("send-offer/", views.club_send_offer, name="send_offer"),
]
