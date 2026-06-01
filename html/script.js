// Forge Fitness — standalone JavaScript

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initBMICalculator();
  initGallery();
  initContactForm();
  if (typeof lucide !== 'undefined') lucide.createIcons();
});

/* Navbar */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', isOpen);
    menuIcon.classList.toggle('hidden', !isOpen);
    closeIcon.classList.toggle('hidden', isOpen);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    });
  });
}

/* BMI Calculator */
function initBMICalculator() {
  let unit = 'metric';
  let bmi = null;

  const metricFields = document.getElementById('bmi-metric');
  const imperialFields = document.getElementById('bmi-imperial');
  const resultEl = document.getElementById('bmi-result');
  const btnMetric = document.getElementById('btn-metric');
  const btnImperial = document.getElementById('btn-imperial');
  const calcBtn = document.getElementById('bmi-calculate');

  function setUnit(newUnit) {
    unit = newUnit;
    const isMetric = unit === 'metric';
    btnMetric.classList.toggle('btn-primary', isMetric);
    btnMetric.classList.toggle('btn-outline', !isMetric);
    btnImperial.classList.toggle('btn-primary', !isMetric);
    btnImperial.classList.toggle('btn-outline', isMetric);
    metricFields.classList.toggle('hidden', !isMetric);
    imperialFields.classList.toggle('hidden', isMetric);
    resultEl.classList.add('hidden');
    bmi = null;
  }

  btnMetric.addEventListener('click', () => setUnit('metric'));
  btnImperial.addEventListener('click', () => setUnit('imperial'));

  function getBMICategory(value) {
    if (value < 18.5) return { label: 'Underweight', class: 'underweight' };
    if (value < 25) return { label: 'Normal', class: 'normal' };
    if (value < 30) return { label: 'Overweight', class: 'overweight' };
    return { label: 'Obese', class: 'obese' };
  }

  function getBMIPosition(value) {
    const clamped = Math.min(Math.max(value, 15), 40);
    return ((clamped - 15) / 25) * 100;
  }

  calcBtn.addEventListener('click', () => {
    let bmiValue;

    if (unit === 'metric') {
      const height = parseFloat(document.getElementById('height-cm').value);
      const weight = parseFloat(document.getElementById('weight-kg').value);
      const heightM = height / 100;
      bmiValue = weight / (heightM * heightM);
    } else {
      const feet = parseFloat(document.getElementById('height-feet').value);
      const inches = parseFloat(document.getElementById('height-inches').value);
      const weight = parseFloat(document.getElementById('weight-lbs').value);
      const totalInches = feet * 12 + inches;
      bmiValue = (weight / (totalInches * totalInches)) * 703;
    }

    if (!isNaN(bmiValue) && isFinite(bmiValue)) {
      bmi = Math.round(bmiValue * 10) / 10;
      const category = getBMICategory(bmi);

      document.getElementById('bmi-value').textContent = bmi;
      const catEl = document.getElementById('bmi-category');
      catEl.textContent = category.label;
      catEl.className = 'bmi-category ' + category.class;
      document.getElementById('bmi-marker').style.left = getBMIPosition(bmi) + '%';
      resultEl.classList.remove('hidden');
    }
  });
}

/* Gallery Lightbox */
function initGallery() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.dataset.src;
      lightboxImg.src = src;
      lightbox.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox();
  });
}

/* Contact Form */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const formWrap = document.getElementById('contact-form-wrap');
  const successEl = document.getElementById('contact-success');
  const submitBtn = document.getElementById('contact-submit');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    await new Promise((resolve) => setTimeout(resolve, 1000));

    form.reset();
    formWrap.classList.add('hidden');
    successEl.classList.remove('hidden');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';

    setTimeout(() => {
      successEl.classList.add('hidden');
      formWrap.classList.remove('hidden');
    }, 5000);
  });
}
