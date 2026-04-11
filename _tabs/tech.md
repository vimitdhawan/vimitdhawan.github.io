---
icon: fas fa-code
order: 3
title: Tech
---

## Technical Articles & Projects

Sharing knowledge and building solutions that make an impact.

---

## 📝 Technical Writing

I write about distributed systems, cloud architecture, and backend development on LinkedIn.

{% for article in site.data.articles %}
<div class="article-card" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color); transition: transform 0.2s, box-shadow 0.2s;">
  <div style="margin-bottom: 1rem;">
    <h3 style="margin: 0 0 0.5rem 0;">
      <a href="{{ article.url }}" target="_blank" style="color: var(--heading-color); text-decoration: none;">
        {{ article.title }}
      </a>
    </h3>
    <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; color: var(--text-muted-color); font-size: 0.9rem;">
      <span>
        <i class="fab fa-linkedin" style="color: #0077b5;"></i> {{ article.platform }}
      </span>
      <span>
        <i class="far fa-calendar"></i> {{ article.date | date: "%B %d, %Y" }}
      </span>
    </div>
  </div>

  <div style="margin: 1rem 0; color: var(--text-color);">
    {{ article.excerpt | markdownify }}
  </div>

  <div style="margin-top: 1rem;">
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      {% for tag in article.tags %}
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem;">
        #{{ tag }}
      </span>
      {% endfor %}
    </div>
  </div>

  <div style="margin-top: 1.5rem;">
    <a href="{{ article.url }}" target="_blank" style="display: inline-block; padding: 0.5rem 1.5rem; background: #0077b5; color: white; border-radius: 5px; text-decoration: none; font-size: 0.9rem;">
      <i class="fab fa-linkedin"></i> Read on LinkedIn →
    </a>
  </div>
</div>
{% endfor %}

---

## 🚀 Projects

### Professional Work

{% assign professional_projects = site.data.projects | where: "category", "professional" %}
{% for project in professional_projects %}
<div class="project-card" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color);">
  <div style="display: flex; justify-content: between; align-items: start; margin-bottom: 1rem;">
    <h3 style="margin: 0; color: var(--heading-color);">{{ project.title }}</h3>
    {% if project.status == "completed" %}
    <span style="background: #28a745; color: white; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.8rem; margin-left: 1rem;">Completed</span>
    {% endif %}
  </div>
  
  {% if project.company %}
  <p style="color: var(--link-color); font-weight: 600; margin-bottom: 0.5rem;">
    <i class="fas fa-building"></i> {{ project.company }}
  </p>
  {% endif %}

  <div style="margin: 1rem 0;">
    {{ project.description | markdownify }}
  </div>

  <div style="margin-top: 1.5rem;">
    <strong>Tech Stack:</strong>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
      {% for tech in project.tech_stack %}
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.85rem;">
        <i class="fas fa-code"></i> {{ tech }}
      </span>
      {% endfor %}
    </div>
  </div>
</div>
{% endfor %}

---

## 💡 Topics I Write About

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; text-align: center;">
    <i class="fab fa-docker" style="font-size: 2.5rem; color: #2496ed; margin-bottom: 0.5rem;"></i>
    <h4 style="margin: 0.5rem 0;">Docker & Containers</h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">Containerization best practices</p>
  </div>
  
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; text-align: center;">
    <i class="fab fa-aws" style="font-size: 2.5rem; color: #ff9900; margin-bottom: 0.5rem;"></i>
    <h4 style="margin: 0.5rem 0;">AWS & Cloud</h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">Cloud architecture & cost optimization</p>
  </div>
  
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; text-align: center;">
    <i class="fas fa-project-diagram" style="font-size: 2.5rem; color: #6f42c1; margin-bottom: 0.5rem;"></i>
    <h4 style="margin: 0.5rem 0;">Distributed Systems</h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">Architecture & design patterns</p>
  </div>
  
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; text-align: center;">
    <i class="fas fa-server" style="font-size: 2.5rem; color: #28a745; margin-bottom: 0.5rem;"></i>
    <h4 style="margin: 0.5rem 0;">Backend Development</h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">Go, Scala, microservices</p>
  </div>
</div>

---

<div style="text-align: center; padding: 2rem; background: var(--card-bg); border-radius: 10px; margin-top: 2rem;">
  <h3>Stay Updated!</h3>
  <p>Follow me on LinkedIn for more technical articles and insights.</p>
  <a href="https://www.linkedin.com/in/vimit-dhawan-3373179a/" target="_blank" class="btn" style="display: inline-block; padding: 0.75rem 1.5rem; background: #0077b5; color: white; border-radius: 5px; text-decoration: none; margin-top: 1rem;">
    <i class="fab fa-linkedin"></i> Follow on LinkedIn
  </a>
</div>
