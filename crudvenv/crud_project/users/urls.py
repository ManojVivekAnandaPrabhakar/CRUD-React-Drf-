from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views 


router=DefaultRouter()
router.register(r'users',views.UserProfileViewSet)


urlpatterns=[
    path('',include(router.urls)),
    # path('add/',views.add_user,name='add_user'),
    # path('list/',views.user_list,name='user_list'),
    # path('update/<int:user_id>/',views.update_user,name='update_user'),
    # path('delete/<int:user_id>/',views.delete_user,name='delete_user')
]