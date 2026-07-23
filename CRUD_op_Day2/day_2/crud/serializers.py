from rest_framework import serializers
from .models import IPLTeam, Login

class IPLSeri(serializers.ModelSerializer):
    class Meta:
        model = IPLTeam #model file class name
        fields = '__all__'



class LoginSeri(serializers.ModelSerializer):
    class Meta:
        model = Login
        fields = '__all__'