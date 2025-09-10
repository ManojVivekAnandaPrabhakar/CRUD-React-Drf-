from django.db import models

class UserProfile(models.Model):
    firstname = models.CharField(max_length=50)
    middlename = models.CharField(max_length=50, blank=True, default='')
    lastname = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    age = models.IntegerField()
    phone = models.CharField(max_length=10)

    def __str__(self):
        return f"{self.firstname} {self.middlename} {self.lastname} | {self.email}"
