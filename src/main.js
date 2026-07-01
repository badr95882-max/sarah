import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import VanillaTilt from 'vanilla-tilt';
import Typed from 'typed.js';

gsap.registerPlugin(ScrollTrigger);

// 1. Smooth Scrolling (Lenis)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
  if (cursor) gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
  if (follower) gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
});

const interactiveElements = document.querySelectorAll('a, button, .service-card, .project-card, .glass-card, .skill-item');
interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) cursor.classList.add('hover');
    if (follower) gsap.to(follower, { scale: 1.5, opacity: 0.5, duration: 0.3 });
  });
  el.addEventListener('mouseleave', () => {
    if (cursor) cursor.classList.remove('hover');
    if (follower) gsap.to(follower, { scale: 1, opacity: 1, duration: 0.3 });
  });
});

// 3. Dark/Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle?.querySelector('i');

themeToggle?.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  if (body.classList.contains('dark-mode')) {
    icon?.classList.remove('bx-moon');
    icon?.classList.add('bx-sun');
  } else {
    icon?.classList.remove('bx-sun');
    icon?.classList.add('bx-moon');
  }
});

// 4. Loading Screen
window.addEventListener('load', () => {
  const tl = gsap.timeline();
  
  tl.to('.progress', { width: '100%', duration: 1.5, ease: 'power2.inOut' })
    .to('.loader-content', { opacity: 0, duration: 0.5 })
    .to('.loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' })
    .from('.hero .greeting', { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
    .from('.hero .name', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
    .from('.hero .role', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
    .from('.hero .description', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
    .from('.hero-btns', { y: 20, opacity: 0, duration: 0.8 }, "-=0.6")
    .from('.social-links a', { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.6")
    .from('.profile-image-wrapper', { scale: 0.5, opacity: 0, duration: 1, ease: 'back.out(1.7)' }, "-=1");
});

// 5. Typing Animation (Typed.js) - initialized in language toggle section below

// 6. Vanilla Tilt for Projects
VanillaTilt.init(document.querySelectorAll(".project-card"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.3,
});

// 7. Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
});

// 8. Scroll Animations (GSAP ScrollTrigger)
// About Stats Counter
const stats = document.querySelectorAll('.counter');
stats.forEach(stat => {
  ScrollTrigger.create({
    trigger: stat,
    start: "top 80%",
    onEnter: () => {
      const target = +stat.getAttribute('data-target');
      gsap.to(stat, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power1.inOut"
      });
    },
    once: true
  });
});

// Reveal Animations
gsap.utils.toArray('.section-title').forEach(title => {
  gsap.from(title, {
    scrollTrigger: { trigger: title, start: "top 80%" },
    y: 30, opacity: 0, duration: 1
  });
});

gsap.utils.toArray('.service-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: '.services-grid', start: "top 75%" },
    y: 50, opacity: 0, duration: 0.8, delay: i * 0.1
  });
});

gsap.utils.toArray('.skill-category').forEach((cat, i) => {
  gsap.from(cat, {
    scrollTrigger: { trigger: cat, start: "top 85%" },
    x: -50, opacity: 0, duration: 0.8
  });
});

gsap.utils.toArray('.project-card').forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: '.projects-grid', start: "top 75%" },
    y: 50, opacity: 0, duration: 1, delay: i * 0.2
  });
});

// 9. Chatbot Logic
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotMessages = document.getElementById('chatbot-messages');
const faqBtns = document.querySelectorAll('.faq-btn');

chatbotToggle?.addEventListener('click', () => {
  chatbotWindow?.classList.add('active');
  const notificationDot = chatbotToggle.querySelector('.notification-dot');
  if (notificationDot) notificationDot.style.display = 'none';
});

chatbotClose?.addEventListener('click', () => {
  chatbotWindow?.classList.remove('active');
});

faqBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const question = btn.innerText;
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const answer = btn.getAttribute(`data-answer-${currentLang === 'ar' ? 'ar' : 'en'}`) || btn.getAttribute('data-answer');
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-message';
    userMsg.innerText = question;
    chatbotMessages?.appendChild(userMsg);
    
    // Scroll to bottom
    if (chatbotMessages) chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    // Simulate delay for bot answer
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'message bot-message';
      botMsg.innerText = answer;
      chatbotMessages?.appendChild(botMsg);
      if (chatbotMessages) chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }, 600);
  });
});

