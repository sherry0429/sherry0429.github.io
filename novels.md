---
layout: page
title: "逆旅"
description: "A serialized novel in progress."
eyebrow: "Fiction"
---

<p class="novel-intro">
  A story about the long way home. New chapters appear here as they are written.
</p>

<p class="novel-meta">{{ site.novels.size }} chapters · ongoing</p>

<div class="novel-list">
  {% assign chapters = site.novels | sort: "date" %}
  {% for chapter in chapters %}
    <a class="novel-row reveal" href="{{ chapter.url | relative_url }}">
      <span class="novel-number">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</span>
      <span class="novel-title">{{ chapter.title | escape }}</span>
      <span class="novel-date">{{ chapter.date | date: "%Y.%m.%d" }}</span>
      <span class="novel-arrow" aria-hidden="true">→</span>
    </a>
  {% endfor %}
</div>
