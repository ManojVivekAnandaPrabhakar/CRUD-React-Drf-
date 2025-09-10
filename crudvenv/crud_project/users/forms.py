from django import forms
from .models import UserProfile

class UserProfileForm(forms.ModelForm):
    class Meta:
        model=UserProfile
        fields=['firstname','middlename','lastname','email','age','phone']
        labels = {
            'age': 'Age',
            'phone': 'Phone Number'
        }