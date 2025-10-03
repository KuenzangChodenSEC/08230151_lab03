// ======= JavaScript Basics =======
// Get current page filename from URL
const currentPage = window.location.pathname.split("/").pop();

// ======= DOM Manipulation =======
// Select all navbar links
const navLinks = document.querySelectorAll('.navbar ul li a');

// Function to update active link based on current page
function updateActiveNav() {
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

// Run the update function on page load
updateActiveNav();

// ======= Event Handling =======
// Select all cards
const cards = document.querySelectorAll('.card');

// Add mouseover and mouseout events to cards to change background color
cards.forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.backgroundColor = '#f0f0f0';
  });
  card.addEventListener('mouseout', () => {
    card.style.backgroundColor = '#fefefe'; // original background
  });
});

// ======= Scroll to top button =======
const scrollBtn = document.createElement('button');
scrollBtn.textContent = '↑ Top';
scrollBtn.setAttribute('aria-label', 'Scroll to top');
scrollBtn.style.position = 'fixed';
scrollBtn.style.bottom = '20px';
scrollBtn.style.right = '20px';
scrollBtn.style.padding = '10px 15px';
scrollBtn.style.fontSize = '16px';
scrollBtn.style.backgroundColor = '#000';
scrollBtn.style.color = '#fff';
scrollBtn.style.border = 'none';
scrollBtn.style.borderRadius = '5px';
scrollBtn.style.cursor = 'pointer';
scrollBtn.style.display = 'none';
scrollBtn.style.zIndex = '1000';
document.body.appendChild(scrollBtn);

// Show button when scrolling down 200px
window.addEventListener('scroll', () => {
  if (window.scrollY > 200) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

// Scroll smoothly to top on button click
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ======= Code Documentation =======
// This script dynamically sets the active nav link,
// adds hover effects to cards,
// and creates a scroll-to-top button for better UX.


// 1. Greeting based on time
function greetUser() {
  const hour = new Date().getHours();
  let greeting = 'Welcome';
  if (hour < 12) greeting = 'Good Morning';
  else if (hour < 18) greeting = 'Good Afternoon';
  else greeting = 'Good Evening';
  
  // Create greeting element if not present
  let greetEl = document.querySelector('.greeting');
  if (!greetEl) {
    greetEl = document.createElement('div');
    greetEl.className = 'greeting';
    document.body.prepend(greetEl);
  }
  greetEl.textContent = greeting + '!';
  greetEl.style.padding = '1rem';
  greetEl.style.fontSize = '1.2rem';
  greetEl.style.fontWeight = 'bold';
}

// 2. Smooth scroll nav links
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = href;
    }
  });
});

// script.js

document.addEventListener('DOMContentLoaded', () => {
  const introText = document.getElementById('intro-text');
  const toggleBtn = document.getElementById('toggle-intro-btn');

  if (!introText || !toggleBtn) return; // Safety check

  const fullText = introText.textContent.trim();
  const shortTextLength = 100; // number of characters to show initially
  const shortText = fullText.length > shortTextLength ? fullText.slice(0, shortTextLength) + '...' : fullText;

  // Initially show short text if longer
  if (fullText.length > shortTextLength) {
    introText.textContent = shortText;
    toggleBtn.style.display = 'inline-block';
  } else {
    toggleBtn.style.display = 'none'; // Hide button if text is short
  }

  toggleBtn.addEventListener('click', () => {
    if (toggleBtn.textContent === 'Read More') {
      introText.textContent = fullText;
      toggleBtn.textContent = 'Read Less';
    } else {
      introText.textContent = shortText;
      toggleBtn.textContent = 'Read More';
    }
  });
});
