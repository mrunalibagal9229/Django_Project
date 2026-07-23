from django.db import models

# Create your models here.

class IPLTeam(models.Model):
    jerseys = models.IntegerField()
    name = models.CharField(max_length=100)
    team = models.CharField(max_length=100)
    score = models.IntegerField()


    class Meta:
        db_table = 'team'


class Login(models.Model):
    email = models.CharField(max_length=100)
    password = models.CharField(max_length=100)


    class Meta:
        db_table = 'login' 