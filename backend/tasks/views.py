from rest_framework import viewsets, permissions
from .models import Task
from .serializers import TaskSerializer

class TaskViewSet(viewsets.ModelViewSet):
    """
    API برای مدیریت تسک‌ها
    فقط کاربر لاگین‌شده می‌تونه تسک‌های خودش رو ببینه و مدیریت کنه
    """
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # فقط تسک‌های متعلق به کاربر لاگین‌شده
        return Task.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        # هنگام ساخت تسک جدید، کاربر لاگین‌شده رو به عنوان owner ست می‌کنیم
        serializer.save(owner=self.request.user)
