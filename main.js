document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.navbar');
  const backTop = document.getElementById('backTop');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    backTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  document.getElementById('year').textContent = new Date().getFullYear();

  // Reveal sections as they enter the viewport.
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Count-up figures.
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target, target = Number(el.dataset.count || 0);
      let current = 0; const step = Math.max(1, Math.ceil(target / 28));
      const timer = setInterval(() => {
        current = Math.min(target, current + step); el.textContent = current + (target === 7 ? '+' : '');
        if (current >= target) clearInterval(timer);
      }, 35);
      obs.unobserve(el);
    });
  }, {threshold:0.7});
  document.querySelectorAll('.stat-number[data-count]').forEach(el => countObserver.observe(el));

  // Mobile navigation closes after a section link is selected.
  document.querySelectorAll('.navbar .nav-link').forEach(link => link.addEventListener('click', () => {
    const menu = document.getElementById('mainNav');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  // Build a WhatsApp enquiry from the contact form.
  document.getElementById('enquiryForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();
    const text = `Hello Balaji International,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AInterested in: ${encodeURIComponent(service)}%0AProject details: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/918807329509?text=${text}`, '_blank', 'noopener');
  });
});