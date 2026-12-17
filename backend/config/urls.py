from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('contact.urls')),
    path('api/', include('content.urls')),
]

# Serves uploaded images while developing (only when DEBUG=True).
# On PythonAnywhere the /media/ static mapping on the Web tab does this instead.
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)