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

  <h1 class="hero-title">
    <span data-lang="zh">安静的系统。<br><em>认真的规模。</em></span>
    <span data-lang="en">Quiet systems.<br><em>Serious scale.</em></span>
  </h1>

  <p class="hero-lede">
    <span data-lang="zh">
      我是一名在金融与安全行业工作多年的后端工程师，工作覆盖云服务、大规模数据系统、算法与架构设计——
      把复杂需求变成可靠、安全、可维护的平台。
    </span>
    <span data-lang="en">
      I'm a backend engineer with years of experience in the financial and security industries.
      My work spans cloud services, large-scale data systems, algorithms, and architecture design —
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
    <div data-lang="zh">
      <p class="eyebrow">方法</p>
      <h2>架构是一种关怀。</h2>
      <p>
        我在意那些不性感的部分：清晰的边界、可预测的失败模式，以及上线多年后仍然能被理解的系统。
      </p>
    </div>
    <div data-lang="en">
      <p class="eyebrow">Approach</p>
      <h2>Architecture is a form of care.</h2>
      <p>
        I care about the unglamorous parts: clear boundaries, predictable failure modes,
        and systems that remain understandable years after launch.
      </p>
    </div>
  </div>
  <div class="about-strip-aside">
    <div data-lang="zh">
      <p class="eyebrow">关注</p>
      <ul class="focus-list">
        <li>安全的云平台</li>
        <li>数据密集型系统</li>
        <li>有韧性的架构</li>
        <li>务实的算法</li>
      </ul>
    </div>
    <div data-lang="en">
      <p class="eyebrow">Focus</p>
      <ul class="focus-list">
        <li>Secure cloud platforms</li>
        <li>Data-intensive systems</li>
        <li>Resilient architecture</li>
        <li>Practical algorithms</li>
      </ul>
    </div>
  </div>
</section>
