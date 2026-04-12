---
icon: fas fa-layer-group
order: 2
title: Content
---

## Content Hub

Curated selection of my best videos and articles on tech, finance, and travel.

<div class="content-intro" style="text-align: center; padding: 2rem; background: var(--card-bg); border-radius: 10px; margin: 2rem 0;">
  <p style="font-size: 1.1rem; color: var(--text-muted-color); margin: 0;">
    Exploring ideas across <strong>technology</strong>, <strong>finance</strong>, and <strong>travel</strong>
  </p>
</div>

<!-- Tab Filter Navigation -->
<div class="tab-filters" style="display: flex; gap: 0.5rem; margin: 2rem 0 3rem 0; flex-wrap: wrap; border-bottom: 2px solid var(--card-border-color); padding-bottom: 0;">
  <button class="filter-btn active" data-category="all" style="padding: 0.75rem 1.5rem; background: var(--link-color); color: white; border: none; border-radius: 8px 8px 0 0; cursor: pointer; font-weight: 600; font-size: 0.95rem; transition: all 0.3s;">
    All
  </button>
  <button class="filter-btn" data-category="tech" style="padding: 0.75rem 1.5rem; background: var(--card-bg); color: var(--text-color); border: 2px solid var(--card-border-color); border-bottom: none; border-radius: 8px 8px 0 0; cursor: pointer; font-weight: 600; font-size: 0.95rem; transition: all 0.3s;">
    <i class="fas fa-code" style="color: #007bff;"></i> Tech
  </button>
  <button class="filter-btn" data-category="finance" style="padding: 0.75rem 1.5rem; background: var(--card-bg); color: var(--text-color); border: 2px solid var(--card-border-color); border-bottom: none; border-radius: 8px 8px 0 0; cursor: pointer; font-weight: 600; font-size: 0.95rem; transition: all 0.3s;">
    <i class="fas fa-chart-line" style="color: #28a745;"></i> Finance
  </button>
  <button class="filter-btn" data-category="travel" style="padding: 0.75rem 1.5rem; background: var(--card-bg); color: var(--text-color); border: 2px solid var(--card-border-color); border-bottom: none; border-radius: 8px 8px 0 0; cursor: pointer; font-weight: 600; font-size: 0.95rem; transition: all 0.3s;">
    <i class="fas fa-plane" style="color: #dc3545;"></i> Travel
  </button>
</div>

<!-- Platform Filter Dropdown -->
<div style="margin: 1rem 0 2rem 0;">
  <label for="platform-filter" style="margin-right: 0.5rem; font-weight: 600; color: var(--text-color);">
    <i class="fas fa-filter"></i> Platform:
  </label>
  <select id="platform-filter" style="padding: 0.5rem 1rem; border-radius: 5px; border: 2px solid var(--card-border-color); background: var(--card-bg); color: var(--text-color); cursor: pointer; font-size: 0.9rem; min-width: 180px;">
    <option value="all">All Platforms</option>
    <option value="YouTube">YouTube</option>
    <option value="LinkedIn">LinkedIn</option>
    <option value="Medium">Medium</option>
    <option value="Instagram">Instagram</option>
    <option value="Facebook">Facebook</option>
  </select>
</div>

<script>
console.log('[FILTER DEBUG] Script loaded and executing...');

