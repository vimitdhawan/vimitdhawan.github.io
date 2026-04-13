---
icon: fas fa-envelope
order: 3
title: Contact
---

## Send Me a Message

<div style="padding: 2.5rem; background: var(--card-bg); border-radius: 10px; border: 2px solid var(--card-border-color); margin: 3rem 0;">
  <p style="margin: 0 0 2rem 0; font-size: 1.1rem; color: var(--text-muted-color);">
    Have a question, collaboration idea, or just want to chat? Fill out the form below and I'll get back to you within 24-48 hours!
  </p>

  <form id="contact-form" action="https://formspree.io/f/mnjlajnq" method="POST">
    <!-- Name Field -->
    <div style="margin-bottom: 1.5rem;">
      <label for="name" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--heading-color);">
        <i class="fas fa-user"></i> Name <span style="color: #dc3545;">*</span>
      </label>
      <input 
        type="text" 
        id="name" 
        name="name" 
        required
        placeholder="Your full name"
        style="width: 100%; padding: 0.875rem; border-radius: 8px; border: 2px solid var(--card-border-color); background: var(--body-bg); color: var(--text-color); font-size: 1rem; transition: border-color 0.3s; box-sizing: border-box;"
      >
    </div>

    <!-- Email Field -->
    <div style="margin-bottom: 1.5rem;">
      <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--heading-color);">
        <i class="fas fa-envelope"></i> Email <span style="color: #dc3545;">*</span>
      </label>
      <input 
        type="email" 
        id="email" 
        name="email" 
        required
        placeholder="your.email@example.com"
        style="width: 100%; padding: 0.875rem; border-radius: 8px; border: 2px solid var(--card-border-color); background: var(--body-bg); color: var(--text-color); font-size: 1rem; transition: border-color 0.3s; box-sizing: border-box;"
      >
    </div>

    <!-- Subject Field -->
    <div style="margin-bottom: 1.5rem;">
      <label for="subject" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--heading-color);">
        <i class="fas fa-tag"></i> Subject <span style="color: #dc3545;">*</span>
      </label>
      <input 
        type="text" 
        id="subject" 
        name="_subject" 
        required
        placeholder="What's this about?"
        style="width: 100%; padding: 0.875rem; border-radius: 8px; border: 2px solid var(--card-border-color); background: var(--body-bg); color: var(--text-color); font-size: 1rem; transition: border-color 0.3s; box-sizing: border-box;"
      >
    </div>

    <!-- Message Field -->
    <div style="margin-bottom: 1.5rem;">
      <label for="message" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--heading-color);">
        <i class="fas fa-comment"></i> Message <span style="color: #dc3545;">*</span>
      </label>
      <textarea 
        id="message" 
        name="message" 
        rows="6" 
        required
        placeholder="Tell me more about your inquiry..."
        style="width: 100%; padding: 0.875rem; border-radius: 8px; border: 2px solid var(--card-border-color); background: var(--body-bg); color: var(--text-color); font-size: 1rem; resize: vertical; transition: border-color 0.3s; min-height: 150px; box-sizing: border-box;"
      ></textarea>
    </div>

    <!-- Honeypot for spam protection (hidden field) -->
    <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">

    <!-- Submit Button -->
    <button 
      type="submit" 
      id="submit-btn"
      style="padding: 1rem 2.5rem; background: var(--link-color); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 1.05rem; transition: all 0.3s; box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3);"
    >
      <i class="fas fa-paper-plane"></i> Send Message
    </button>
  </form>

  <!-- Success Message (hidden by default) -->
  <div id="success-message" style="display: none; padding: 1.25rem; background: #28a745; color: white; border-radius: 8px; margin-top: 1.5rem;">
    <i class="fas fa-check-circle"></i> <strong>Thank you!</strong> Your message has been sent successfully. I'll get back to you within 24-48 hours.
  </div>

  <!-- Error Message (hidden by default) -->
  <div id="error-message" style="display: none; padding: 1.25rem; background: #dc3545; color: white; border-radius: 8px; margin-top: 1.5rem;">
    <i class="fas fa-exclamation-circle"></i> <strong>Oops!</strong> Something went wrong. Please try again or email me directly at <a href="mailto:vimit0601@live.com" style="color: white; text-decoration: underline;">vimit0601@live.com</a>.
  </div>
</div>

{% raw %}
<script src="/assets/js/contact-form.js"></script>
{% endraw %}

---

## Let's Connect!

