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
//  TRANSLATIONS (i18n)
// ═══════════════════════════════════════════════

const i18n = {
  ar: {
    'nav-about': 'من نحن', 'nav-services': 'خدماتنا',
    'nav-process': 'كيف نعمل', 'nav-portfolio': 'أعمالنا', 'nav-contact': 'تواصل معنا',
    'hero-badge': 'نبني المستقبل الرقمي اليوم',
    'hero-title': 'نحوّل أفكارك إلى<br/><span class="highlight">حلول رقمية</span> تفوق توقعاتك',
    'hero-sub': 'نقدّم خدمات الأتمتة والذكاء الاصطناعي وتطوير الأعمال الرقمية بأعلى جودة واحترافية',
    'hero-btn1': 'شاهد أعمالنا', 'hero-btn2': 'تواصل معنا',
    'stat-projects': 'مشروع منجز', 'stat-clients': 'عميل راضٍ',
    'stat-years': 'سنوات خبرة', 'stat-satisfaction': 'رضا العملاء',
    'about-tag': 'من نحن',
    'about-title': 'شركة <span>ARVIWE</span><br/>للحلول الرقمية',
    'about-sub': 'نحن فريق متخصص في بناء حلول الأتمتة والذكاء الاصطناعي للأفراد والشركات. نؤمن بأن التقنية يجب أن تخدم الإنسان وتوفّر وقته وجهده، لذلك نصمم حلولاً ذكية تعمل بدلاً عنك.',
    'feat-1': 'أتمتة المهام المتكررة بالذكاء الاصطناعي',
    'feat-2': 'بناء Workflows متكاملة مع جميع المنصات',
    'feat-3': 'تطوير بوتات وأدوات مخصصة لاحتياجاتك',
    'feat-4': 'دعم فني مستمر بعد التسليم',
    'feat-5': 'أسعار تنافسية وشفافية كاملة',
    'card-ai': 'ذكاء اصطناعي', 'card-ai-sub': 'نستخدم أحدث نماذج الـ AI لأتمتة عملياتك',
    'card-speed': 'سرعة التنفيذ', 'card-speed-sub': 'نسلّم مشاريعك في أقصر وقت ممكن',
    'card-trust': 'موثوقية عالية', 'card-trust-sub': 'حلول مستقرة وآمنة تعمل على مدار الساعة',
    'card-results': 'نتائج قابلة للقياس', 'card-results-sub': 'نضمن تحسّن ملموس في كفاءة أعمالك',
    'services-tag': 'خدماتنا',
    'services-title': 'كل ما تحتاجه في <span>مكان واحد</span>',
    'services-sub': 'نقدّم باقة متكاملة من الخدمات الرقمية لمساعدتك على النمو',
    'process-tag': 'كيف نعمل',
    'process-title': 'أربع خطوات <span>للنجاح</span>',
    'process-sub': 'منهجية واضحة وشفافة تضمن تسليم مشروعك بأعلى جودة',
    'step1-num': '١', 'step1-title': 'الاجتماع الأولي',
    'step1-sub': 'نفهم متطلباتك وأهدافك بعمق ونضع خطة عمل واضحة مع تسعير شفاف',
    'step2-num': '٢', 'step2-title': 'التصميم والتخطيط',
    'step2-sub': 'نصمم الحل المثالي ونعرضه عليك للمراجعة والموافقة قبل البدء بالتنفيذ',
    'step3-num': '٣', 'step3-title': 'التطوير والبناء',
    'step3-sub': 'ننفذ الحل باحترافية مع تحديثات دورية وتواصل مستمر طوال مرحلة البناء',
    'step4-num': '٤', 'step4-title': 'التسليم والدعم',
    'step4-sub': 'نسلّم المشروع مع تدريب كامل ودعم فني مستمر لضمان أفضل النتائج',
    'portfolio-tag': 'أعمالنا',
    'portfolio-title': 'مشاريع <span>نفتخر بها</span>',
    'portfolio-sub': 'نماذج من مشاريعنا المنجزة لعملاء من مختلف القطاعات',
    'portfolio-cta': 'ابدأ مشروعك معنا',
    'contact-tag': 'تواصل معنا',
    'contact-title': 'لنبني <span>مشروعك</span> معاً',
    'contact-sub': 'تواصل معنا الآن وسنرد عليك خلال 24 ساعة',
    'contact-loc-title': 'الموقع', 'contact-loc-val': 'المملكة العربية السعودية',
    'contact-hours-title': 'أوقات العمل', 'contact-hours-val': 'الأحد – الخميس، ٩ صباحاً – ٦ مساءً',
    'contact-follow': 'تابعنا',
    'form-name': 'الاسم الكامل', 'form-phone': 'رقم الجوال',
    'form-email': 'البريد الإلكتروني', 'form-service': 'الخدمة المطلوبة',
    'form-msg': 'تفاصيل المشروع', 'form-submit': 'إرسال الطلب ←',
    'form-success': '✅ تم إرسال طلبك! سنتواصل معك قريباً',
    'svc-ph': 'اختر الخدمة...', 'svc-1': 'أتمتة الأعمال',
    'svc-2': 'حلول الذكاء الاصطناعي', 'svc-3': 'تطوير المواقع',
    'svc-4': 'أتمتة التسويق', 'svc-5': 'ربط الأنظمة', 'svc-6': 'أخرى',
    'footer-rights': '© 2025 ARVIWE. جميع الحقوق محفوظة.',
    'footer-made': 'صُنع بـ ❤️ في المملكة العربية السعودية',
  },
  en: {
    'nav-about': 'About', 'nav-services': 'Services',
    'nav-process': 'How We Work', 'nav-portfolio': 'Portfolio', 'nav-contact': 'Contact Us',
    'hero-badge': 'Building the digital future today',
    'hero-title': 'We transform your ideas into<br/><span class="highlight">digital solutions</span> beyond your expectations',
    'hero-sub': 'We provide automation, AI, and digital business development services with the highest quality and professionalism',
    'hero-btn1': 'View Our Work', 'hero-btn2': 'Contact Us',
    'stat-projects': 'Projects Done', 'stat-clients': 'Happy Clients',
    'stat-years': 'Years Experience', 'stat-satisfaction': 'Client Satisfaction',
    'about-tag': 'About Us',
    'about-title': '<span>ARVIWE</span><br/>Digital Solutions',
    'about-sub': 'We are a specialized team building automation and AI solutions for individuals and businesses. We believe technology should serve people and save their time, so we design smart solutions that work for you.',
    'feat-1': 'Automate repetitive tasks with AI',
    'feat-2': 'Build integrated Workflows with all platforms',
    'feat-3': 'Develop custom bots and tools for your needs',
    'feat-4': 'Continuous technical support after delivery',
    'feat-5': 'Competitive prices and full transparency',
    'card-ai': 'Artificial Intelligence', 'card-ai-sub': 'We use the latest AI models to automate your processes',
    'card-speed': 'Fast Execution', 'card-speed-sub': 'We deliver your projects in the shortest time possible',
    'card-trust': 'High Reliability', 'card-trust-sub': 'Stable and secure solutions working around the clock',
    'card-results': 'Measurable Results', 'card-results-sub': 'We guarantee tangible improvement in your business efficiency',
    'services-tag': 'Our Services',
    'services-title': 'Everything you need in <span>one place</span>',
    'services-sub': 'We offer a comprehensive package of digital services to help you grow',
    'process-tag': 'How We Work',
    'process-title': 'Four Steps to <span>Success</span>',
    'process-sub': 'A clear and transparent methodology that ensures delivery of your project with the highest quality',
    'step1-num': '1', 'step1-title': 'Initial Meeting',
    'step1-sub': 'We deeply understand your requirements and goals and create a clear work plan with transparent pricing',
    'step2-num': '2', 'step2-title': 'Design & Planning',
    'step2-sub': 'We design the optimal solution and present it for your review and approval before starting implementation',
    'step3-num': '3', 'step3-title': 'Development & Build',
    'step3-sub': 'We implement the solution professionally with regular updates and continuous communication throughout the build phase',
    'step4-num': '4', 'step4-title': 'Delivery & Support',
    'step4-sub': 'We deliver the project with full training and continuous technical support to ensure the best results',
    'portfolio-tag': 'Our Work',
    'portfolio-title': 'Projects We\'re <span>Proud Of</span>',
    'portfolio-sub': 'Samples of our completed projects for clients from various sectors',
    'portfolio-cta': 'Start Your Project With Us',
    'contact-tag': 'Contact Us',
    'contact-title': 'Let\'s Build <span>Your Project</span> Together',
    'contact-sub': 'Contact us now and we\'ll get back to you within 24 hours',
    'contact-loc-title': 'Location', 'contact-loc-val': 'Saudi Arabia',
    'contact-hours-title': 'Working Hours', 'contact-hours-val': 'Sun – Thu, 9 AM – 6 PM',
    'contact-follow': 'Follow Us',
    'form-name': 'Full Name', 'form-phone': 'Phone Number',
    'form-email': 'Email Address', 'form-service': 'Required Service',
    'form-msg': 'Project Details', 'form-submit': 'Send Request →',
    'form-success': '✅ Your request has been sent! We\'ll contact you soon',
    'svc-ph': 'Choose a service...', 'svc-1': 'Business Automation',
    'svc-2': 'AI Solutions', 'svc-3': 'Web Development',
    'svc-4': 'Marketing Automation', 'svc-5': 'System Integration', 'svc-6': 'Other',
    'footer-rights': '© 2025 ARVIWE. All rights reserved.',
    'footer-made': 'Made with ❤️ in Saudi Arabia',
  }
};

