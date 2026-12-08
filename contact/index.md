---
title: Contact
seo_title: 联系我们与实验室招生
description: 北京航空航天大学任磊教授 MetaIndux 团队联系方式、通讯地址、实验室平台及硕士、博士、直博生招生信息。
nav:
  order: 5
  tooltip: Email, address, and admissions
---

<div class="contact-page">
  <div class="contact-heading page-heading">
    <h1>联系我们 <span lang="en">Contact &amp; Admissions</span></h1>
    <p>欢迎就科研合作、学术交流与人才培养联系我们。</p>
    <p class="page-intro-en" lang="en">Contact us to discuss research collaboration, academic exchange, and talent development.</p>
  </div>

  <div class="contact-grid">
    <section class="contact-card">
      <h2>电子邮箱 <span lang="en">Email</span></h2>
      <p><a href="mailto:{{ site.links.email }}">{% include icon.html icon="fa-solid fa-envelope" %} {{ site.links.email }}</a></p>
    </section>

    <section class="contact-card">
      <h2>通讯地址 <span lang="en">Address</span></h2>
      <p>{% include icon.html icon="fa-solid fa-location-dot" %} {{ site.data.contact.address }}</p>
    </section>
  </div>

  <section class="contact-laboratories">
    <h2>实验室平台 <span lang="en">Laboratory Affiliations</span></h2>
    <ul>
      {% for laboratory in site.data.contact.laboratories %}
      <li>{{ laboratory }}</li>
      {% endfor %}
    </ul>
  </section>

  <section class="contact-admissions">
    <span>JOIN US</span>
    <h2>实验室招生 <small lang="en">Admissions</small></h2>
    <p class="contact-admissions-lead">每年招收硕士生、博士生、直博生</p>
    <p>{{ site.data.contact.admissions.summary }}</p>
    <p>招生咨询邮箱：<a href="mailto:{{ site.links.email }}">{{ site.links.email }}</a>（欢迎附个人简历、成绩单与研究兴趣说明）</p>
  </section>
</div>