I'm always excited to connect with fellow developers, tech enthusiasts, adventure seekers, and anyone interested in collaboration or just having a great conversation about tech, AI, travel, or life!

---

## Get in Touch

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin: 2rem 0;">
  <div style="padding: 2rem; background: var(--card-bg); border-radius: 10px; text-align: center; border: 2px solid var(--card-border-color);">
    <i class="fas fa-envelope" style="font-size: 3rem; color: var(--link-color); margin-bottom: 1rem;"></i>
    <h3 style="margin: 0.5rem 0;">Email</h3>
    <p style="color: var(--text-muted-color); margin: 0.5rem 0;">Best for professional inquiries</p>
    <a href="mailto:vimit0601@live.com" style="color: var(--link-color); font-weight: 600; word-break: break-all;">
      vimit0601@live.com
    </a>
  </div>

  <div style="padding: 2rem; background: var(--card-bg); border-radius: 10px; text-align: center; border: 2px solid var(--card-border-color);">
    <i class="fas fa-map-marker-alt" style="font-size: 3rem; color: #28a745; margin-bottom: 1rem;"></i>
    <h3 style="margin: 0.5rem 0;">Location</h3>
    <p style="color: var(--text-muted-color); margin: 0.5rem 0;">Currently based in</p>
    <p style="font-weight: 600;">Bangkok, Thailand</p>
  </div>

  <div style="padding: 2rem; background: var(--card-bg); border-radius: 10px; text-align: center; border: 2px solid var(--card-border-color);">
    <i class="fas fa-clock" style="font-size: 3rem; color: #17a2b8; margin-bottom: 1rem;"></i>
    <h3 style="margin: 0.5rem 0;">Timezone</h3>
    <p style="color: var(--text-muted-color); margin: 0.5rem 0;">Working hours</p>
    <p style="font-weight: 600;">GMT+7 (ICT)</p>
  </div>
</div>

---

## Social Media

Connect with me on your favorite platform:

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
  <a href="https://www.linkedin.com/in/vimit-dhawan-3373179a/" target="_blank" style="padding: 1.5rem; background: #0077b5; color: white; border-radius: 10px; text-decoration: none; text-align: center; transition: transform 0.2s;">
    <i class="fab fa-linkedin" style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;"></i>
    <strong>LinkedIn</strong>
    <p style="font-size: 0.9rem; margin: 0.5rem 0 0 0; opacity: 0.9;">Professional Network</p>
  </a>

  <a href="https://github.com/vimitdhawan" target="_blank" style="padding: 1.5rem; background: #333; color: white; border-radius: 10px; text-decoration: none; text-align: center; transition: transform 0.2s;">
    <i class="fab fa-github" style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;"></i>
    <strong>GitHub</strong>
    <p style="font-size: 0.9rem; margin: 0.5rem 0 0 0; opacity: 0.9;">Code & Projects</p>
  </a>

  <a href="https://twitter.com/Vimit_Dhawan" target="_blank" style="padding: 1.5rem; background: #000; color: white; border-radius: 10px; text-decoration: none; text-align: center; transition: transform 0.2s;">
    <i class="fab fa-x-twitter" style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;"></i>
    <strong>X (Twitter)</strong>
    <p style="font-size: 0.9rem; margin: 0.5rem 0 0 0; opacity: 0.9;">Tech Updates</p>
  </a>

  <a href="https://www.youtube.com/@LifeUnfiltered0601" target="_blank" style="padding: 1.5rem; background: #ff0000; color: white; border-radius: 10px; text-decoration: none; text-align: center; transition: transform 0.2s;">
    <i class="fab fa-youtube" style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;"></i>
    <strong>YouTube</strong>
    <p style="font-size: 0.9rem; margin: 0.5rem 0 0 0; opacity: 0.9;">Videos & Vlogs</p>
  </a>

  <a href="https://www.instagram.com/dhawanvimit/" target="_blank" style="padding: 1.5rem; background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color: white; border-radius: 10px; text-decoration: none; text-align: center; transition: transform 0.2s;">
    <i class="fab fa-instagram" style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;"></i>
    <strong>Instagram</strong>
    <p style="font-size: 0.9rem; margin: 0.5rem 0 0 0; opacity: 0.9;">Adventures & Travel</p>
  </a>

  <a href="https://www.facebook.com/vimitd/" target="_blank" style="padding: 1.5rem; background: #1877f2; color: white; border-radius: 10px; text-decoration: none; text-align: center; transition: transform 0.2s;">
    <i class="fab fa-facebook" style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;"></i>
    <strong>Facebook</strong>
    <p style="font-size: 0.9rem; margin: 0.5rem 0 0 0; opacity: 0.9;">Personal Updates</p>
  </a>
