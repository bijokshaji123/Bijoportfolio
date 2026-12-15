(function () {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Project category filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove('is-active'));
      button.classList.add('is-active');

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // Copy contact value buttons
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      const originalLabel = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied!';
      } catch {
        btn.textContent = value;
      }
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1800);
    });
  });

  // Contact form validation & mailto handoff
  const contactForm = document.querySelector('#contact-form');
  const feedbackEl = document.querySelector('#form-feedback');

  if (contactForm && feedbackEl) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const subject = contactForm.querySelector('#subject').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      feedbackEl.classList.remove('is-error', 'is-success');

      if (!name || !email || !subject || !message) {
        feedbackEl.textContent = 'Please complete all fields before sending your message.';
        feedbackEl.classList.add('is-error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        feedbackEl.textContent = 'Please enter a valid email address.';
        feedbackEl.classList.add('is-error');
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:bijokshaji10@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      feedbackEl.textContent = 'Opening your email client to send your message to Bijo K Shaji...';
      feedbackEl.classList.add('is-success');
      window.location.href = mailtoUrl;
    });
  }

  // Highlight active navigation link on scroll
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', isMatch);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
