/**
 * Content Hub Filtering System
 * Handles category tab filtering and platform dropdown filtering
 * with dual-filter support (category AND platform)
 */

console.log('[FILTER DEBUG] Script loaded and executing...');

// Main initialization function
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
