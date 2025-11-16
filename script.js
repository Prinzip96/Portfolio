// ============================================
// SIDEBAR TOGGLE
// ============================================

const sidebarBtn = document.querySelector('[data-sidebar-btn]');
const sidebarInfo = document.querySelector('.sidebar-info_more');

if (sidebarBtn && sidebarInfo) {
  sidebarBtn.addEventListener('click', function() {
    sidebarInfo.classList.toggle('active');
    
    const icon = sidebarBtn.querySelector('ion-icon');
    if (sidebarInfo.classList.contains('active')) {
      sidebarBtn.querySelector('span').textContent = 'Ocultar Contacto';
      icon.setAttribute('name', 'chevron-up');
    } else {
      sidebarBtn.querySelector('span').textContent = 'Mostrar Contacto';
      icon.setAttribute('name', 'chevron-down');
    }
  });
}

// ============================================
// NAVIGATION
// ============================================

const navLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

function showPage(pageName) {
  // Hide all pages
  pages.forEach(page => {
    page.classList.remove('active');
  });
  
  // Show selected page
  const targetPage = document.querySelector(`[data-page="${pageName}"]`);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update nav links
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-nav-link') === pageName) {
      link.classList.add('active');
    }
  });
}

// Add click listeners to nav links
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    const pageName = this.getAttribute('data-nav-link');
    showPage(pageName);
  });
});

// ============================================
// PORTFOLIO FILTER
// ============================================

const filterButtons = document.querySelectorAll('[data-filter-btn]');
const projectItems = document.querySelectorAll('[data-filter-item]');

if (filterButtons.length > 0) {
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Update active filter button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      const filterValue = this.textContent.trim();
      
      // Filter projects
      projectItems.forEach(item => {
        const category = item.getAttribute('data-category').toLowerCase();
        const filterValueLower = filterValue.toLowerCase();
        
        if (filterValueLower === 'todos' || filterValueLower === 'all') {
          item.classList.add('active');
        } else if (category === filterValueLower) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    });
  });
}

// ============================================
// FORM HANDLING
// ============================================

const contactForm = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

if (contactForm) {
  // Enable/disable submit button based on form validity
  function checkFormValidity() {
    let isValid = true;
    formInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
      }
    });
    
    if (formBtn) {
      formBtn.disabled = !isValid;
    }
  }
  
  // Check on input
  formInputs.forEach(input => {
    input.addEventListener('input', checkFormValidity);
  });
  
  // Form submission
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Here you would normally send the form data
    alert('¡Mensaje enviado! Te contactaré pronto.');
    contactForm.reset();
    if (formBtn) {
      formBtn.disabled = true;
    }
  });
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// INITIALIZE
// ============================================

// Show about page by default
document.addEventListener('DOMContentLoaded', function() {
  showPage('about');
  
  // Initialize form button state
  if (formBtn) {
    formBtn.disabled = true;
  }
});