// 10. Language Toggle (Arabic / English)
const translations = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_hire: 'Hire Me',
    hero_greeting: 'Hello, I am',
    hero_role_prefix: 'I am a ',
    hero_desc: '"I design and develop modern websites and applications that combine high performance, modern design, and excellent user experience."',
    hero_btn_projects: 'View Projects',
    hero_btn_hire: 'Hire Me',
    about_title: 'About <span>Me</span>',
    about_philosophy: 'My Philosophy',
    about_desc: 'As a Full Stack Developer with over 4 years of experience, I believe in crafting digital experiences that are not just functional, but emotionally engaging. I specialize in merging high-performance backend logic with stunning, interactive frontend designs.',
    stat_years: 'Years Experience',
    stat_projects: 'Projects Completed',
    stat_clients: 'Happy Clients',
    card_clean: 'Clean Code',
    card_clean_desc: 'Writing scalable, maintainable, and efficient code.',
    card_design: 'Modern Design',
    card_design_desc: 'Pixel-perfect, premium aesthetics.',
    services_title: 'My <span>Services</span>',
    srv_frontend: 'Frontend Development',
    srv_frontend_desc: 'Creating beautiful, responsive, and animated user interfaces using modern web technologies.',
    srv_backend: 'Backend Development',
    srv_backend_desc: 'Building robust APIs, databases, and server-side logic to power complex applications.',
    srv_fullstack: 'Full Stack Development',
    srv_fullstack_desc: 'End-to-end development covering both client and server sides seamlessly.',
    srv_responsive: 'Responsive Websites',
    srv_responsive_desc: 'Ensuring your website looks and works perfectly on all devices and screen sizes.',
    srv_api: 'API Integration',
    srv_api_desc: "Connecting third-party services and APIs to extend your application's capabilities.",
    srv_perf: 'Performance Optimization',
    srv_perf_desc: 'Speeding up your website for better SEO and user experience.',
    skills_title: 'My <span>Skills</span>',
    skills_frontend: 'Frontend',
    skills_backend: 'Backend & DB',
    skills_tools: 'Tools & Soft Skills',
    skill_problem: 'Problem Solving',
    skill_teamwork: 'Teamwork',
    skill_time: 'Time Management',
    projects_title: 'Featured <span>Projects</span>',
    proj1_title: 'E-Commerce Dashboard',
    proj1_desc: 'A full-stack admin panel with real-time analytics, user management, and seamless payments integration.',
    proj2_title: 'SaaS Landing Page',
    proj2_desc: 'High-converting, extremely fast, and animated landing page for a modern software product.',
    proj3_title: 'Educational Platform',
    proj3_desc: 'Interactive platform for students with video streaming, quizzes, and progress tracking.',
    proj_live: 'Live Demo',
    footer_text: 'Designed and built by Sarah El Banna.',
    footer_copy: '&copy; 2026 Sarah El Banna. All rights reserved.',
    chatbot_name: 'Smart Assistant ✨',
    chatbot_subtitle: 'How can I help you?',
    chatbot_welcome: "Hello! I'm Sarah's Smart Assistant. How can I help you today? Choose one of the FAQs below:",
    faq1_q: 'What services do you offer?',
    faq2_q: 'How many years of experience do you have?',
    faq3_q: 'How can I contact you for work?',
    whatsapp_text: 'Contact Me',
    loading_text: 'Loading Experience...',
    typed_strings: ['Frontend Developer.', 'Backend Developer.', 'Full Stack Developer.', 'Web Application Engineer.', 'UI Developer.'],
  },
  ar: {
    nav_home: 'الرئيسية',
    nav_about: 'عني',
    nav_services: 'الخدمات',
    nav_skills: 'المهارات',
    nav_projects: 'المشاريع',
    nav_hire: 'وظفني',
    hero_greeting: 'مرحباً، أنا',
    hero_role_prefix: 'أنا ',
    hero_desc: '"أقوم بتصميم وتطوير مواقع ويب وتطبيقات حديثة تجمع بين الأداء العالي، التصميم العصري، وتجربة المستخدم الممتازة."',
    hero_btn_projects: 'عرض المشاريع',
    hero_btn_hire: 'وظفني',
    about_title: 'نبذة <span>عني</span>',
    about_philosophy: 'فلسفتي',
    about_desc: 'بصفتي مطورة Full Stack بخبرة تزيد عن 4 سنوات، أؤمن بصناعة تجارب رقمية ليست وظيفية فحسب، بل جذابة عاطفياً. أتخصص في دمج منطق الخادم عالي الأداء مع تصاميم واجهات أمامية مذهلة وتفاعلية.',
    stat_years: 'سنوات الخبرة',
    stat_projects: 'مشاريع مكتملة',
    stat_clients: 'عملاء سعداء',
    card_clean: 'كود نظيف',
    card_clean_desc: 'كتابة كود قابل للتطوير والصيانة وعالي الكفاءة.',
    card_design: 'تصميم عصري',
    card_design_desc: 'تصاميم دقيقة البيكسل وفاخرة.',
    services_title: '<span>خدماتي</span>',
    srv_frontend: 'تطوير الواجهة الأمامية',
    srv_frontend_desc: 'إنشاء واجهات مستخدم جميلة ومتجاوبة ومتحركة باستخدام أحدث تقنيات الويب.',
    srv_backend: 'تطوير الخلفية',
    srv_backend_desc: 'بناء واجهات برمجية قوية وقواعد بيانات ومنطق خادم لتشغيل التطبيقات المعقدة.',
    srv_fullstack: 'تطوير Full Stack',
    srv_fullstack_desc: 'تطوير شامل يغطي جانبي العميل والخادم بسلاسة.',
    srv_responsive: 'مواقع متجاوبة',
    srv_responsive_desc: 'ضمان أن موقعك يبدو ويعمل بشكل مثالي على جميع الأجهزة وأحجام الشاشات.',
    srv_api: 'تكامل API',
    srv_api_desc: 'ربط خدمات وواجهات برمجية خارجية لتوسيع قدرات تطبيقك.',
    srv_perf: 'تحسين الأداء',
    srv_perf_desc: 'تسريع موقعك لتحسين SEO وتجربة المستخدم.',
    skills_title: '<span>مهاراتي</span>',
    skills_frontend: 'الواجهة الأمامية',
    skills_backend: 'الخلفية وقواعد البيانات',
    skills_tools: 'الأدوات والمهارات الشخصية',
    skill_problem: 'حل المشكلات',
    skill_teamwork: 'العمل الجماعي',
    skill_time: 'إدارة الوقت',
    projects_title: 'المشاريع <span>المميزة</span>',
    proj1_title: 'لوحة تحكم متجر إلكتروني',
    proj1_desc: 'لوحة إدارة Full Stack مع تحليلات فورية وإدارة مستخدمين وتكامل سلس للمدفوعات.',
    proj2_title: 'صفحة هبوط SaaS',
    proj2_desc: 'صفحة هبوط سريعة ومتحركة وعالية التحويل لمنتج برمجي حديث.',
    proj3_title: 'منصة تعليمية',
    proj3_desc: 'منصة تفاعلية للطلاب مع بث الفيديو والاختبارات وتتبع التقدم.',
    proj_live: 'معاينة مباشرة',
    footer_text: 'تم التصميم والبناء بواسطة Sarah El Banna.',
    footer_copy: '&copy; 2026 Sarah El Banna. جميع الحقوق محفوظة.',
    chatbot_name: 'المساعد الذكي ✨',
    chatbot_subtitle: 'كيف يمكنني مساعدتك؟',
    chatbot_welcome: 'مرحباً! أنا المساعد الذكي لـ Sarah. كيف يمكنني مساعدتك اليوم؟ اختر أحد الأسئلة الشائعة أدناه:',
    faq1_q: 'ما هي الخدمات التي تقدمينها؟',
    faq2_q: 'كم عدد سنوات خبرتك؟',
    faq3_q: 'كيف يمكنني التواصل معك للعمل؟',
    whatsapp_text: 'تواصل معي',
    loading_text: 'جاري التحميل...',
    typed_strings: ['مطورة واجهات أمامية.', 'مطورة خلفية.', 'مطورة Full Stack.', 'مهندسة تطبيقات ويب.', 'مطورة واجهات مستخدم.'],
  }
};

