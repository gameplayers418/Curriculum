/* script.js — theme toggle, nav behavior, smooth scroll, active section highlight, contact form handling */
(function(){
  'use strict';

  // Elements
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id], main > section');
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const brandNameEl = document.getElementById('brand-name');
  const heroHeadingEl = document.getElementById('hero-heading');
  const heroBadgeEl = document.getElementById('hero-badge');
  const heroSubheadEl = document.querySelector('.subhead');
  const downloadCvEl = document.getElementById('download-cv');
  const ctaGithubEl = document.getElementById('cta-github');
  const aboutParaEl = document.getElementById('about-para');
  const aboutHighlightsEl = document.getElementById('about-highlights');
  const detailLocationEl = document.getElementById('detail-location');
  const detailAvailabilityEl = document.getElementById('detail-availability');
  const contactEmailEl = document.getElementById('contact-email');
  const skillsGridEl = document.getElementById('skills-grid');
  const projectsGridEl = document.getElementById('projects-grid');
  const timelineEl = document.querySelector('.timeline');

  // Apply initial theme from localStorage (default: light)
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme === 'dark') document.body.classList.add('dark');
  updateThemeIcon();

  // Theme toggle
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const nowDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', nowDark ? 'dark' : 'light');
    updateThemeIcon();
  });

  function updateThemeIcon(){
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    themeToggle.setAttribute('aria-pressed', isDark);
  }

  // Mobile nav toggle
  if(navToggle){
    navToggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open);
    });
  }

  // Smooth scroll behavior (links already use anchor + CSS scroll-behavior)
  // Add small offset for sticky nav when navigating programmatically
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Close mobile nav when a link is clicked
      if(navList.classList.contains('open')){
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Active section highlighting using IntersectionObserver
  const ioOptions = { root: null, rootMargin: '-35% 0px -35% 0px', threshold: 0 };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      if(!id) return;
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if(entry.isIntersecting){
        navLinks.forEach(l => l.classList.remove('active'));
        if(link) link.classList.add('active');
      }
    });
  }, ioOptions);

  sections.forEach(s => observer.observe(s));

  // Contact form handling (no backend): validate and show success message
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')?.trim();
      const email = data.get('email')?.trim();
      const message = data.get('message')?.trim();

      if(!name || !email || !message){
        formStatus.textContent = 'Please complete all fields before sending.';
        return;
      }

      // Here you would hook into your backend or a service like Formspree
      formStatus.textContent = 'Thanks — your message has been prepared (no backend configured).';
      form.reset();
    });
  }

  // Small finishing touches
  // Insert current year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Load centralized config and populate site content
  async function loadConfig(){
    try{
      const res = await fetch('config.json', {cache: 'no-store'});
      if(!res.ok) throw new Error('Could not load config.json');
      const cfg = await res.json();

      // Site header
      if(brandNameEl && cfg.site.name) brandNameEl.textContent = cfg.site.name;
      if(heroHeadingEl && cfg.site.title) heroHeadingEl.textContent = cfg.site.title;
      if(heroBadgeEl && cfg.site.badge) heroBadgeEl.textContent = cfg.site.badge;
      if(heroSubheadEl && cfg.site.subhead) heroSubheadEl.textContent = cfg.site.subhead;
      if(downloadCvEl && cfg.site.resume) downloadCvEl.setAttribute('href', cfg.site.resume);
      if(ctaGithubEl && cfg.site.github) ctaGithubEl.setAttribute('href', cfg.site.github);

      // About
      if(aboutParaEl && cfg.about.paragraph) aboutParaEl.textContent = cfg.about.paragraph;
      if(aboutHighlightsEl && Array.isArray(cfg.about.highlights)){
        aboutHighlightsEl.innerHTML = '';
        cfg.about.highlights.forEach(h => {
          const li = document.createElement('li'); li.textContent = h; aboutHighlightsEl.appendChild(li);
        });
      }
      if(detailLocationEl && cfg.about.location) detailLocationEl.textContent = cfg.about.location;
      if(detailAvailabilityEl && cfg.about.availability) detailAvailabilityEl.textContent = cfg.about.availability;
      if(contactEmailEl && cfg.site.email){ contactEmailEl.textContent = cfg.site.email; contactEmailEl.setAttribute('href', 'mailto:'+cfg.site.email); }

      // Skills
      if(skillsGridEl && Array.isArray(cfg.skills)){
        skillsGridEl.innerHTML = '';
        cfg.skills.forEach(group => {
          const g = document.createElement('div'); g.className = 'skill-group';
          const h3 = document.createElement('h3'); h3.textContent = group.category; g.appendChild(h3);
          const badges = document.createElement('div'); badges.className = 'badges';
          group.items.forEach(item => {
            const span = document.createElement('span'); span.className = 'badge-pill';
            // create inline svg circle with initials
            const svg = document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('viewBox','0 0 24 24'); svg.classList.add('skill-svg');
            const circle = document.createElementNS('http://www.w3.org/2000/svg','circle'); circle.setAttribute('cx','12'); circle.setAttribute('cy','12'); circle.setAttribute('r','10'); circle.setAttribute('fill', item.color || 'var(--accent)');
            const text = document.createElementNS('http://www.w3.org/2000/svg','text'); text.setAttribute('x','12'); text.setAttribute('y','16'); text.setAttribute('text-anchor','middle'); text.setAttribute('font-family','Inter, Arial'); text.setAttribute('font-size','9'); text.setAttribute('fill', item.textColor || '#111');
            text.textContent = item.abbr || item.name.slice(0,2);
            svg.appendChild(circle); svg.appendChild(text);
            span.appendChild(svg);
            const txt = document.createTextNode(item.name);
            span.appendChild(txt);
            badges.appendChild(span);
          });
          g.appendChild(badges);
          skillsGridEl.appendChild(g);
        });
      }

      // Projects
      if(projectsGridEl && Array.isArray(cfg.projects)){
        projectsGridEl.innerHTML = '';
        cfg.projects.forEach(p => {
          const art = document.createElement('article'); art.className = 'project-card';
          const media = document.createElement('div'); media.className = 'project-media'; media.setAttribute('role','img'); media.setAttribute('aria-label', p.name+' image');
          const img = document.createElement('img'); img.className = 'project-image'; img.setAttribute('alt', p.name + ' screenshot'); img.setAttribute('src', p.image || '');
          media.appendChild(img);
          const body = document.createElement('div'); body.className = 'project-body';
          const h3 = document.createElement('h3'); h3.className = 'project-title'; h3.textContent = p.name;
          const desc = document.createElement('p'); desc.className = 'project-desc'; desc.textContent = p.desc;
          const meta = document.createElement('div'); meta.className = 'project-meta'; meta.textContent = 'Tech: ' + (p.tech || '');
          const ctas = document.createElement('div'); ctas.className = 'project-ctas';
          const codeBtn = document.createElement('a'); codeBtn.className = 'btn small'; codeBtn.setAttribute('href', p.code || '#'); codeBtn.setAttribute('target','_blank'); codeBtn.setAttribute('rel','noopener noreferrer'); codeBtn.textContent = 'View Code';
          const liveBtn = document.createElement('a'); liveBtn.className = 'btn small'; liveBtn.setAttribute('href', p.demo || '#'); liveBtn.setAttribute('target','_blank'); liveBtn.setAttribute('rel','noopener noreferrer'); liveBtn.textContent = 'Live Demo';
          ctas.appendChild(codeBtn); ctas.appendChild(liveBtn);
          body.appendChild(h3); body.appendChild(desc); body.appendChild(meta); body.appendChild(ctas);
          art.appendChild(media); art.appendChild(body);
          projectsGridEl.appendChild(art);
        });
      }

      // Experience
      if(timelineEl && Array.isArray(cfg.experience)){
        timelineEl.innerHTML = '';
        cfg.experience.forEach(exp => {
          const art = document.createElement('article'); art.className = 'exp-card';
          const header = document.createElement('header');
          const h3 = document.createElement('h3'); h3.textContent = `${exp.role} — ${exp.company}`;
          const meta = document.createElement('p'); meta.className = 'meta'; meta.textContent = `${exp.start} — ${exp.end} · ${exp.location}`;
          header.appendChild(h3); header.appendChild(meta);
          const ul = document.createElement('ul');
          exp.bullets.forEach(b => { const li = document.createElement('li'); li.textContent = b; ul.appendChild(li); });
          art.appendChild(header); art.appendChild(ul);
          timelineEl.appendChild(art);
        });
      }

    }catch(err){
      console.warn('Config load failed:', err);
    }
  }

  // Start loading config (non-blocking)
  loadConfig();

})();
