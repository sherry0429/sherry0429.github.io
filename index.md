---
layout: home
description: "Backend engineer with years of experience in finance and security, working across cloud services, large-scale data, algorithms, and architecture design."
---

<section class="hero">
  <div class="hero-orbit" aria-hidden="true"></div>

  <p class="eyebrow">Backend engineering · Finance · Security</p>
  <h1 class="hero-title">Quiet systems.<br><em>Serious scale.</em></h1>

  <p class="hero-lede">
    I'm a backend engineer with years of experience in the financial and security industries.
    My work spans cloud services, large-scale data systems, algorithms, and architecture design —
    turning complex requirements into reliable, secure, and maintainable platforms.
  </p>

  <div class="hero-actions">
    <a class="button button-primary" href="{{ '/archive.html' | relative_url }}">Read the archive</a>
    <a class="button button-ghost" href="{{ '/resume.html' | relative_url }}">View résumé</a>
  </div>

  <ul class="hero-tags" aria-label="Areas of expertise">
    <li>Cloud</li>
    <li>Big data</li>
    <li>Algorithms</li>
    <li>Architecture</li>
    <li>Security</li>
  </ul>
</section>

<section class="home-section">
  <div class="section-head">
    <div>
      <p class="eyebrow">Writing</p>
      <h2>Field notes</h2>
    </div>
    <a class="text-link" href="{{ '/archive.html' | relative_url }}">Full archive <span aria-hidden="true">→</span></a>
  </div>

  <div class="post-grid">
    {% for post in site.posts limit: 6 %}
      <a class="post-card reveal" href="{{ post.url | relative_url }}">
        <span class="post-card-date">{{ post.date | date: "%Y.%m.%d" }}</span>
        <h3>{{ post.title | escape }}</h3>
        {% if post.description %}
          <p>{{ post.description | escape }}</p>
        {% endif %}
        <span class="post-card-tags">
          {% for tag in post.tags limit: 2 %}
            {{ tag }}{% unless forloop.last %} · {% endunless %}
          {% endfor %}
        </span>
      </a>
    {% endfor %}
  </div>
</section>

<section class="home-section about-strip reveal">
  <div class="about-strip-main">
    <p class="eyebrow">Approach</p>
    <h2>Architecture is a form of care.</h2>
    <p>
      I care about the unglamorous parts: clear boundaries, predictable failure modes,
      and systems that remain understandable years after launch.
    </p>
  </div>
  <div class="about-strip-aside">
    <p class="eyebrow">Focus</p>
    <ul class="focus-list">
      <li>Secure cloud platforms</li>
      <li>Data-intensive systems</li>
      <li>Resilient architecture</li>
      <li>Practical algorithms</li>
    </ul>
  </div>
</section>
