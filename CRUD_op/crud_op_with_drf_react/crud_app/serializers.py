from rest_framework import serializers

'''
This module provides classes and tools that help convert data between:
Python/Django objects (such as model instances)
JSON (or other API-friendly formats)
'''
from .models import TaskModel


class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskModel  #model file class name
        fields = '__all__'

# Convert Model Data to JSON (Serialization)

'''

In Django REST Framework (DRF), 
serializers act as a bridge between your Django models (Python objects) and data formats such as JSON.



Convert JSON to Model Data (Deserialization)

When a client sends:

{
    "name": "ram",
    "age": 23,
    "number": 1234567890
}
'''