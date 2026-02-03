import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation logic (if needed in future, currently simple)

  // Form submission handler
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');
  const formError = document.getElementById('formError');

  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Reset states
      formError.classList.add('hidden');
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerText;
      submitBtn.innerText = 'Sending...';
      submitBtn.disabled = true;

      // Collect data
      const formData = new FormData(bookingForm);
      const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        service: formData.get('service')
      };

      // Basic Client-side Validation (HTML5 handles most)
      if (!data.fullName || !data.email || !data.phone || !data.service) {
        alert('Please fill in all required fields.');
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
        return;
      }

      try {
        // Send to Webhook
        const response = await fetch('https://blandong.app.n8n.cloud/webhook-test/gemini', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        });

        if (response.ok) {
          // Success
          bookingForm.classList.add('hidden');
          formSuccess.classList.remove('hidden');
        } else {
          throw new Error('Network response was not ok');
        }

      } catch (error) {
        console.error('Error submitting form:', error);
        formError.classList.remove('hidden');
        submitBtn.innerText = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  // Sticky Header Scroll Effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = 'var(--shadow-sm)';
      header.style.background = 'rgba(253, 251, 247, 0.95)';
    } else {
      header.style.boxShadow = 'none';
      header.style.background = 'rgba(253, 251, 247, 0.8)';
    }
  });

  // Smooth Scroll for Anchor Links (Polyfill-like behavior for full support)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Offset for fixed header
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
});
