---
layout: page
title: projects
permalink: /projects/
nav: true
nav_order: 3
---

<!-- Laid out like the publications page: a filter box, then projects grouped under year headings (newest first) -->

{% assign sorted_projects = site.projects | sort: "date" | reverse %}
{% if sorted_projects.size > 0 %}

{% include bib_search.liquid %}

<div class="publications">
{% assign years = sorted_projects | group_by_exp: 'project', "project.date | date: '%Y'" %}
{% for year in years %}
<h2 class="bibliography">{{ year.name }}</h2>
{% include project_highlights.liquid projects=year.items bare=true %}
{% endfor %}
</div>
{% endif %}
