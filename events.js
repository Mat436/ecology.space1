// events.js – управление модальными окнами и кнопкой "Наверх"
document.addEventListener('DOMContentLoaded', function() {
  // Модальные окна для предстоящих событий
  const openButtons = document.querySelectorAll('.open-event-modal');
  const modals = document.querySelectorAll('.modal-overlay');

  openButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const modalId = this.getAttribute('data-modal');
      const modal = document.getElementById(`eventModal${modalId.slice(-1)}`);
      if (modal) modal.style.display = 'flex';
    });
  });

  const closeButtons = document.querySelectorAll('.modal-close');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const modal = this.closest('.modal-overlay');
      if (modal) modal.style.display = 'none';
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) modal.style.display = 'none';
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.style.display === 'flex') modal.style.display = 'none';
      });
    }
  });

  // Кнопка "Наверх"
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) backToTopBtn.classList.add('show');
      else backToTopBtn.classList.remove('show');
    });
    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== КНОПКА "ЗАПИСАТЬСЯ" ==========
  const signupBtn = document.querySelector('.support-link');
  const modal = document.getElementById('signupModal');
  const closeBtn = document.getElementById('closeSignupModal');
  const form = document.getElementById('signupForm');
  const messageDiv = document.getElementById('formMessage');

  if (signupBtn && modal) {
    signupBtn.addEventListener('click', function(e) {
      e.preventDefault();
      modal.style.display = 'flex';
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
    });
  }

  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) modal.style.display = 'none';
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
      modal.style.display = 'none';
    }
  });

  // Отправка формы (сохранение в localStorage)
  if (form && messageDiv) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone');

      if (!name || !email || !phone) {
        messageDiv.innerHTML = '<span style="color:#d32f2f;">Пожалуйста, заполните все обязательные поля.</span>';
        return;
      }

      messageDiv.innerHTML = '<span style="color:#2e7d32;">Отправка...</span>';

      setTimeout(() => {
        console.log('Новая заявка волонтёра:', { name, email, phone, date: new Date() });
        let applications = JSON.parse(localStorage.getItem('volunteer_applications') || '[]');
        applications.push({ name, email, phone, date: new Date().toISOString() });
        localStorage.setItem('volunteer_applications', JSON.stringify(applications));

        messageDiv.innerHTML = '<span style="color:#2e7d32;">✓ Спасибо! Ваша заявка принята. Мы свяжемся с вами.</span>';
        form.reset();
        setTimeout(() => {
          if (modal) modal.style.display = 'none';
          messageDiv.innerHTML = '';
        }, 2000);
      }, 1000);
    });
  }
});