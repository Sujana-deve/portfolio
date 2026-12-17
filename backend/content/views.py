from django.http import JsonResponse
from django.views.decorators.http import require_GET

from .models import Certification, Project, SiteContent


def _url(f):
    return f.url if f else ''  # relative, e.g. /media/projects/x.jpg. The frontend adds the API host.


@require_GET
def content(request):
    s = SiteContent.objects.first()
    site = {}
    if s:
        site = {
            'hero_role': s.hero_role, 'hero_intro': s.hero_intro,
            'photo_punk': _url(s.photo_punk), 'photo_original': _url(s.photo_original),
            'about_lead': s.about_lead, 'about_text': s.about_text,
            'contact_intro': s.contact_intro, 'email': s.email, 'linkedin': s.linkedin, 'github': s.github,
        }
    projects = [
        {
            'name': p.name, 'kind': p.kind, 'blurb': p.blurb, 'stack': p.stack, 'theme': p.theme,
            'visual': _url(p.visual), 'screenshot': _url(p.screenshot),
            'live_url': p.live_url, 'code_url': p.code_url,
        }
        for p in Project.objects.filter(published=True)
    ]
    certs = [
        {'title': c.title, 'issuer': c.issuer, 'year': c.year, 'image': _url(c.image)}
        for c in Certification.objects.all()
    ]
    resp = JsonResponse({'site': site, 'projects': projects, 'certifications': certs})
    resp['Cache-Control'] = 'public, max-age=60'
    return resp