// toggleMenu function as requested
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    
    navMenu.classList.toggle('active');
    
    // Update hamburger animation and ARIA state
    const isActive = navMenu.classList.contains('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isActive);
}

// Event listener for hamburger click
document.getElementById('hamburger').addEventListener('click', toggleMenu);

// Optional: Close menu when clicking a nav link (improves UX)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navMenu').classList.remove('active');
        document.getElementById('hamburger').classList.remove('active');
        document.getElementById('hamburger').setAttribute('aria-expanded', 'false');
    });
});
const filterButtons = document.querySelectorAll('.projects-filters button');
const projectCards = document.querySelectorAll('.project-card');

function filterProjects(category) {
  projectCards.forEach(card => {
    const cardCategory = card.dataset.category;
    const shouldShow = category === 'all' || cardCategory === category;
    card.classList.toggle('is-hidden', !shouldShow);
  });
}

// wire up click events
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter;

    // update active button state
    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    filterProjects(category);
  });
});
const lightbox = document.getElementById('project-lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCloseButtons = lightbox.querySelectorAll('[data-lightbox-close]');
const projectImages = document.querySelectorAll('.project-img');

let lastFocusedElement = null;

function openLightbox(imgEl) {
  lastFocusedElement = document.activeElement;

  const largeSrc = imgEl.dataset.lightboxSrc || imgEl.src;
  lightboxImage.src = largeSrc;
  lightboxImage.alt = imgEl.alt;
  lightboxCaption.textContent = imgEl.alt;

  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');

  // move focus to close button for accessibility
  const closeBtn = lightbox.querySelector('.lightbox-close');
  closeBtn && closeBtn.focus();
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');

  lightboxImage.src = '';
  lightboxCaption.textContent = '';

  // return focus to triggering element
  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

// click on images -> open
projectImages.forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => openLightbox(img));
});

// close on button or backdrop
lightboxCloseButtons.forEach(btn => {
  btn.addEventListener('click', closeLightbox);
});

lightbox.addEventListener('click', e => {
  // click on backdrop (not on content)
  if (e.target.classList.contains('lightbox-backdrop')) {
    closeLightbox();
  }
});

// close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
    closeLightbox();
  }
});

document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('myButton');
    button.addEventListener('click', function() {
       button.style.backgroundColor = 'blue';
   });
});

document.getElementById('myButton').addEventListener('click', function() {
    window.location.href = 'form.html';
});

function changeText(elementId, newText) {
    document.getElementById(elementId).innerText = newText;
}

function hideElement(elementId) {
    document.getElementById(elementId).style.display = 'none';
}
function showElement(elementId) {
    document.getElementById(elementId).style.display = 'block';
}
function toggleVisibility(elementId) {
    const element = document.getElementById(elementId);
    if (element.style.display === 'none') {
        element.style.display = 'block';
    } else {
        element.style.display = 'none';
    }
}
function changeBackgroundColor(elementId, color) {
    document.getElementById(elementId).style.backgroundColor = color;
}