</div>

---

## I'm Open To

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid var(--link-color);">
    <h4 style="margin: 0 0 1rem 0;">
      <i class="fas fa-handshake" style="color: var(--link-color);"></i> Collaborations
    </h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">
      Open-source projects, technical initiatives, or interesting backend challenges
    </p>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid #28a745;">
    <h4 style="margin: 0 0 1rem 0;">
      <i class="fas fa-microphone" style="color: #28a745;"></i> Speaking Engagements
    </h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">
      Tech conferences, meetups, podcasts about backend development, microservices, or AI
    </p>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid #17a2b8;">
    <h4 style="margin: 0 0 1rem 0;">
      <i class="fas fa-comments" style="color: #17a2b8;"></i> Consulting
    </h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">
      System architecture, cloud migration, microservices design, and technical guidance
    </p>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid #ffc107;">
    <h4 style="margin: 0 0 1rem 0;">
      <i class="fas fa-coffee" style="color: #ffc107;"></i> Coffee Chats
    </h4>
    <p style="font-size: 0.9rem; color: var(--text-muted-color);">
      Casual conversations about tech, travel, adventures, or life in Bangkok!
    </p>
  </div>
</div>

---

## Response Time

<div style="padding: 2rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color);">
  <p style="margin: 0; font-size: 1.1rem;">
    <i class="fas fa-bolt" style="color: #ffc107;"></i> 
    I typically respond to emails and messages within <strong>24-48 hours</strong> during weekdays.
  </p>
  <p style="margin: 1rem 0 0 0; color: var(--text-muted-color);">
    For urgent matters, please mention "URGENT" in the subject line. 
    For casual conversations or collaborations, feel free to connect on any social platform!
  </p>
</div>

---

## Frequently Asked Questions

<details style="margin-bottom: 1rem; padding: 1rem; background: var(--card-bg); border-radius: 8px;">
  <summary style="cursor: pointer; font-weight: 600; font-size: 1.1rem; padding: 0.5rem;">
    <i class="fas fa-question-circle" style="color: var(--link-color);"></i> Are you available for freelance work?
  </summary>
  <p style="margin: 1rem 0 0 0; padding-left: 2rem; color: var(--text-muted-color);">
    Currently focused on my full-time role, but I'm open to interesting consulting opportunities 
    on a case-by-case basis, especially for backend architecture and cloud projects.
  </p>
</details>

<details style="margin-bottom: 1rem; padding: 1rem; background: var(--card-bg); border-radius: 8px;">
  <summary style="cursor: pointer; font-weight: 600; font-size: 1.1rem; padding: 0.5rem;">
    <i class="fas fa-question-circle" style="color: var(--link-color);"></i> Can you help with my technical problem?
  </summary>
  <p style="margin: 1rem 0 0 0; padding-left: 2rem; color: var(--text-muted-color);">
    I'm always happy to help where I can! For quick questions, reach out via LinkedIn or email. 
    For detailed technical discussions, consider scheduling a call.
  </p>
</details>

<details style="margin-bottom: 1rem; padding: 1rem; background: var(--card-bg); border-radius: 8px;">
  <summary style="cursor: pointer; font-weight: 600; font-size: 1.1rem; padding: 0.5rem;">
    <i class="fas fa-question-circle" style="color: var(--link-color);"></i> Do you mentor aspiring developers?
  </summary>
  <p style="margin: 1rem 0 0 0; padding-left: 2rem; color: var(--text-muted-color);">
    Yes! I enjoy sharing knowledge and helping others grow. If you're looking for guidance 
    in backend development, system design, or career advice, feel free to reach out.
  </p>
</details>

<details style="margin-bottom: 1rem; padding: 1rem; background: var(--card-bg); border-radius: 8px;">
  <summary style="cursor: pointer; font-weight: 600; font-size: 1.1rem; padding: 0.5rem;">
    <i class="fas fa-question-circle" style="color: var(--link-color);"></i> Want to join an adventure?
  </summary>
  <p style="margin: 1rem 0 0 0; padding-left: 2rem; color: var(--text-muted-color);">
    Absolutely! If you're in Bangkok or planning to visit, and you're up for some adventure sports 
    or outdoor activities, hit me up. Always looking for adventure buddies!
  </p>
</details>


