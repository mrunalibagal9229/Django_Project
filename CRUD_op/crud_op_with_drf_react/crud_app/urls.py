from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ViewModel

r  = DefaultRouter()
r.register('crud_app', ViewModel)

urlpatterns = [
    path('', include(r.urls))
]