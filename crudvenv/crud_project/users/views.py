from django.shortcuts import render,redirect,get_object_or_404
from django.urls import reverse
from .forms import UserProfileForm
from .models import UserProfile
from  rest_framework import viewsets
from .serializers import UserProfileSerializer


class UserProfileViewSet(viewsets.ModelViewSet):
    queryset=UserProfile.objects.all()
    serializer_class=UserProfileSerializer



# def add_user(request):
#     if request.method=='POST':
#         form = UserProfileForm(request.POST)
#         if form.is_valid():
#             form.save()
#             return redirect(reverse('user_list'))
#         else:
#             print(form.errors)   # Debugging
        
#     else:
#         form=UserProfileForm()

#     return render(request,'users/user_form.html',{'form':form, 'title':'Add a new user'})

# def user_list(request):
#     users=UserProfile.objects.all()
#     return render(request,'users/user_list.html',{'users':users})

# def update_user(request, user_id):
#     user=get_object_or_404(UserProfile, id=user_id)
#     if request.method=='POST':
#         form=UserProfileForm(request.POST, instance=user)
#         if form.is_valid():
#             form.save()
#             return redirect('user_list')
#     else:
#         form = UserProfileForm(instance=user)
#     return render(request, 'users/user_form.html',{'form':form, 'title':'update user'})

# def delete_user(request, user_id):
#     user = get_object_or_404(UserProfile, id=user_id)  # Fetch user or 404
    
#     user.delete()  # Delete user from DB
#     return redirect('user_list')  # Redirect to list after deletion
    