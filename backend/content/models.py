from django.core.exceptions import ValidationError
from django.db import models


def max_3mb(f):
    if f.size > 3 * 1024 * 1024:
        raise ValidationError('Image is over 3 MB. Compress it first (squoosh.app works well).')


class SiteContent(models.Model):
    """One row only: the texts and photos that appear around the site. Leave a field empty to use the built-in default."""

    # Hero
    hero_role = models.CharField('Hero: role line', max_length=120, blank=True, help_text='e.g. Web developer & programmer')
    hero_intro = models.TextField('Hero: intro paragraph', blank=True)
    photo_punk = models.ImageField('Hero photo 1: punk collage (shows first)', upload_to='site/', blank=True, validators=[max_3mb])
    photo_original = models.ImageField('Hero photo 2: original', upload_to='site/', blank=True, validators=[max_3mb])
    # About
    about_lead = models.TextField('About: first (bigger) paragraph', blank=True)
    about_text = models.TextField('About: second paragraph', blank=True)
    # Contact
    contact_intro = models.TextField('Contact: intro text', blank=True)
    email = models.EmailField(blank=True)
    linkedin = models.CharField('LinkedIn (without https://)', max_length=200, blank=True)
    github = models.CharField('GitHub (without https://)', max_length=200, blank=True)

    class Meta:
        verbose_name = 'Site content'
        verbose_name_plural = 'Site content'

    def save(self, *args, **kwargs):
        self.pk = 1  # always the same single row
        super().save(*args, **kwargs)

    def __str__(self):
        return 'Site content'


class Project(models.Model):
    THEMES = [('mocha', 'Mocha'), ('lav', 'Lavender'), ('night', 'Night'), ('rose', 'Rose'), ('sky', 'Sky')]

    name = models.CharField(max_length=80)
    kind = models.CharField('Label', max_length=40, default='Web app', help_text='Web app, Automation, Chrome extension, Game for GamePix...')
    blurb = models.CharField('Short description', max_length=200)
    stack = models.CharField(max_length=120, blank=True, help_text='Comma separated: React, Django')
    theme = models.CharField(max_length=10, choices=THEMES, default='mocha', help_text='Colour of the card when it has no picture')
    visual = models.ImageField('Card picture (3D render or cover)', upload_to='projects/', blank=True, validators=[max_3mb])
    screenshot = models.ImageField('Real screenshot (optional)', upload_to='projects/', blank=True, validators=[max_3mb],
                                   help_text='If set, the card shows this in a browser frame instead of the picture above')
    live_url = models.URLField('Live demo link', blank=True)
    code_url = models.URLField('Source code link', blank=True)
    order = models.PositiveSmallIntegerField(default=0, help_text='Lower numbers come first')
    published = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.name


class Certification(models.Model):
    title = models.CharField(max_length=120)
    issuer = models.CharField(max_length=120, blank=True)
    year = models.CharField(max_length=10, blank=True)
    image = models.ImageField(upload_to='certs/', blank=True, validators=[max_3mb])
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order', 'id']

    def __str__(self):
        return self.title