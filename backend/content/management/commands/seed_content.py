from pathlib import Path

from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand

from content.models import Certification, Project, SiteContent

PUBLIC = Path(settings.BASE_DIR).parent / 'frontend' / 'public'

THEMES = ['mocha', 'lav', 'night', 'rose', 'sky']

PROJECTS = [
    ("Bookify", "Full-Stack Platform · Thesis Project",
     "Book recommendation and online reading platform. Content-based recommendations using TF-IDF and cosine similarity, with cold-start handling for new users and a full review system.",
     "Django REST Framework, React, PostgreSQL, TF-IDF / Cosine Similarity",
     "https://github.com/Sujana-deve/bookify-book-recommendation", "bookify"),
    ("FashionHub", "E-commerce Platform",
     "Django e-commerce app with cart, checkout, product reviews, authentication, password reset, order history, and eSewa sandbox payment integration.",
     "Django, PostgreSQL, eSewa Payments, Auth & Reviews",
     "https://github.com/Sujana-deve/Shopiing-app", "fashionhub"),
    ("Lead Scoring Automation", "Marketing Automation",
     "Django dashboard built around time-decay lead scoring — exponential decay, 30-day half-life, compound bonuses, CSV uploads, filtering, and a results interface.",
     "Python, Django, Pandas",
     "https://github.com/Sujana-deve/automation-tool", "leadscoring"),
    ("QuickBites", "Full-Stack Web App",
     "Food ordering platform where users browse items, customize cart selections, and follow a straightforward checkout flow.",
     "React, Django, Tailwind CSS",
     "https://github.com/Sujana-deve/foodApp", "quickbites"),
    ("Bulk SMS Campaign Engine", "Backend Automation",
     "SMS application to schedule messages, organize contact groups, and track delivery logs for automated messaging flows.",
     "Django, Python, Database Models",
     "https://github.com/Sujana-deve/sms-campaign-engine", "smscampaign"),
    ("Blogging App", "Content Platform",
     "Blogging engine where users create accounts, write posts with markdown formatting, and comment on articles.",
     "Django ORM, Auth Middleware, Python",
     "https://github.com/Sujana-deve/blogging-app", "blogapp"),
    ("Skyslab", "Browser Game",
     "A stacking game where you build a skyscraper at night, with altitude zones and wind. Built as a single HTML and JavaScript file.",
     "HTML, JavaScript", "", ""),
    ("CommentBot", "Chrome Extension · Internship Project",
     "Manifest V3 extension that automates LinkedIn commenting with two AI providers, comment variant rotation, and ramp-up scheduling. Built during my internship at BrandBuilder.",
     "Chrome Extension (MV3), JavaScript, Playwright, Jest", "", ""),
]

CERTS = [
    ("Python (Basic)", "HackerRank", "2025", "certs/python-basic.jpg"),
    ("Software Engineer", "HackerRank", "2025", "certs/software-engineer.jpg"),
    ("Tech Quiz Coordinator", "College Tech Expo", "2025", "certs/quiz-coordinator.jpg"),
]


def find_image(folder, stem):
    if not stem:
        return None
    for p in (PUBLIC / folder).glob(f'{stem}.*'):
        return p
    return None


class Command(BaseCommand):
    help = 'One-time import of the built-in projects, certifications and site content. Safe to re-run: it never overwrites existing entries.'

    def handle(self, *args, **opts):
        SiteContent.objects.get_or_create(pk=1, defaults={
            'email': 'sharmasujana420@gmail.com',
            'github': 'github.com/Sujana-deve',
            'linkedin': 'www.linkedin.com/in/sujana-sharma-b2230b416/',
        })

        for i, (name, kind, blurb, stack, code, visual) in enumerate(PROJECTS):
            obj, created = Project.objects.get_or_create(name=name, defaults={
                'kind': kind, 'blurb': blurb[:200], 'stack': stack[:120],
                'code_url': code, 'order': i, 'theme': THEMES[i % len(THEMES)],
            })
            if created:
                img = find_image('projects', visual)
                if img:
                    with open(img, 'rb') as f:
                        obj.visual.save(img.name, File(f), save=True)
                else:
                    self.stdout.write(f'  no picture found for {name}: upload one in admin')
            self.stdout.write(f'{"added" if created else "kept "} project {name}')

        for i, (title, issuer, year, path) in enumerate(CERTS):
            obj, created = Certification.objects.get_or_create(title=title, defaults={
                'issuer': issuer, 'year': year, 'order': i})
            if created:
                src = PUBLIC / path
                if src.exists():
                    with open(src, 'rb') as f:
                        obj.image.save(src.name, File(f), save=True)
            self.stdout.write(f'{"added" if created else "kept "} certification {title}')