---
icon: fas fa-plane
order: 4
title: Travel
---

## Adventures Around the World

Life is meant to be explored. Here are some of my adventures across Southeast Asia and beyond.

---

## 🪂 Extreme Adventures

<div class="adventure-card" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color);">
  <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; margin-bottom: 1rem;">
    <div>
      <h3 style="margin: 0; color: var(--heading-color);">
        <i class="fas fa-parachute-box" style="color: #dc3545;"></i>
        Skydiving
      </h3>
      <p style="margin: 0.5rem 0 0 0; color: var(--text-muted-color); font-size: 0.9rem;">
        <i class="fas fa-map-marker-alt"></i> Thailand · 2024
      </p>
    </div>
    <span style="background: #dc3545; color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.85rem; text-transform: uppercase;">
      EXTREME
    </span>
  </div>

  <div style="margin: 1rem 0; color: var(--text-color);">
    <p>The ultimate adrenaline rush! Jumping from 15,000 feet and experiencing pure freedom in freefall. One of the most exhilarating experiences of my life.</p>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; margin: 1rem 0; border: 2px dashed var(--card-border-color);">
    <p style="text-align: center; color: var(--text-muted-color); margin: 0; font-style: italic;">
      📸 Photo & video coming soon!
    </p>
  </div>
</div>

<div class="adventure-card" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color);">
  <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; margin-bottom: 1rem;">
    <div>
      <h3 style="margin: 0; color: var(--heading-color);">
        <i class="fas fa-fire" style="color: #dc3545;"></i>
        Bungee Jumping
      </h3>
      <p style="margin: 0.5rem 0 0 0; color: var(--text-muted-color); font-size: 0.9rem;">
        <i class="fas fa-map-marker-alt"></i> Thailand · 2023
      </p>
    </div>
    <span style="background: #dc3545; color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.85rem; text-transform: uppercase;">
      EXTREME
    </span>
  </div>

  <div style="margin: 1rem 0; color: var(--text-color);">
    <p>Took the leap of faith! An unforgettable rush of adrenaline and the incredible feeling of conquering fear.</p>
  </div>

  {% if site.data.adventures %}
  {% assign bungee = site.data.adventures | where: "title", "Bungee Jumping in Thailand" | first %}
  {% if bungee and bungee.image_url %}
  <div style="margin-top: 1rem;">
    <a href="{{ bungee.image_url }}" target="_blank" style="display: inline-block; padding: 0.5rem 1.5rem; background: var(--link-color); color: white; border-radius: 5px; text-decoration: none; font-size: 0.9rem;">
      <i class="fas fa-images"></i> View Photos
    </a>
  </div>
  {% endif %}
  {% endif %}
</div>

<div class="adventure-card" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color);">
  <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; margin-bottom: 1rem;">
    <div>
      <h3 style="margin: 0; color: var(--heading-color);">
        <i class="fas fa-water" style="color: #17a2b8;"></i>
        Parasailing
      </h3>
      <p style="margin: 0.5rem 0 0 0; color: var(--text-muted-color); font-size: 0.9rem;">
        <i class="fas fa-map-marker-alt"></i> Thailand · 2023
      </p>
    </div>
    <span style="background: #17a2b8; color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.85rem; text-transform: uppercase;">
      WATER
    </span>
  </div>

  <div style="margin: 1rem 0; color: var(--text-color);">
    <p>Soaring high above crystal-clear waters! The views were absolutely breathtaking and the experience unforgettable.</p>
  </div>

  {% if site.data.adventures %}
  {% assign parasail = site.data.adventures | where: "title", "Parasailing Adventure" | first %}
  {% if parasail and parasail.image_url %}
  <div style="margin-top: 1rem;">
    <a href="{{ parasail.image_url }}" target="_blank" style="display: inline-block; padding: 0.5rem 1.5rem; background: var(--link-color); color: white; border-radius: 5px; text-decoration: none; font-size: 0.9rem;">
      <i class="fas fa-images"></i> View Photos
    </a>
  </div>
  {% endif %}
  {% endif %}
</div>

<div class="adventure-card" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color);">
  <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; margin-bottom: 1rem;">
    <div>
      <h3 style="margin: 0; color: var(--heading-color);">
        <i class="fas fa-water" style="color: #17a2b8;"></i>
        Kayaking & Rafting
      </h3>
      <p style="margin: 0.5rem 0 0 0; color: var(--text-muted-color); font-size: 0.9rem;">
        <i class="fas fa-map-marker-alt"></i> Southeast Asia · 2024
      </p>
    </div>
    <span style="background: #17a2b8; color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.85rem; text-transform: uppercase;">
      WATER
    </span>
  </div>

  <div style="margin: 1rem 0; color: var(--text-color);">
    <p>Navigating rapids and wild rivers, peaceful paddles through mangroves. The perfect blend of teamwork, thrill, and nature.</p>
  </div>
</div>

---

## 📹 Travel Videos

