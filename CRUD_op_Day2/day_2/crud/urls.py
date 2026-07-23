from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import IPLView, login

r =DefaultRouter();
r.register('crud', IPLView)
# register app name and view file class name

urlpatterns = [
    path('', include(r.urls)),

    path('login/',login),
]
