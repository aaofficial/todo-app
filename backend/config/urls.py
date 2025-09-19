from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import Hello
urlpatterns = [

    path('', Hello, name='Hello'),  # مسیر تسک‌ها
    path('api/', include('tasks.urls')),  # مسیر تسک‌ها
    path('api/auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
