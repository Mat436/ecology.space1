// Основной скрипт для сайта "Природный вестник"

document.addEventListener('DOMContentLoaded', function() {
  // =====================
  // 1. ОБЩИЕ ФУНКЦИОНАЛЬНОСТИ
  // =====================

  // Обработчик для телефона в футере
  const phoneRow = document.getElementById('footer-phone');
  if (phoneRow) {
    phoneRow.addEventListener('click', function(e) {
      e.preventDefault();
      const phoneNumber = '+7 (495) 123-45-67';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(phoneNumber).then(() => {
          showNotification('Номер телефона скопирован в буфер обмена: ' + phoneNumber);
        }).catch(() => {
          showNotification('Наш телефон: ' + phoneNumber);
        });
      } else {
        showNotification('Наш телефон: ' + phoneNumber);
      }
    });
  }

  // =====================
  // 2. АНИМАЦИИ ПРИ СКРОЛЛЕ
  // =====================

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -30px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const pillarItems = document.querySelectorAll('.pillar-list-item');
  pillarItems.forEach(item => observer.observe(item));

  const animatedItems = document.querySelectorAll(
    '.dir-card, .project-card, .news-card, .stat-card, .gallery-item, .value-card, .team-member, .partner-logo'
  );
  animatedItems.forEach(item => observer.observe(item));

  // =====================
  // 3. МОБИЛЬНАЯ НАВИГАЦИЯ
  // =====================

  const createMobileMenu = () => {
    const header = document.querySelector('.header-container');
    if (!header || window.innerWidth > 768) return;
    if (document.querySelector('.mobile-menu-btn')) return;

    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '☰';
    menuBtn.setAttribute('aria-label', 'Меню');

    const nav = document.querySelector('.nav');
    if (nav) {
      menuBtn.style.cssText = `
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 8px;
        width: 44px;
        height: 44px;
        font-size: 1.5rem;
        cursor: pointer;
        z-index: 101;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #1a3a1a;
      `;

      header.style.position = 'relative';
      header.appendChild(menuBtn);

      menuBtn.addEventListener('click', () => {
        nav.classList.toggle('mobile-open');
        menuBtn.innerHTML = nav.classList.contains('mobile-open') ? '✕' : '☰';
      });

      nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          nav.classList.remove('mobile-open');
          menuBtn.innerHTML = '☰';
        });
      });
    }
  };

  const mobileMenuStyles = document.createElement('style');
  mobileMenuStyles.textContent = `
    @media (max-width: 768px) {
      .nav.mobile-open {
        display: flex !important;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background: rgba(30, 40, 30, 0.98);
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 100;
        gap: 30px;
      }
      .nav.mobile-open ul {
        flex-direction: column;
        gap: 30px;
      }
      .nav.mobile-open li a {
        font-size: 1.3rem;
        color: white;
      }
      .header-actions {
        position: relative;
        z-index: 101;
      }
    }
    @media (min-width: 769px) {
      .mobile-menu-btn {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(mobileMenuStyles);

  createMobileMenu();
  window.addEventListener('resize', createMobileMenu);

  // =====================
  // 4. ПЛАВНЫЕ СКРОЛЛ-ССЫЛКИ
  // =====================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#footer') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // =====================
  // 5. УЛУЧШЕНИЕ ДРУГИХ ФОРМ (не наша форма записи)
  // =====================

  const otherForms = document.querySelectorAll('form:not(#signupForm)');
  otherForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = this.querySelector('button[type="submit"]');
      if (!submitBtn) return;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Отправка...';
      submitBtn.disabled = true;
      setTimeout(() => {
        showNotification('Спасибо! Ваша заявка отправлена.', 'success');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        form.reset();
      }, 1500);
    });
  });

  // =====================
  // 6. КАРУСЕЛЬ ПРОЕКТОВ
  // =====================

  const projectDots = document.querySelectorAll('.dot');
  if (projectDots.length > 0) {
    projectDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        projectDots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        console.log('Переключение на проект', index + 1);
      });
    });
  }

  // =====================
  // 7. ФИЛЬТРЫ НОВОСТЕЙ
  // =====================

  const filterButtons = document.querySelectorAll('.filter-btn');
  if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        console.log('Фильтр новостей:', btn.textContent.toLowerCase());
      });
    });
  }

  // =====================
  // 8. УВЕДОМЛЕНИЯ
  // =====================

  function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) existingNotification.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#8ae9b1' : '#4e5c4c'};
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
      max-width: 300px;
      font-size: 0.95rem;
      font-weight: 500;
    `;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
      }
    `;
    if (!document.querySelector('#notification-styles')) {
      style.id = 'notification-styles';
      document.head.appendChild(style);
    }
    document.body.appendChild(notification);
    setTimeout(() => {
      if (notification.parentNode) notification.remove();
    }, 3000);
  }

  // =====================
  // 9. LAZY LOADING ДЛЯ ИЗОБРАЖЕНИЙ
  // =====================

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '50px 0px', threshold: 0.1 });
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
  }

  // =====================
  // 10. BACK TO TOP КНОПКА
  // =====================

  const backToTopBtn = document.createElement('button');
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.innerHTML = '↑';
  backToTopBtn.setAttribute('aria-label', 'Наверх');
  backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #8ae9b1;
    color: #1a3a1a;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(138, 233, 177, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  document.body.appendChild(backToTopBtn);
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.visibility = 'visible';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.visibility = 'hidden';
    }
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =====================
  // 11. МОДАЛЬНОЕ ОКНО "ЗАПИСАТЬСЯ" (без PHP)
  // =====================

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

  // Отправка формы (имитация + сохранение в localStorage)
  if (form && messageDiv) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone');
      const message = formData.get('message');

      if (!name || !email || !phone) {
        messageDiv.innerHTML = '<span style="color:#d32f2f;">Пожалуйста, заполните все обязательные поля.</span>';
        return;
      }

      messageDiv.innerHTML = '<span style="color:#2e7d32;">Отправка...</span>';

      // Имитация отправки (задержка 1 секунда)
      setTimeout(() => {
        // Выводим данные в консоль для отладки
        console.log('Новая заявка волонтёра:', { name, email, phone, message, date: new Date() });

        // Сохраняем в localStorage (можно посмотреть в инструментах разработчика)
        let applications = JSON.parse(localStorage.getItem('volunteer_applications') || '[]');
        applications.push({ name, email, phone, message, date: new Date().toISOString() });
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

  console.log('Сайт "Природный вестник" успешно загружен!');
});