// Use both DOMContentLoaded AND a fallback timeout to ensure content is ready
function initializeFilters() {
  console.log('[FILTER DEBUG] Initializing filters...');
  
  const filterButtons = document.querySelectorAll('.filter-btn');
  const platformSelect = document.getElementById('platform-filter');
  const contentCards = document.querySelectorAll('.content-card');

  console.log('[FILTER DEBUG] Found elements:', {
    filterButtons: filterButtons.length,
    platformSelect: platformSelect ? 'YES' : 'NO',
    contentCards: contentCards.length
  });

  if (filterButtons.length === 0) {
    console.error('[FILTER DEBUG] No filter buttons found!');
    return false;
  }

  if (contentCards.length === 0) {
    console.warn('[FILTER DEBUG] No content cards found yet, will retry...');
    return false;
  }

  // Debug: Log first card's attributes
  if (contentCards.length > 0) {
    const firstCard = contentCards[0];
    console.log('[FILTER DEBUG] First card attributes:', {
      category: firstCard.getAttribute('data-category'),
      platform: firstCard.getAttribute('data-platform'),
      classList: firstCard.classList.toString()
    });
  }

  console.log('[FILTER DEBUG] ✓ Content filtering initialized successfully!');

  // Combined filter function - applies both category and platform filters
  function applyFilters() {
    const selectedCategory = document.querySelector('.filter-btn.active')?.getAttribute('data-category') || 'all';
    const selectedPlatform = platformSelect?.value || 'all';

    console.log('[FILTER DEBUG] Applying filters:', {
      category: selectedCategory,
      platform: selectedPlatform,
      totalCards: contentCards.length
    });

    let visibleCount = 0;

    contentCards.forEach((card, index) => {
      const cardCategory = card.getAttribute('data-category');
      const cardPlatform = card.getAttribute('data-platform');
      
      const categoryMatch = selectedCategory === 'all' || cardCategory === selectedCategory;
      const platformMatch = selectedPlatform === 'all' || cardPlatform === selectedPlatform;

      if (categoryMatch && platformMatch) {
        card.style.display = 'block';
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.transition = 'opacity 0.3s';
          card.style.opacity = '1';
        }, 10);
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    console.log('[FILTER DEBUG] Filter applied - showing', visibleCount, 'of', contentCards.length, 'cards');
  }

  // Category filter buttons
  filterButtons.forEach((button, index) => {
    console.log('[FILTER DEBUG] Attaching listener to button', index, '- category:', button.getAttribute('data-category'));
    
    button.addEventListener('click', function() {
      console.log('[FILTER DEBUG] Category button clicked:', this.getAttribute('data-category'));
      
      // Remove active state from all buttons
      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = 'var(--card-bg)';
        btn.style.color = 'var(--text-color)';
        btn.style.border = '2px solid var(--card-border-color)';
        btn.style.borderBottom = 'none';
      });

      // Add active state to clicked button
      this.classList.add('active');
      this.style.background = 'var(--link-color)';
      this.style.color = 'white';
      this.style.border = 'none';

      // Apply filters
      applyFilters();
    });
  });

  // Platform dropdown filter
  if (platformSelect) {
    console.log('[FILTER DEBUG] Attaching listener to platform dropdown');
    platformSelect.addEventListener('change', function() {
      console.log('[FILTER DEBUG] Platform changed to:', this.value);
      applyFilters();
    });
  } else {
    console.error('[FILTER DEBUG] Platform select not found!');
  }

  return true;
}

// Try to initialize immediately
if (document.readyState === 'loading') {
  console.log('[FILTER DEBUG] Document still loading, waiting for DOMContentLoaded...');
  document.addEventListener('DOMContentLoaded', initializeFilters);
} else {
  console.log('[FILTER DEBUG] Document already loaded, initializing now...');
  const success = initializeFilters();
  
  // If cards not found, retry after a short delay (Jekyll might still be rendering)
  if (!success) {
    console.log('[FILTER DEBUG] Retrying in 500ms...');
    setTimeout(() => {
      console.log('[FILTER DEBUG] Retry attempt...');
      initializeFilters();
    }, 500);
  }
}
</script>

<hr style="border: 0; height: 2px; background: var(--card-border-color); margin: 3rem 0;">

## 📹 Featured Videos

