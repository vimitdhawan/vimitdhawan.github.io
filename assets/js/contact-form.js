/**
 * Contact Form - AJAX Submission Handler
 * Sends form data to Formspree without page reload
 */

document.addEventListener('DOMContentLoaded', function() {
  console.log('[CONTACT FORM] Initializing contact form...');
  
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const successMsg = document.getElementById('success-message');
  const errorMsg = document.getElementById('error-message');

  // Check if form exists (only on Contact page)
  if (!form) {
    console.log('[CONTACT FORM] Form not found on this page');
    return;
  }

  console.log('[CONTACT FORM] Form found, attaching submit handler');

  // Add input focus styling
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.style.borderColor = 'var(--link-color)';
      this.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.1)';
    });
    
    input.addEventListener('blur', function() {
      this.style.borderColor = 'var(--card-border-color)';
      this.style.boxShadow = 'none';
    });
  });

  // Form submission handler
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    console.log('[CONTACT FORM] Form submitted, processing...');

    // Hide previous messages
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    // Validate form (basic check - HTML5 validation already ran)
    const formData = new FormData(form);
    
    // Check honeypot
    if (formData.get('_gotcha')) {
      console.log('[CONTACT FORM] Honeypot triggered - spam detected');
      return; // Silent fail for bots
    }

    // Show loading state on button
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.style.cursor = 'not-allowed';

    try {
      // Send to Formspree
      console.log('[CONTACT FORM] Sending to Formspree...');
      
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Success!
        console.log('[CONTACT FORM] ✓ Message sent successfully');
        successMsg.style.display = 'block';
        form.reset(); // Clear form
        
        // Scroll to success message
        successMsg.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });

        // Auto-hide success message after 10 seconds
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 10000);
        
      } else {
        // Formspree returned error
        console.error('[CONTACT FORM] ✗ Formspree error:', response.status);
        const data = await response.json();
        console.error('[CONTACT FORM] Error details:', data);
        errorMsg.style.display = 'block';
        
        // Scroll to error message
        errorMsg.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }
    } catch (error) {
      // Network error or other issue
      console.error('[CONTACT FORM] ✗ Network error:', error);
      errorMsg.style.display = 'block';
      
      // Scroll to error message
      errorMsg.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    } finally {
      // Restore button state
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.style.cursor = 'pointer';
    }
  });

  console.log('[CONTACT FORM] ✓ Contact form ready');
});