<div style="text-align: center; margin: 2rem 0; padding: 2rem; background: var(--card-bg); border-radius: 10px;">
  <i class="fab fa-youtube" style="font-size: 4rem; color: #ff0000; margin-bottom: 1rem;"></i>
  <h3>Coming Soon on YouTube</h3>
  <p style="color: var(--text-muted-color); margin-bottom: 1.5rem;">
    Travel vlogs, adventure compilations, and destination guides from Southeast Asia
  </p>
  <a href="https://www.youtube.com/@LifeUnfiltered0601" target="_blank" class="btn" style="display: inline-block; padding: 0.75rem 1.5rem; background: #ff0000; color: white; border-radius: 5px; text-decoration: none;">
    <i class="fab fa-youtube"></i> Subscribe to Channel
  </a>
</div>

---

## 🌍 Travel Stats

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem; margin: 2rem 0; text-align: center;">
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px;">
    <div style="font-size: 2.5rem; font-weight: bold; color: var(--link-color);">7+</div>
    <div style="color: var(--text-muted-color); margin-top: 0.5rem;">Countries Explored</div>
  </div>
  
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px;">
    <div style="font-size: 2.5rem; font-weight: bold; color: #28a745;">10+</div>
    <div style="color: var(--text-muted-color); margin-top: 0.5rem;">Adventures Completed</div>
  </div>
  
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px;">
    <div style="font-size: 2.5rem; font-weight: bold; color: #dc3545;">4</div>
    <div style="color: var(--text-muted-color); margin-top: 0.5rem;">Extreme Sports</div>
  </div>
  
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px;">
    <div style="font-size: 2.5rem; font-weight: bold; color: #17a2b8;">∞</div>
    <div style="color: var(--text-muted-color); margin-top: 0.5rem;">More to Come!</div>
  </div>
</div>

---

## 🎯 Adventure Bucket List

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid #28a745;">
    <h4 style="margin: 0 0 1rem 0; color: #28a745;">
      <i class="fas fa-check-circle"></i> Completed
    </h4>
    <ul style="list-style: none; padding: 0; font-size: 0.9rem;">
      <li style="padding: 0.5rem 0;"><i class="fas fa-check" style="color: #28a745;"></i> Skydiving</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-check" style="color: #28a745;"></i> Bungee Jumping</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-check" style="color: #28a745;"></i> Parasailing</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-check" style="color: #28a745;"></i> Kayaking</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-check" style="color: #28a745;"></i> Rafting</li>
    </ul>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid #ffc107;">
    <h4 style="margin: 0 0 1rem 0; color: #ffc107;">
      <i class="fas fa-hourglass-half"></i> In Progress
    </h4>
    <ul style="list-style: none; padding: 0; font-size: 0.9rem;">
      <li style="padding: 0.5rem 0;"><i class="fas fa-circle" style="color: #ffc107; font-size: 0.5rem;"></i> Paragliding</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-circle" style="color: #ffc107; font-size: 0.5rem;"></i> Scuba Diving</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-circle" style="color: #ffc107; font-size: 0.5rem;"></i> Surfing</li>
    </ul>
  </div>

  <div style="padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border-left: 4px solid #17a2b8;">
    <h4 style="margin: 0 0 1rem 0; color: #17a2b8;">
      <i class="fas fa-list"></i> Next Up
    </h4>
    <ul style="list-style: none; padding: 0; font-size: 0.9rem;">
      <li style="padding: 0.5rem 0;"><i class="fas fa-circle" style="color: #17a2b8; font-size: 0.5rem;"></i> Skydiving Formation</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-circle" style="color: #17a2b8; font-size: 0.5rem;"></i> Hiking Everest Base Camp</li>
      <li style="padding: 0.5rem 0;"><i class="fas fa-circle" style="color: #17a2b8; font-size: 0.5rem;"></i> Wingsuit Flying</li>
    </ul>
  </div>
</div>

---

## 📱 Follow My Adventures

<div style="text-align: center; padding: 2rem; background: var(--card-bg); border-radius: 10px; margin-top: 2rem;">
  <h3>See More Adventures</h3>
  <p style="color: var(--text-muted-color); max-width: 600px; margin: 1rem auto;">
    Follow me on Instagram and YouTube for real-time updates, behind-the-scenes content, and travel tips!
  </p>
  <div style="margin-top: 1.5rem; display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
    <a href="https://www.instagram.com/dhawanvimit/" target="_blank" style="display: inline-block; padding: 0.75rem 1.5rem; background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); color: white; border-radius: 5px; text-decoration: none;">
      <i class="fab fa-instagram"></i> Instagram
    </a>
    <a href="https://www.youtube.com/@LifeUnfiltered0601" target="_blank" style="display: inline-block; padding: 0.75rem 1.5rem; background: #ff0000; color: white; border-radius: 5px; text-decoration: none;">
      <i class="fab fa-youtube"></i> YouTube
    </a>
  </div>
</div>

---

> "Adventure is worthwhile in itself." - Amelia Earhart

Every adventure teaches something new about courage, resilience, and pushing limits. The same mindset applies to solving technical challenges—embrace the unknown, learn continuously, and never stop exploring.