let currentLang = localStorage.getItem('lang') || 'ar';

function setLang(lang) {
  const t = i18n[lang];
  // Text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  // HTML elements (contain spans)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  // Direction & lang
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langLabel').textContent = lang === 'ar' ? 'EN' : 'AR';
  localStorage.setItem('lang', lang);
  currentLang = lang;
}

function toggleLang() {
  setLang(currentLang === 'ar' ? 'en' : 'ar');
}

// ═══════════════════════════════════════════════
//  SUPABASE DATA LOADING
// ═══════════════════════════════════════════════

// ── Load Stats from Supabase (real-time) ──
async function loadStats() {
  try {
    const { data } = await supabase
      .from('site_settings')
      .select('key, value')
      .in('key', ['projects_count', 'clients_count', 'years_exp', 'satisfaction']);

    if (!data) return;
    data.forEach(item => {
      if (item.key === 'projects_count')
        document.getElementById('statProjects').textContent = item.value;
      if (item.key === 'clients_count')
        document.getElementById('statClients').textContent = item.value;
      if (item.key === 'years_exp')
        document.getElementById('statYears').textContent = item.value;
      if (item.key === 'satisfaction')
        document.getElementById('statSatisfaction').textContent = item.value;
    });
  } catch (e) { /* keep static defaults */ }
}

