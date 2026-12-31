---
layout: page
title: résumé
permalink: /resume/
nav: true
nav_order: 1
---

{% assign resume_pdf = '/assets/pdf/derek_fan_resume.pdf' | relative_url %}

<p><a href="{{ resume_pdf }}" target="_blank" rel="noopener">Download PDF</a></p>

<style>
  .resume-page {
    display: block;
    width: 100%;
    aspect-ratio: 8.5 / 11;
    border: 1px solid var(--global-divider-color);
  }
  .resume-picture {
    display: none;
    background-color: #fff;
  }
  @media (pointer: coarse) {
    .resume-viewer {
      display: none;
    }
    .resume-picture {
      display: block;
    }
  }
</style>

<!--
  Phones and tablets do not fit a PDF to its frame, and some cannot show one in a page at all. They get a
  picture of it, which opens the PDF. It is drawn from the PDF each time the site is deployed (see deploy.yml).
-->

<a class="resume-page resume-picture" href="{{ resume_pdf }}" target="_blank" rel="noopener"><img src="{{ resume_pdf | replace: '.pdf', '.svg' }}" alt="Derek Fan résumé (opens the PDF)" width="612" height="792" loading="lazy" style="display: block; width: 100%; height: 100%;"></a>

<iframe class="resume-page resume-viewer" src="{{ resume_pdf }}#toolbar=0&navpanes=0&view=Fit&zoom=page-fit" title="Derek Fan résumé (PDF)"></iframe>

<script>
  // so that they do not load the PDF for nothing either
  if (window.matchMedia("(pointer: coarse)").matches) document.querySelector(".resume-viewer").remove();
</script>
