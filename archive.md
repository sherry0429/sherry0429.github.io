---
layout: page
title: "Archive"
description: "Every note, grouped by time and by topic."
eyebrow: "Index"
---

<div class="archive-shell" data-archive>
  <div class="archive-tabs" role="tablist" aria-label="Archive views">
    <button class="archive-tab is-active" id="tab-date" type="button" role="tab" aria-selected="true" aria-controls="panel-date" data-archive-tab="date">By date</button>
    <button class="archive-tab" id="tab-tag" type="button" role="tab" aria-selected="false" aria-controls="panel-tag" data-archive-tab="tag">By tag</button>
  </div>

  <section id="panel-date" class="archive-panel is-active" role="tabpanel" aria-labelledby="tab-date" data-archive-panel="date">
    {% assign years = site.posts | group_by_exp: "post", "post.date | date: '%Y'" | sort: "name" | reverse %}
    {% for year in years %}
      <div class="archive-year">
        <h2 class="archive-year-title">{{ year.name }}</h2>

        {% assign months = year.items | group_by_exp: "post", "post.date | date: '%Y-%m'" | sort: "name" | reverse %}
        {% for month in months %}
          <div class="archive-month">
            <h3 class="archive-month-title">{{ month.items.first.date | date: "%B %Y" }}</h3>
            <ul class="archive-list">
              {% for post in month.items %}
                <li class="archive-item">
                  <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
                  <span class="archive-item-meta">{{ post.date | date: "%d" }}{% if post.tags.size > 0 %} · {{ post.tags | join: " · " }}{% endif %}</span>
                </li>
              {% endfor %}
            </ul>
          </div>
        {% endfor %}
      </div>
    {% endfor %}
  </section>

  <section id="panel-tag" class="archive-panel" role="tabpanel" aria-labelledby="tab-tag" data-archive-panel="tag" hidden>
    {% assign tags = site.tags | sort %}
    <div class="tag-cloud" aria-label="Topics">
      {% for tag in tags %}
        <a class="tag-chip" href="#tag-{{ tag[0] | slugify }}">{{ tag[0] }}<span>{{ tag[1].size }}</span></a>
      {% endfor %}
    </div>

    {% for tag in tags %}
      <div class="archive-tag-group" id="tag-{{ tag[0] | slugify }}">
        <h2 class="archive-year-title">{{ tag[0] }}</h2>
        <ul class="archive-list">
          {% for post in tag[1] %}
            <li class="archive-item">
              <a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a>
              <span class="archive-item-meta">{{ post.date | date: "%Y-%m-%d" }}</span>
            </li>
          {% endfor %}
        </ul>
      </div>
    {% endfor %}
  </section>

  <noscript>
    <style>
      .archive-tabs { display: none; }
      .archive-panel[hidden] { display: block; }
    </style>
  </noscript>
</div>
