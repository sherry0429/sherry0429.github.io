---
layout: home
description: "Backend engineer with years of experience in finance and security, working across cloud services, large-scale data, algorithms, and architecture design."
---

<section class="hero">
  <div class="hero-orbit" aria-hidden="true"></div>

  <p class="eyebrow">
    <span data-lang="zh">后端工程 · 金融 · 安全</span>
    <span data-lang="en">Backend engineering · Finance · Security</span>
  </p>

  <h1 class="hero-title hero-slogan">
    <span data-lang="zh">人生如逆旅，我亦是行人。</span>
    <span data-lang="en">Vita est sicut iter adversum, et ego sum tantummodo viator vulgaris in hoc itinere.</span>
  </h1>

  <p class="hero-lede">
    <span data-lang="zh">
      我是一名在金融与安全行业工作多年的后端工程师，工作覆盖云服务、大规模数据系统、算法与架构设计，
      把复杂需求变成可靠、安全、可维护的平台。
    </span>
    <span data-lang="en">
      I'm a backend engineer with years of experience in the financial and security industries.
      My work spans cloud services, large-scale data systems, algorithms, and architecture design,
      turning complex requirements into reliable, secure, and maintainable platforms.
    </span>
  </p>

  <div class="hero-actions">
    <a class="button button-primary" href="{{ '/archive.html' | relative_url }}">{% include bilingual.html zh="阅读归档" en="Read the archive" %}</a>
    <a class="button button-ghost" href="{{ '/resume.html' | relative_url }}">{% include bilingual.html zh="查看简历" en="View résumé" %}</a>
  </div>

  <ul class="hero-tags" aria-label="Areas of expertise">
    <li>{% include bilingual.html zh="云服务" en="Cloud" %}</li>
    <li>{% include bilingual.html zh="大数据" en="Big data" %}</li>
    <li>{% include bilingual.html zh="算法" en="Algorithms" %}</li>
    <li>{% include bilingual.html zh="架构" en="Architecture" %}</li>
    <li>{% include bilingual.html zh="安全" en="Security" %}</li>
  </ul>
</section>

<section class="home-section">
  <div class="section-head">
    <div>
      <p class="eyebrow">{% include bilingual.html zh="写作" en="Writing" %}</p>
      <h2>{% include bilingual.html zh="技术笔记" en="Field notes" %}</h2>
    </div>
    <a class="text-link" href="{{ '/archive.html' | relative_url }}">{% include bilingual.html zh="全部归档" en="Full archive" %} <span aria-hidden="true">→</span></a>
  </div>

  <div class="note-list">
    {% for post in site.posts limit: 8 %}
      <a class="note-row reveal" href="{{ post.url | relative_url }}">
        <div class="note-row-top">
          <span class="note-row-date">{{ post.date | date: "%Y.%m.%d" }}</span>
          <span class="note-row-tags">
            {% for tag in post.tags limit: 3 %}
              {{ tag }}{% unless forloop.last %} · {% endunless %}
            {% endfor %}
          </span>
        </div>
        <h3 class="note-row-title">{{ post.title | escape }}</h3>
        {% if post.description %}
          <p class="note-row-summary">{{ post.description | escape }}</p>
        {% endif %}
      </a>
    {% endfor %}
  </div>
</section>
