// Mobile Navigation 
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      navLinks.classList.toggle('active');

      const spans = hamburger.querySelectorAll('span');
      spans.forEach(span => span.classList.toggle('active'));
    });
  }
  
  document.addEventListener('click', function(event) {
    if (!event.target.closest('.nav-wrapper') && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(span => span.classList.remove('active'));
    }
  });

  // Copy promo code
  const copyButtons = document.querySelectorAll('.btn-copy');
  if (copyButtons.length > 0) {
    copyButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const code = this.getAttribute('data-code');
        
        const textArea = document.createElement('textarea');
        textArea.value = code;
        document.body.appendChild(textArea);
        textArea.select();
        
        try {
          const successful = document.execCommand('copy');
          if (successful) {

            const originalText = this.textContent;
            this.textContent = 'Copied!';
            
            setTimeout(() => {
              this.textContent = originalText;
            }, 2000);
          }
        } catch (err) {
          console.error('Failed to copy: ', err);
        }
        
        document.body.removeChild(textArea);
      });
    });
  }

  // Feedback form validation
  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
      e.preventDefault();


      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const topic = document.getElementById('topic');
      const rating = document.querySelector('input[name="rating"]:checked');
      const message = document.getElementById('message');

      let valid = true;
      let errorMessage = '';

      // 1. Name not empty
      if (!name || name.value.trim() === '') {
        errorMessage = 'Name is required.';
        valid = false;
      }

      // 2. Email validation
      else if (!email || !(email.value.includes('@') && email.value.includes('.') && email.value.length > 5)) {
        errorMessage = 'Please enter a valid email.';
        valid = false;
      }

      // 3. Topic selected
      else if (!topic || topic.value === '') {
        errorMessage = 'Please select an option.';
        valid = false;
      }

      // 4. Rating selected
      else if (!rating) {
        errorMessage = 'Please select a rating.';
        valid = false;
      }

      // 5. Feedback message 
      else if (!message || message.value.trim().length < 10) {
        errorMessage = 'Feedback must be at least 10 characters.';
        valid = false;
      }

      if (!valid) {
        showAlert(errorMessage, 'error');
      } else {
        showAlert('Thank you for your feedback!', 'success');
        feedbackForm.reset();
      }
    });
  }
  
  const movieCards = document.querySelectorAll('.movie-card');
  if (movieCards.length > 0) {
    movieCards.forEach(card => {
      const overlay = card.querySelector('.movie-overlay');
      
      card.addEventListener('touchstart', function() {
        overlay.style.opacity = '1';
      });
      
      card.addEventListener('touchend', function() {
        setTimeout(() => {
          overlay.style.opacity = '0';
        }, 2000);
      });
    });
  }
});


function showAlert(message, type) {
  
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert ${type === 'error' ? 'alert-error' : 'alert-success'}`;
  alertDiv.textContent = message;
  

  document.body.appendChild(alertDiv);
  

  setTimeout(() => {
    alertDiv.style.transform = 'translateY(0)';
    alertDiv.style.opacity = '1';
  }, 10);
  

  setTimeout(() => {
    alertDiv.style.transform = 'translateY(-20px)';
    alertDiv.style.opacity = '0';
    
    setTimeout(() => {
      document.body.removeChild(alertDiv);
    }, 300);
  }, 3000);
}


document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.querySelector('.search-bar');
  const movieCards = document.querySelectorAll('.movie-card');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase();
      movieCards.forEach(card => {
        const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const description = card.querySelector('p')?.textContent.toLowerCase() || '';
        const match = title.includes(query) || description.includes(query);
        card.style.display = match ? 'block' : 'none';
      });
    });
  }
});




document.head.insertAdjacentHTML('beforeend', `
  <style>
    .alert {
      position: fixed;
      top: 80px;
      left: 50%;
      transform: translate(-50%, -20px);
      padding: 12px 25px;
      border-radius: 4px;
      color: white;
      font-weight: 500;
      z-index: 10000;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
      opacity: 0;
      transition: all 0.3s ease;
      max-width: 90%;
      text-align: center;
    }
    
    .alert-success {
      background-color: #4CAF50;
    }
    
    .alert-error {
      background-color: #F44336;
    }
  </style>
`);


document.head.insertAdjacentHTML('beforeend', `
  <style>
    .hamburger span {
      transition: transform 0.3s ease, opacity 0.3s ease;
    }
    
    .hamburger span.active:nth-child(1) {
      transform: translateY(6px) rotate(45deg);
    }
    
    .hamburger span.active:nth-child(2) {
      opacity: 0;
    }
    
    .hamburger span.active:nth-child(3) {
      transform: translateY(-6px) rotate(-45deg);
    }
  </style>
`);