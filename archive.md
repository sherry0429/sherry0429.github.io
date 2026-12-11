---
layout: page
title: "Archive"
title_zh: "归档"
title_en: "Archive"
eyebrow_zh: "索引"
eyebrow_en: "Index"
description: "Every note, grouped by time and by topic."
description_zh: "所有笔记，按时间和主题分组。"
description_en: "Every note, grouped by time and by topic."
---

<div class="archive-shell" data-archive>
  <div class="archive-tabs" role="tablist" aria-label="Archive views">
    <button class="archive-tab is-active" id="tab-date" type="button" role="tab" aria-selected="true" aria-controls="panel-date" data-archive-tab="date">{% include bilingual.html zh="按时间" en="By date" %}</button>
    <button class="archive-tab" id="tab-tag" type="button" role="tab" aria-selected="false" aria-controls="panel-tag" data-archive-tab="tag">{% include bilingual.html zh="按标签" en="By tag" %}</button>
  </div>

  <section id="panel-date" class="archive-panel is-active" role="tabpanel" aria-labelledby="tab-date" data-archive-panel="date">
    {% assign years = site.posts | group_by_exp: "post", "post.date | date: '%Y'" | sort: "name" | reverse %}
    {% for year in years %}
      <div class="archive-year">
        <h2 class="archive-year-title">{{ year.name }}</h2>

        {% assign months = year.items | group_by_exp: "post", "post.date | date: '%Y-%m'" | sort: "name" | reverse %}
        {% for month in months %}
          <div class="archive-month">
            <h3 class="archive-month-title">
              <span data-lang="zh">{{ month.items.first.date | date: "%Y 年 %-m 月" }}</span>
              <span data-lang="en">{{ month.items.first.date | date: "%B %Y" }}</span>
            </h3>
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
    <p class="eyebrow">{% include bilingual.html zh="主题" en="Topics" %}</p>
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
