---
layout: page
title: "逆旅"
title_zh: "逆旅"
title_en: "逆旅"
eyebrow_zh: "小说"
eyebrow_en: "Fiction"
description: "A serialized novel in progress."
description_zh: "一部连载中的小说。"
description_en: "A serialized novel in progress."
---

<p class="novel-intro" data-lang="zh">
  一个关于漫长归途的故事。新章节会在这里陆续出现。
</p>
<p class="novel-intro" data-lang="en">
  A story about the long way home. New chapters appear here as they are written.
</p>

<p class="novel-meta">
  <span data-lang="zh">{{ site.novels.size }} 章 · 连载中</span>
  <span data-lang="en">{{ site.novels.size }} chapters · ongoing</span>
</p>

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
