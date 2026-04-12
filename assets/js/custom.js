// Content Hub - Tab Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const contentCards = document.querySelectorAll('.content-card');

  if (filterButtons.length === 0 || contentCards.length === 0) {
    return;
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = 'var(--card-bg)';
        btn.style.color = 'var(--text-color)';
        btn.style.border = '2px solid var(--card-border-color)';
        btn.style.borderBottom = 'none';
      });

      this.classList.add('active');
      this.style.background = 'var(--link-color)';
      this.style.color = 'white';
      this.style.border = 'none';

      const selectedCategory = this.getAttribute('data-category');

      contentCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s';
            card.style.opacity = '1';
          }, 10);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
