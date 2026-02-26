// ═══════════════════════════════════════════════
//  ARVIWE - Main JavaScript
// ═══════════════════════════════════════════════

// ── Navbar scroll effect ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ── Mobile menu ──
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ── Fade in on scroll ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ═══════════════════════════════════════════════
//  SUPABASE DATA LOADING
// ═══════════════════════════════════════════════

// ── Load Services from Supabase ──
async function loadServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  try {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('sort_order');

    if (error || !data || data.length === 0) return; // keep static HTML if no data

    grid.innerHTML = data.map(s => `
      <div class="service-card fade-in">
        <div class="service-icon">${s.icon || '⚙️'}</div>
        <h3>${s.title}</h3>
        <p>${s.description || ''}</p>
      </div>
    `).join('');

    // Re-observe new elements
    grid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  } catch (e) {
    // Silently fall back to static HTML
  }
}

// ── Load Projects from Supabase ──
async function loadProjects() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_active', true)
      .order('sort_order');

    if (error || !data || data.length === 0) return; // keep static HTML if no data

    grid.innerHTML = data.map(p => `
      <div class="portfolio-item fade-in">
        <div class="portfolio-placeholder">${p.icon || '🌐'}</div>
        <div class="portfolio-overlay">
          <span>${p.title}</span>
          <small>${p.description || ''}</small>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  } catch (e) {
    // Silently fall back to static HTML
  }
}

// ── Contact Form Submit ──
async function sendForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('.btn-submit');

  btn.textContent = 'جارٍ الإرسال...';
  btn.disabled = true;

  const payload = {
    name:    form.name.value,
    email:   form.email.value,
    phone:   form.phone.value || null,
    service: form.service.value || null,
    message: form.message.value || null,
  };

  try {
    const { error } = await supabase.from('contacts').insert([payload]);

    if (error) throw error;

    btn.style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';
    form.reset();
  } catch (err) {
    btn.textContent = 'حدث خطأ، حاول مجدداً';
    btn.disabled = false;
    console.error('Form error:', err.message);
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  loadServices();
  loadProjects();
});