// ── Load Services from Supabase ──
async function loadServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  try {
    const { data, error } = await supabase
      .from('services').select('*').eq('is_active', true).order('sort_order');
    if (error || !data || data.length === 0) return;
    grid.innerHTML = data.map(s => `
      <div class="service-card fade-in">
        <div class="service-icon">${s.icon || '⚙️'}</div>
        <h3>${s.title}</h3>
        <p>${s.description || ''}</p>
      </div>`).join('');
    grid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  } catch (e) {}
}

// ── Load Projects from Supabase ──
async function loadProjects() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  try {
    const { data, error } = await supabase
      .from('projects').select('*').eq('is_active', true).order('sort_order');
    if (error || !data || data.length === 0) return;
    grid.innerHTML = data.map(p => `
      <div class="portfolio-item fade-in">
        <div class="portfolio-placeholder">${p.icon || '🌐'}</div>
        <div class="portfolio-overlay">
          <span>${p.title}</span>
          <small>${p.description || ''}</small>
        </div>
      </div>`).join('');
    grid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  } catch (e) {}
}

// ── Contact Form Submit ──
async function sendForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('.btn-submit');
  btn.textContent = currentLang === 'ar' ? 'جارٍ الإرسال...' : 'Sending...';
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
    btn.textContent = currentLang === 'ar' ? 'حدث خطأ، حاول مجدداً' : 'Error, please try again';
    btn.disabled = false;
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Apply saved language
  if (currentLang !== 'ar') setLang(currentLang);
  loadStats();
  loadServices();
  loadProjects();
});
