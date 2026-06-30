/* ==========================================================================
   Al-Nema Jewelry - Interactive Logic Script
   ========================================================================== */

// 1. Language Toggle & Initialization
let currentLang = localStorage.getItem('al-nema-lang') || 'en';

function initLanguage() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  updateFormPlaceholders();
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('al-nema-lang', currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  updateFormPlaceholders();
}

function updateFormPlaceholders() {
  // Main Contact Form
  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  const messageInput = document.getElementById('form-message');

  if (nameInput && phoneInput && messageInput) {
    if (currentLang === 'ar') {
      nameInput.placeholder = 'مثال: فريال العجلوني';
      phoneInput.placeholder = 'مثال: 0792939196';
      messageInput.placeholder = 'تفاصيل النقشة، المقاس المطلوبة، أو أي استفسار آخر...';
    } else {
      nameInput.placeholder = 'e.g. Ferial Al-Ajlouni';
      phoneInput.placeholder = 'e.g. 0792939196';
      messageInput.placeholder = 'Inquire about custom designs, dimensions or prices...';
    }
  }
}

// 2. Collections Filtering
function filterCategory(category) {
  // Update active filter button
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');
    const isTarget = (category === 'all' && btn.getAttribute('onclick').includes('all')) ||
                     btn.getAttribute('onclick').includes(category);
    if (isTarget) {
      btn.classList.add('active');
    }
  });

  // Filter cards
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    if (category === 'all' || cardCategory === category) {
      card.style.display = 'flex';
      card.style.opacity = '0';
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transition = 'opacity 0.4s ease';
      }, 50);
    } else {
      card.style.display = 'none';
    }
  });
}

// 3. Testimonials Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');
let slideInterval;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  if (index >= slides.length) currentSlide = 0;
  if (index < 0) currentSlide = slides.length - 1;

  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

// Slider controls
function nextTestimonial() {
  currentSlide++;
  showSlide(currentSlide);
  resetSlideTimer();
}

function prevTestimonial() {
  currentSlide--;
  showSlide(currentSlide);
  resetSlideTimer();
}

function currentTestimonial(index) {
  currentSlide = index;
  showSlide(currentSlide);
  resetSlideTimer();
}

function startSlideTimer() {
  slideInterval = setInterval(() => {
    currentSlide++;
    showSlide(currentSlide);
  }, 6000);
}

function resetSlideTimer() {
  clearInterval(slideInterval);
  startSlideTimer();
}

// 4. Mobile Drawer Navigation
function toggleMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  if (!drawer || !overlay) return;

  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
}

// 5. Interactive Video Modal Showcase
function openVideoModal(imgUrl, titleEn, titleAr) {
  const modal = document.getElementById('video-modal');
  const poster = document.getElementById('modal-video-poster');
  const loading = document.getElementById('video-loading');
  const titleEnEl = document.getElementById('modal-video-title-en');
  const titleArEl = document.getElementById('modal-video-title-ar');

  if (!modal || !poster || !loading) return;

  poster.src = imgUrl;
  titleEnEl.textContent = titleEn;
  titleArEl.textContent = titleAr;

  modal.classList.add('open');
  loading.style.display = 'flex';

  setTimeout(() => {
    loading.style.opacity = '0';
    setTimeout(() => {
      loading.style.display = 'none';
      loading.style.opacity = '1';
    }, 400);
  }, 1200);
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  if (modal) {
    modal.classList.remove('open');
  }
}

// 6. General Contact Form Handler
function handleFormSubmit(event) {
  event.preventDefault();

  const submitBtn = document.getElementById('form-submit-btn');
  const successModal = document.getElementById('success-modal');

  if (!submitBtn || !successModal) return;

  const name = document.getElementById('form-name').value;
  const phone = document.getElementById('form-phone').value;
  const subjectSelect = document.getElementById('form-subject');
  const subjectText = subjectSelect.options[subjectSelect.selectedIndex].text;
  const message = document.getElementById('form-message').value;

  const originalContent = submitBtn.innerHTML;
  if (currentLang === 'ar') {
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
  } else {
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Inquiry...';
  }
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.innerHTML = originalContent;
    submitBtn.disabled = false;

    successModal.classList.add('open');

    // Build WhatsApp message for general inquiry
    let msg = `✉️ *New General Inquiry* ✉️\n\n`;
    msg += `👤 *Name:* ${name}\n`;
    msg += `📞 *Phone:* ${phone}\n`;
    msg += `🏷️ *Interest Area:* ${subjectText}\n`;
    msg += `📝 *Message:* ${message}\n`;

    const waUrl = `https://wa.me/962792939196?text=${encodeURIComponent(msg)}`;

    document.getElementById('jewelry-contact-form').reset();

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1000);
  }, 1500);
}

function closeSuccessModal() {
  const successModal = document.getElementById('success-modal');
  if (successModal) {
    successModal.classList.remove('open');
  }
}

// Close modals when clicking outside contents
window.onclick = function(event) {
  const videoModal = document.getElementById('video-modal');
  const successModal = document.getElementById('success-modal');

  if (event.target === videoModal) {
    closeVideoModal();
  }
  if (event.target === successModal) {
    closeSuccessModal();
  }
};

// 7. Navbar Active Scroll Spy
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  let currentActive = 'home';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 120) {
      currentActive = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(currentActive)) {
      link.classList.add('active');
    }
  });
});

// Run setup on load
window.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  startSlideTimer();
});