{% assign featured_videos = site.data.videos | where: "featured", true %}
{% if featured_videos.size > 0 %}
  {% for video in featured_videos %}
  <div class="content-card video-card" data-category="{{ video.category | downcase }}" data-platform="{{ video.platform }}" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color); transition: transform 0.2s, box-shadow 0.2s;">
    
    {% if video.youtube_id and video.youtube_id != "" %}
    <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 8px; margin-bottom: 1rem;">
      <iframe style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;" src="https://www.youtube.com/embed/{{ video.youtube_id }}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    {% endif %}

    <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; margin-bottom: 1rem;">
      <h3 style="margin: 0; flex: 1;">
        <a href="{{ video.url }}" target="_blank" style="color: var(--heading-color); text-decoration: none;">
          {{ video.title }}
        </a>
      </h3>
    </div>

    <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-muted-color);">
      <span class="platform-badge" style="display: inline-block; padding: 0.25rem 0.75rem; border-radius: 15px; font-weight: 600; background: {{ video.platform_color }}; color: white;">
        <i class="{{ video.platform_icon }}"></i> {{ video.platform }}
      </span>
      <span><i class="far fa-calendar"></i> {{ video.date | date: "%b %d, %Y" }}</span>
      {% if video.duration %}
      <span><i class="far fa-clock"></i> {{ video.duration }}</span>
      {% endif %}
      <span class="category-badge" style="display: inline-block; padding: 0.25rem 0.75rem; border-radius: 15px; font-weight: 600; {% if video.category == 'Tech' %}background: #007bff; color: white;{% elsif video.category == 'Finance' %}background: #28a745; color: white;{% else %}background: #dc3545; color: white;{% endif %}">
        {{ video.category }}
      </span>
    </div>

    {% if video.description %}
    <div style="margin: 1rem 0; color: var(--text-color);">
      {{ video.description | markdownify }}
    </div>
    {% endif %}

    <div style="margin-top: 1.5rem;">
      <a href="{{ video.url }}" target="_blank" style="display: inline-block; padding: 0.5rem 1.5rem; background: {{ video.platform_color }}; color: white; border-radius: 5px; text-decoration: none; font-size: 0.9rem; font-weight: 600;">
        <i class="{{ video.platform_icon }}"></i> Watch on {{ video.platform }} →
      </a>
    </div>
  </div>
  {% endfor %}
{% else %}
  <div style="text-align: center; padding: 3rem; background: var(--card-bg); border-radius: 10px;">
    <i class="fab fa-youtube" style="font-size: 3rem; color: #ff0000; margin-bottom: 1rem;"></i>
    <h3>Videos Coming Soon!</h3>
    <p style="color: var(--text-muted-color);">Subscribe to my YouTube channel to get notified when new content is published.</p>
    <a href="https://www.youtube.com/@LifeUnfiltered0601" target="_blank" style="display: inline-block; padding: 0.75rem 1.5rem; background: #ff0000; color: white; border-radius: 5px; text-decoration: none; margin-top: 1rem;">
      <i class="fab fa-youtube"></i> Subscribe Now
    </a>
  </div>
{% endif %}

<hr style="border: 0; height: 2px; background: var(--card-border-color); margin: 3rem 0;">

## ✍️ Featured Articles

