document.getElementById('year').textContent = new Date().getFullYear();

  // Scroll reveal com IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Destacar link ativo na nav durante scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const scrollSpy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--text)';
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => scrollSpy.observe(s));

  // Substituir avatar por foto se existir
  const avatarImg = document.querySelector('.avatar img');
  if (avatarImg) {
    avatarImg.onload = () => {
      avatarImg.style.display = 'block';
      document.getElementById('avatar-initials').style.display = 'none';
    };
  }