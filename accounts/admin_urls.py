from django.urls import path

from . import admin_views


app_name = "admin_portal"

urlpatterns = [
    path("login/", admin_views.AdminLoginView.as_view(), name="login"),
    path("logout/", admin_views.admin_logout, name="logout"),
    path("", admin_views.dashboard, name="dashboard"),
    path("<str:section>/<int:pk>/delete/", admin_views.profile_delete, name="profile_delete"),
    path("<str:section>/<int:pk>/", admin_views.profile_detail, name="profile_detail"),
    path("<str:section>/", admin_views.directory, name="directory"),
]