{% assign featured_articles = site.data.articles | where: "featured", true %}
{% if featured_articles.size > 0 %}
  {% for article in featured_articles %}
  <div class="content-card article-card" data-category="{{ article.category | downcase }}" data-platform="{{ article.platform }}" style="margin-bottom: 2.5rem; padding: 1.5rem; background: var(--card-bg); border-radius: 10px; border: 1px solid var(--card-border-color); transition: transform 0.2s, box-shadow 0.2s;">
    
    <div style="margin-bottom: 1rem;">
      <h3 style="margin: 0 0 0.5rem 0;">
        <a href="{{ article.url }}" target="_blank" style="color: var(--heading-color); text-decoration: none;">
          {{ article.title }}
        </a>
      </h3>
    </div>

    <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-muted-color);">
      <span class="platform-badge" style="display: inline-block; padding: 0.25rem 0.75rem; border-radius: 15px; font-weight: 600; background: {{ article.platform_color }}; color: white;">
        <i class="{{ article.platform_icon }}"></i> {{ article.platform }}
      </span>
      <span><i class="far fa-calendar"></i> {{ article.date | date: "%b %d, %Y" }}</span>
      {% if article.read_time %}
      <span><i class="far fa-clock"></i> {{ article.read_time }} read</span>
      {% endif %}
      <span class="category-badge" style="display: inline-block; padding: 0.25rem 0.75rem; border-radius: 15px; font-weight: 600; {% if article.category == 'Tech' %}background: #007bff; color: white;{% elsif article.category == 'Finance' %}background: #28a745; color: white;{% else %}background: #dc3545; color: white;{% endif %}">
        {{ article.category }}
      </span>
    </div>

    {% if article.excerpt %}
    <div style="margin: 1rem 0; color: var(--text-color);">
      {{ article.excerpt | markdownify }}
    </div>
    {% endif %}

    {% if article.tags %}
    <div style="margin: 1rem 0;">
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        {% for tag in article.tags %}
        <span style="background: var(--tag-bg); color: var(--tag-color); padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem;">
          #{{ tag }}
        </span>
        {% endfor %}
      </div>
    </div>
    {% endif %}

    <div style="margin-top: 1.5rem;">
      <a href="{{ article.url }}" target="_blank" style="display: inline-block; padding: 0.5rem 1.5rem; background: {{ article.platform_color }}; color: white; border-radius: 5px; text-decoration: none; font-size: 0.9rem; font-weight: 600;">
        <i class="{{ article.platform_icon }}"></i> Read on {{ article.platform }} →
      </a>
    </div>
  </div>
  {% endfor %}
{% else %}
  <div style="text-align: center; padding: 3rem; background: var(--card-bg); border-radius: 10px;">
    <i class="fas fa-pen-nib" style="font-size: 3rem; color: var(--text-muted-color); margin-bottom: 1rem;"></i>
    <h3>Articles Coming Soon!</h3>
    <p style="color: var(--text-muted-color);">Follow me on LinkedIn for technical articles and insights.</p>
    <a href="https://www.linkedin.com/in/vimit-dhawan-3373179a/" target="_blank" style="display: inline-block; padding: 0.75rem 1.5rem; background: #0077b5; color: white; border-radius: 5px; text-decoration: none; margin-top: 1rem;">
      <i class="fab fa-linkedin"></i> Follow on LinkedIn
    </a>
  </div>
{% endif %}

<hr style="border: 0; height: 2px; background: var(--card-border-color); margin: 3rem 0;">

## 🌐 Find More Content

<div style="text-align: center; padding: 2rem; background: var(--card-bg); border-radius: 10px; margin-top: 3rem;">
  <h3 style="margin-bottom: 1.5rem;">Connect on Other Platforms</h3>
  <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
    <a href="https://www.youtube.com/@LifeUnfiltered0601" target="_blank" style="padding: 0.75rem 1.5rem; background: #ff0000; color: white; border-radius: 5px; text-decoration: none; font-weight: 600;">
      <i class="fab fa-youtube"></i> YouTube
    </a>
    <a href="https://www.linkedin.com/in/vimit-dhawan-3373179a/" target="_blank" style="padding: 0.75rem 1.5rem; background: #0077b5; color: white; border-radius: 5px; text-decoration: none; font-weight: 600;">
      <i class="fab fa-linkedin"></i> LinkedIn
    </a>
    <a href="https://www.instagram.com/dhawanvimit/" target="_blank" style="padding: 0.75rem 1.5rem; background: linear-gradient(45deg, #f09433, #bc1888); color: white; border-radius: 5px; text-decoration: none; font-weight: 600;">
      <i class="fab fa-instagram"></i> Instagram
    </a>
    <a href="https://www.facebook.com/vimitd/" target="_blank" style="padding: 0.75rem 1.5rem; background: #1877f2; color: white; border-radius: 5px; text-decoration: none; font-weight: 600;">
      <i class="fab fa-facebook"></i> Facebook
    </a>
  </div>
</div>
