from django.urls import path
from .views import ScanURLView, ScanTextView

urlpatterns = [
    path('scan/url', ScanURLView.as_view(), name='scan_url'),
    path('scan/text', ScanTextView.as_view(), name='scan_text'),
]
