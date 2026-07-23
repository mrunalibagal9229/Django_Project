from django.db import models

class TaskModel(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    number = models.IntegerField()

    class Meta:
        db_table = 'taskmodel'