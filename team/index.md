---
title: Team
seo_title: 团队成员与个人主页
description: 北京航空航天大学 MetaIndux 团队成员，包括任磊、王海腾、祝云飞等研究人员与研究生的中英文姓名、学术主页和论文。
nav:
  order: 3
  tooltip: About our team
---

<div class="content-page team-page">
  <div class="page-heading">
    <h1>团队成员 <span lang="en">Team</span></h1>
    <p>团队围绕工业人工智能、工业大模型、工业智能体、具身智能开展研究。</p>
    <p class="page-intro-en" lang="en">Our team studies industrial AI, industrial foundation models, industrial agents, and embodied intelligence.</p>

    {% assign current_members = site.members | active_members %}
    {% assign staff_count = current_members | where: "group", "researcher" | size %}
    {% assign phd_count = current_members | where: "group", "phd" | size %}
    {% assign master_count = current_members | where: "group", "master" | size %}
    {% assign graduates = site.members | alumni_members | members_by_enrollment %}
    <div class="team-jump-links" aria-label="成员分组快捷跳转">
      {% if staff_count > 0 %}<a href="#team-researcher">教师与研究人员 <span>{{ staff_count }}</span></a>{% endif %}
      {% if phd_count > 0 %}<a href="#team-phd">博士研究生 <span>{{ phd_count }}</span></a>{% endif %}
      {% if master_count > 0 %}<a href="#team-master">硕士研究生 <span>{{ master_count }}</span></a>{% endif %}
      {% if graduates.size > 0 %}<a href="#team-alumni">毕业成员 <span>{{ graduates.size }}</span></a>{% endif %}
    </div>
  </div>

{% assign team_groups = "researcher,phd,master" | split: "," %}
{% assign team_titles_zh = "教师与研究人员,博士研究生,硕士研究生" | split: "," %}
{% assign team_titles_en = "Research Staff,Ph.D. Students,Master Students" | split: "," %}

{% for group in team_groups %}
{% assign members = current_members | where: "group", group %}
{% if group == 'researcher' %}
{% assign members = members | sort: "order" %}
{% else %}
{% assign members = members | members_by_enrollment %}
{% endif %}
{% if members.size > 0 %}
<div class="team-portrait-group" id="team-{{ group }}">
  <h2>{{ team_titles_zh[forloop.index0] }} <span lang="en">{{ team_titles_en[forloop.index0] }}</span></h2>
  <div class="team-portraits">
    {% for member in members %}
      {% include portrait.html lookup=member.slug %}
    {% endfor %}
  </div>
</div>
{% endif %}
{% endfor %}

{% if graduates.size > 0 %}
<div class="team-portrait-group team-alumni" id="team-alumni">
  <h2>毕业成员 <span lang="en">Alumni</span></h2>
  <div class="team-portraits">
    {% for member in graduates %}
      {% include portrait.html lookup=member.slug %}
    {% endfor %}
  </div>
</div>
{% endif %}
</div>
