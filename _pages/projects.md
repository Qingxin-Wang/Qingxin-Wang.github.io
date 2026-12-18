---
layout: page
title: Projects
permalink: /projects/
description: Technical notes and demonstrations from my aerial manipulation and RoboMaster projects.
nav: true
nav_order: 3
---

<div class="projects projects-list">
  {% assign sorted_projects = site.projects | sort: "importance" %}
  <ol class="project-list">
    {% for project in sorted_projects %}
      {% include project_entry.liquid project=project %}
    {% endfor %}
  </ol>
</div>
