// Footer Copyright Section
const date = new Date().getFullYear();
const copyrightText = document.querySelector("#copyright");
if (copyrightText) {
  copyrightText.innerHTML = date;
}

// Mobile Navbar Toggle
const header = document.querySelector(".header");
const menuBtn = document.querySelector("#menu-btn");
const closeBtn = document.querySelector("#close-btn");

if (menuBtn && closeBtn) {
  menuBtn.addEventListener("click", () => {
    header.classList.add("active");
    menuBtn.style.display = "none";
    closeBtn.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
  });

  closeBtn.addEventListener("click", () => {
    header.classList.remove("active");
    closeBtn.style.display = "none";
    menuBtn.style.display = "block";
    document.body.style.overflow = "auto";
  });
}

// Sticky Header Effect (Optional Enhancement)
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
    header.style.padding = "1.5rem 5%";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
    header.style.padding = "2rem 5%";
  }
});

// Intersection Observer for Scroll Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Need to run it when DOM loads or just inline since script is defer
document.querySelectorAll('.reveal-up').forEach(element => {
  observer.observe(element);
});

// Lazy Loading Images
const imgObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.onload = () => img.classList.add('loaded');
      }
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('.lazy-img').forEach(img => {
  imgObserver.observe(img);
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  if (question) {
    question.addEventListener('click', () => {
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });
      item.classList.toggle('active');
    });
  }
});

// Booking Bar Simulation
const bookingForms = document.querySelectorAll('.booking-form');
bookingForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = "Checking Availability...";
    setTimeout(() => {
      window.location.href = "contact.html";
    }, 1500);
  });
});
