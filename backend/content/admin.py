from django.contrib import admin
from django.utils.html import format_html

from .models import Certification, Project, SiteContent

admin.site.site_header = 'Portfolio admin'
admin.site.site_title = 'Portfolio admin'
admin.site.index_title = 'Edit your site'


def thumb(f):
    return format_html('<img src="{}" style="height:48px;border-radius:6px">', f.url) if f else '-'


@admin.register(SiteContent)
class SiteContentAdmin(admin.ModelAdmin):
    fieldsets = (
        ('Hero', {'fields': ('hero_role', 'hero_intro', 'photo_punk', 'photo_original')}),
        ('About', {'fields': ('about_lead', 'about_text')}),
        ('Contact', {'fields': ('contact_intro', 'email', 'linkedin', 'github')}),
    )

    def has_add_permission(self, request):
        return not SiteContent.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('name', 'kind', 'preview', 'order', 'published')
    list_editable = ('order', 'published')
    search_fields = ('name', 'blurb')

    @admin.display(description='Picture')
    def preview(self, obj):
        return thumb(obj.screenshot or obj.visual)


@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ('title', 'issuer', 'year', 'preview', 'order')
    list_editable = ('order',)

    @admin.display(description='Image')
    def preview(self, obj):
        return thumb(obj.image)