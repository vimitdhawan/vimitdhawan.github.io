---
icon: fas fa-briefcase
order: 1
title: Career
---

<div style="position: sticky; top: 80px; float: right; margin-left: 2rem; margin-bottom: 1rem; z-index: 100;">
  <a href="/assets/files/Vimit_Dhawan_Resume.pdf" download style="display: inline-block; padding: 0.75rem 1.5rem; background: #dc3545; color: white; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 0.95rem; box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3); transition: all 0.3s; white-space: nowrap;">
    <i class="fas fa-download"></i> Download Resume
  </a>
</div>

<div style="clear: both; margin-bottom: 1rem;"></div>

## Professional Journey

With over **10 years** in software development, I've built distributed backend systems, optimized cloud infrastructure, and led cross-functional teams across leading tech companies.

---

## Work Experience

{% for job in site.data.experience %}
<div class="experience-item" style="margin-bottom: 3rem; padding: 1.5rem; border-left: 3px solid var(--link-color); padding-left: 2rem;">
  <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; margin-bottom: 1rem;">
    <div>
      <h3 style="margin: 0; color: var(--heading-color);">{{ job.role }}</h3>
      <h4 style="margin: 0.5rem 0; color: var(--link-color); font-weight: 600;">{{ job.company }}</h4>
      <p style="margin: 0.25rem 0; color: var(--text-muted-color); font-size: 0.9rem;">
        <i class="fas fa-map-marker-alt"></i> {{ job.location }}
      </p>
    </div>
    <div style="text-align: right;">
      <span style="background: var(--link-color); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; font-weight: 600; white-space: nowrap; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        {{ job.start_date }} - {{ job.end_date }}
      </span>
    </div>
  </div>

  <div style="margin: 1rem 0;">
    {{ job.description | markdownify }}
  </div>

  {% if job.achievements %}
  <div style="margin: 1rem 0;">
    <strong>Key Achievements:</strong>
    <ul style="margin-top: 0.5rem;">
      {% for achievement in job.achievements %}
      <li>{{ achievement }}</li>
      {% endfor %}
    </ul>
  </div>
  {% endif %}

  <div style="margin-top: 1rem;">
    <strong>Technologies:</strong>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem;">
      {% for tech in job.technologies %}
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem;">
        {{ tech }}
      </span>
      {% endfor %}
    </div>
  </div>
</div>
{% endfor %}

---

## Technical Skills

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin: 2rem 0;">
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-top: 3px solid #007396;">
    <h3 style="margin: 0 0 1rem 0;">
      <i class="fas fa-code" style="color: #007396;"></i> Programming Languages
    </h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Go</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Java</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Scala</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Rust</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">SQL</span>
    </div>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-top: 3px solid #ff9900;">
    <h3 style="margin: 0 0 1rem 0;">
      <i class="fab fa-aws" style="color: #ff9900;"></i> Cloud & DevOps
    </h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">AWS (ECS, Lambda, S3)</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Docker</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Kubernetes</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">GitHub Actions</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">DroneCI</span>
    </div>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-top: 3px solid #231f20;">
    <h3 style="margin: 0 0 1rem 0;">
      <i class="fas fa-stream" style="color: #231f20;"></i> Messaging & Streaming
    </h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Kafka</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">RabbitMQ</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">SQS</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">SNS</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Kinesis</span>
    </div>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-top: 3px solid #4479a1;">
    <h3 style="margin: 0 0 1rem 0;">
      <i class="fas fa-database" style="color: #4479a1;"></i> Databases
    </h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">DynamoDB</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Cassandra</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Redis</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">PostgreSQL</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">MySQL</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">MSSQL</span>
    </div>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-top: 3px solid #6f42c1;">
    <h3 style="margin: 0 0 1rem 0;">
      <i class="fas fa-project-diagram" style="color: #6f42c1;"></i> Architecture & Monitoring
    </h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Microservices</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">REST APIs</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">gRPC</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">GraphQL</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Datadog</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Grafana</span>
    </div>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-top: 3px solid #28a745;">
    <h3 style="margin: 0 0 1rem 0;">
      <i class="fas fa-cogs" style="color: #28a745;"></i> Specializations
    </h3>
    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Distributed Systems</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Cost Optimization</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">Incident Management</span>
      <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.4rem 0.9rem; border-radius: 15px; font-size: 0.9rem;">System Reliability</span>
    </div>
  </div>
</div>

---

## Education

<div class="experience-item" style="padding: 1.5rem; border-left: 3px solid var(--link-color); padding-left: 2rem;">
  <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap;">
    <div>
      <h3 style="margin: 0; color: var(--heading-color);">Bachelor of Science in Computer Science</h3>
      <h4 style="margin: 0.5rem 0; color: var(--link-color); font-weight: 600;">Chandigarh University</h4>
      <p style="margin: 0.5rem 0; color: var(--text-muted-color);">
        <i class="fas fa-graduation-cap"></i> Teaching Assistant
      </p>
    </div>
    <div style="text-align: right;">
      <span style="background: #4a90e2; color: white; font-weight: 600; padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.85rem; white-space: nowrap;">
        2011 - 2015
      </span>
    </div>
  </div>
  <p style="margin-top: 1rem;">
    <strong>Relevant Courses:</strong> Software Engineering, Distributed Systems, Software Quality Assurance
  </p>
  <p style="margin-top: 0.5rem;">
    <strong>Teaching Assistant For:</strong> Data Structures and Algorithms, Foundations of Programming, Operating Systems
  </p>
</div>

---

<div style="text-align: center; padding: 2rem; background: var(--card-bg); border-radius: 10px; margin-top: 2rem;">
  <h3>Want to work together?</h3>
  <p>I'm always interested in hearing about new opportunities and collaborations.</p>
  <a href="https://www.linkedin.com/in/vimit-dhawan-3373179a/" target="_blank" class="btn" style="display: inline-block; padding: 0.75rem 1.5rem; background: #0077b5; color: white; border-radius: 5px; text-decoration: none; margin-top: 1rem; font-weight: 600;">
    <i class="fab fa-linkedin"></i> Connect on LinkedIn
  </a>
</div>