let currentLang = 'en';
let typedInstance = null;

const langToggle = document.getElementById('lang-toggle');

function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  
  // Update all elements with data-lang-key
  document.querySelectorAll('[data-lang-key]').forEach(el => {
    const key = el.getAttribute('data-lang-key');
    if (t[key] !== undefined) {
      // Some keys have HTML (like section titles with <span>)
      if (t[key].includes('<span>')) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Update hero_btn_hire to keep the icon
  const hireBtnHero = document.querySelector('[data-lang-key="hero_btn_hire"]');
  if (hireBtnHero) {
    hireBtnHero.innerHTML = `${t.hero_btn_hire} <i class='bx bx-right-arrow-alt'></i>`;
  }

  // Update WhatsApp text
  const waText = document.querySelector('.whatsapp-text');
  if (waText) waText.textContent = t.whatsapp_text;
  
  // Update FAQ data-answer attributes based on language
  document.querySelectorAll('.faq-btn').forEach(btn => {
    const answerKey = `data-answer-${lang}`;
    const answer = btn.getAttribute(answerKey);
    if (answer) {
      btn.setAttribute('data-answer', answer);
    }
  });

  // Update direction (RTL for Arabic, LTR for English)
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
  
  // Update chatbot window direction
  const chatWin = document.getElementById('chatbot-window');
  if (chatWin) chatWin.setAttribute('dir', 'rtl');
  
  // Update lang toggle button text
  if (langToggle) langToggle.textContent = lang === 'ar' ? 'EN' : 'AR';

  // Re-initialize Typed.js with new strings
  if (typedInstance) {
    typedInstance.destroy();
  }
  typedInstance = new Typed('.typed-text', {
    strings: t.typed_strings,
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true
  });
}

langToggle?.addEventListener('click', () => {
  const newLang = currentLang === 'en' ? 'ar' : 'en';
  setLanguage(newLang);
});

// Initialize with English
typedInstance = new Typed('.typed-text', {
  strings: translations.en.typed_strings,
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  loop: true
});
