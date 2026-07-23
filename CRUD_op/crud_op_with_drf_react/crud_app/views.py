from django.shortcuts import render

# viewssets and serializer class and model class

from rest_framework import viewsets
from .models import TaskModel
from .serializers import TaskSerializer

class ViewModel(viewsets.ModelViewSet):
    queryset = TaskModel.objects.all()
    serializer_class = TaskSerializer



'''
In Django REST Framework, views.py contains the logic 
that handles API requests and decides what response to return.
'''