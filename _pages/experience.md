---
layout: page
title: experience
permalink: /experience/
nav: true
nav_order: 2
cv: true
---

<!-- Laid out like the publications page: a filter box, then entries grouped under year headings (by start year, newest first) -->

{% if site.plugins contains 'al_folio_cv' and site.al_folio.features.cv.enabled != false and site.data.cv and site.data.cv.cv and site.data.cv.cv.sections.Experience %}
{% assign all_entries = site.data.cv.cv.sections.Experience | where_exp: 'entry', "entry.position contains 'Intern'" | al_cv_sort_by_date %}
{% if all_entries.size > 0 %}

{% include bib_search.liquid %}

<div class="publications cv">
{% comment %} each entry's anchor is its number by date, oldest first from 0 (e.g. /experience/#0) {% endcomment %}
{% assign experience_numbering = all_entries %}
{% assign years = all_entries | group_by_exp: 'entry', "entry.start_date | slice: 0, 4" %}
{% for year in years %}
<h2 class="bibliography">{{ year.name }}</h2>
{% assign entries = year.items %}
{% include cv/experience.liquid %}
{% endfor %}
</div>
{% endif %}
{% endif %}
