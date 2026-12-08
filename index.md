---
title: Home
seo_title: 北航任磊教授团队 · 工业大模型与工业智能体
description: 北航（北京航空航天大学）任磊教授 MetaIndux 团队主页，介绍工业大模型、工业智能体、工业人工智能与智能制造研究，以及团队成员、论文与招生信息。
---

<div class="home-shell">
  <div class="home-introduction">
    <div class="home-intro-text">
      <h1>北航任磊教授团队 <span lang="en">MetaIndux · Industrial Foundation Models &amp; Agents</span></h1>
      <p>北京航空航天大学 · 工业大模型、工业智能体、具身智能与智能制造</p>
    </div>
    <div class="home-quick-links" aria-label="核心栏目快捷入口">
      <a href="{{ '/research/' | relative_url }}">{% include icon.html icon="fa-solid fa-file-lines" %} 研究成果</a>
      <a href="{{ '/learning/' | relative_url }}">{% include icon.html icon="fa-solid fa-book-open" %} 学习手册</a>
      <a href="{{ '/projects/' | relative_url }}">{% include icon.html icon="fa-solid fa-diagram-project" %} 科研项目</a>
      <a href="{{ '/team/' | relative_url }}">{% include icon.html icon="fa-solid fa-users" %} 团队成员</a>
      <a class="home-quick-cta" href="{{ '/contact/' | relative_url }}">{% include icon.html icon="fa-solid fa-graduation-cap" %} 招生信息</a>
    </div>
  </div>
  <figure class="home-hero">
    <img
      src="{{ "/images/home-hero-cncc.jpg" | relative_url }}"
      alt="CNCC 2025 工业大模型产业应用研讨会现场 / CNCC 2025 Industrial Foundation Model Industry Application Symposium"
      width="1269"
      height="1018"
      fetchpriority="high"
    >
    <figcaption>
      <span>Industrial Foundation Model | MetaIndux</span>
      <small>构建面向新型工业化的工业大模型与多智能体协同新范式</small>
    </figcaption>
  </figure>

  <div class="home-layout">
    <div class="home-main">
      <article class="home-article home-article--featured">
      <p class="home-date"><span class="home-badge">置顶研究 · Featured Research</span> 2025-06-19</p>
      <h2>
        <a href="https://adg.csdn.net/69523ae75b9f5f31781b3e46.html">
          北航李伯虎院士任磊教授团队 | 工业大模型IFMsys架构，打造智能制造新范式
          <span class="home-title-en" lang="en">Academician Bohu Li and Professor Lei Ren's Team: IFMsys Architecture for a New Paradigm of Intelligent Manufacturing</span>
        </a>
      </h2>

      <p>
        工业大模型并非通用大语言模型在工业场景中的简单迁移。面向高可信输出、多模态协同、多场景泛化和复杂流程关联等关键挑战，任磊教授团队提出工业大模型系统架构 IFMsys，并构建原型系统 MetaIndux。
      </p>

      <p>
        IFMsys 由模型训练、模型适配和模型应用三个层次组成：通过多模态工业数据与机理知识训练基础模型，针对任务和行业进行适配，并以工业智能体协作方式支持产品研发、生产制造、试验测试、经营管理和运维服务。
      </p>

      <p>
        MetaIndux 展示了智能问答、研发设计、过程决策、终端控制、工业内容生成和科学发现等能力，为工业大模型服务智能制造提供了系统化路径。
      </p>

      <figure class="home-news-figure">
        <img
          src="{{ "/images/industrial-foundation-model-process.png" | relative_url }}"
          alt="工业大模型从数据制备、基座模型训练、任务与行业模型适配到工业场景交互应用的构建流程"
          width="865"
          height="436"
          decoding="async"
        >
      </figure>

      <p class="home-article-actions">
        <a href="{{ '/research/industrial-foundation-model/' | relative_url }}">
          中文研究导读 {% include icon.html icon="fa-solid fa-book-open" %}
        </a>
        <a href="https://adg.csdn.net/69523ae75b9f5f31781b3e46.html">
          阅读报道原文 {% include icon.html icon="fa-solid fa-arrow-up-right-from-square" %}
        </a>
      </p>
      </article>

      <div class="home-news-list">
        {% assign sorted_news = site.data.news | sort: "date" | reverse %}
        {% for news in sorted_news %}
          {% unless news.featured %}
          <article class="home-article home-article--news">
            <p class="home-date">
              {% if news.type %}<span class="home-badge">{{ news.type }}</span>{% endif %}
              {{ news.display_date | default: news.date }}
            </p>
            <h2>
              <a href="{{ news.link }}">
                {{ news.title }}
                <span class="home-title-en" lang="en">{{ news.title_en }}</span>
              </a>
            </h2>
            {% for paragraph in news.paragraphs %}
            <p>{{ paragraph }}</p>
            {% endfor %}
            <figure class="home-news-figure">
              <img src="{{ news.image | relative_url }}" alt="{{ news.image_alt }}" loading="lazy" decoding="async">
            </figure>
            <p class="home-article-actions">
              {% if news.detail_url %}
              <a href="{{ news.detail_url | relative_url }}">
                中文研究导读 {% include icon.html icon="fa-solid fa-book-open" %}
              </a>
              {% endif %}
              <a href="{{ news.link }}">
                阅读原文 {% include icon.html icon="fa-solid fa-arrow-up-right-from-square" %}
              </a>
            </p>
          </article>
          {% endunless %}
        {% endfor %}
      </div>
    </div>

    <aside class="home-sidebar" aria-label="Homepage sidebar">
      <section class="home-panel home-admissions">
        <span class="home-admissions-label">JOIN US</span>
        <h2>实验室招生 <span class="home-heading-en" lang="en">Admissions</span></h2>
        <p>
          <strong>每年招收硕士生、博士生、直博生</strong>
        </p>
        <p>
          招生单位：北航自动化学院、北航软件学院、中关村实验室
        </p>
        <a href="{{ "/contact/" | relative_url }}">查看招生与联系方式 &rarr;</a>
      </section>

      <section class="home-panel home-search-panel">
        <h2>站内检索 <span class="home-heading-en" lang="en">Quick Search</span></h2>
        <form class="home-search" onsubmit="onSiteSearchSubmit(event)" autocomplete="off">
          <input type="search" name="query" placeholder="搜索成员、论文或方向..." aria-label="搜索成员、论文或研究方向" oninput="onSiteSearchInput(this)">
          <button type="submit" aria-label="search site">
            {% include icon.html icon="fa-solid fa-magnifying-glass" %}
          </button>
        </form>
        <div class="site-search-results" hidden aria-live="polite"></div>
      </section>

      <section class="home-panel home-publications">
        <h2>最新论文 <span class="home-heading-en" lang="en">Latest Publications</span></h2>
        {% for publication in site.data.home_publications %}
        <article>
          <span>{{ publication.year }} · {{ publication.type }}</span>
          <h3>{% include publication-link.html publication=publication %}</h3>
          <p>{{ publication.venue }}</p>
        </article>
        {% endfor %}
        <a class="home-publications-all" href="{{ "/research/" | relative_url }}">查看全部论文 · View all &rarr;</a>
      </section>

      <section class="home-panel home-staff-panel">
        <h2>团队成员 <span class="home-heading-en" lang="en">Team</span></h2>
        <p>北京航空航天大学任磊教授 MetaIndux 团队，围绕工业人工智能、工业大模型与智能制造开展研究。</p>
        <ul class="home-staff-list">
          {% assign research_staff = site.members | active_members | where: "group", "researcher" | sort: "order" %}
          {% for member in research_staff %}
          <li>
            <a href="{{ member.url | relative_url }}">{{ member.name }}</a>
            <span>{{ member.description }}</span>
          </li>
          {% endfor %}
        </ul>
        <a href="{{ '/team/' | relative_url }}">查看全部成员与个人主页 &rarr;</a>
      </section>

      <section class="home-panel home-laboratories">
        <h2>实验室平台 <span class="home-heading-en" lang="en">Laboratory Affiliations</span></h2>
        <ul>
          {% for laboratory in site.data.contact.laboratories %}
          <li>{{ laboratory }}</li>
          {% endfor %}
        </ul>
      </section>

      <section class="home-panel">
        <h2>联系我们 <span class="home-heading-en" lang="en">Contact</span></h2>
        <p>
          <strong>通讯地址 · Address</strong><br>
          {{ site.data.contact.address }}
        </p>
        <p>
          <strong>团队邮箱 · Email</strong><br>
          <a href="mailto:{{ site.links.email }}">{{ site.links.email }}</a>
        </p>
      </section>
    </aside>
  </div>
</div>
