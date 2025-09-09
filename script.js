/* script.js
   Controls dynamic UI: projects, blog, modal, contact, animations
   Edit the arrays below to add/remove projects or blog posts
*/

document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------
     Customize this block ONLY
     ------------------------- */
  const CONTACT_EMAIL = "kanumuri.seshu666@gmail.com"; // change if needed

  // Projects: id, title, tags (for filters), short, details, bullets, links, image
  const PROJECTS = [
    {
      id: "p-inv",
      title: "Inventory Management System",
      tags: ["java","aws"],
      short: "Full-stack inventory app with real-time product tracking and analytics.",
      details: "Built a scalable inventory management application that supports real-time updates, role-based access, and reporting.",
      bullets: [
        "Backend: Java, Spring Boot, REST APIs, JWT auth",
        "Frontend: React with a responsive dashboard",
        "DB: MongoDB for flexible product documents",
        "Infra: Docker, AWS ECS, CI/CD pipeline"
      ],
      links: [{label:"Repo",url:"https://github.com/your-github/inventory"}, {label:"Live",url:"#"}],
      image: ""
    },
    {
      id: "p-incident",
      title: "Incident Reporting System",
      tags: ["java","react"],
      short: "Internal reporting tool to manage incidents, SLA, and alerts.",
      details: "Designed the incident lifecycle and implemented features to create, triage, and escalate incidents with audit trails.",
      bullets: ["Event-driven with Kafka for notifications", "Spring Boot microservices", "React front-end with charts and filters"],
      links: [{label:"Case Study",url:"#"}]
    },
    {
      id: "p-ecom",
      title: "E-Commerce Microservices",
      tags: ["java","aws"],
      short: "Microservices based e-commerce backend with payments and inventory decoupled.",
      details: "Split monolith into services: catalog, checkout, orders. Added resiliency patterns and horizontal scaling.",
      bullets: ["API Gateway + JWT", "Redis caching", "Kubernetes for orchestration"],
      links: [{label:"Architecture",url:"#"}]
    }
  ];

  // Blog posts
  const BLOG = [
    { id:"b1", title:"Designing resilient microservices with Spring Boot", date:"2024-08-10", tags:["java","microservices"], excerpt:"Principles and patterns for stable microservices: circuit breakers, retries, idempotency." , content:"Full blog content goes here..." },
    { id:"b2", title:"From Monolith to Dockerized Services", date:"2024-05-02", tags:["devops","docker"], excerpt:"A practical migration story with key learnings on CI/CD and rollback strategies.", content:"Full blog content goes here..." }
  ];

  // Skills with a proficiency percent (0-100)
  const SKILLS = [
    { name:"Java / Spring Boot", pct:92 },
    { name:"React / Frontend", pct:80 },
    { name:"AWS (ECS, S3, RDS)", pct:82 },
    { name:"Docker & Kubernetes", pct:78 },
    { name:"Kafka & Event-driven", pct:72 },
    { name:"SQL / NoSQL", pct:80 }
  ];

  // Experience items (from resume)
  const TIMELINE_ITEMS = [
    {
      title: "Senior Full Stack Java Developer — Verizon, Irving, TX",
      date: "Dec 2024 – Present",
      body: `<ul>
        <li>Developed telecommunications network management applications using Java 11 and Spring Boot for real-time monitoring.</li>
        <li>Implemented 5G network service APIs using Spring REST and microservices.</li>
        <li>Built customer portals using Angular 12+ and React.js.</li>
        <li>Integrated OAuth2 authentication with KeyCloak for secure access.</li>
        <li>Utilized Apache Kafka for processing millions of call detail records.</li>
      </ul>`
    },
    {
      title: "Senior Full Stack Java Developer — Lowe's, Morrisville, NC",
      date: "Sep 2023 – Nov 2024",
      body: `<ul>
        <li>Developed e-commerce features with HTML5, CSS3, Bootstrap, AngularJS.</li>
        <li>Implemented Kafka messaging for order workflows.</li>
        <li>Applied Java Collections and multithreading for high concurrency.</li>
        <li>Deployed Spring Boot microservices with Jenkins pipelines.</li>
      </ul>`
    },
    {
      title: "Java Developer — Leica Biosystems, Richmond, IL",
      date: "Oct 2021 – Jul 2023",
      body: `<ul>
        <li>Developed patient management systems with HIPAA compliance.</li>
        <li>Built pharmacy apps with Spring Boot REST APIs.</li>
        <li>Implemented React.js patient portals with secure record access.</li>
      </ul>`
    },
    {
      title: "Java Developer — Comerica Bank, Hyderabad, India",
      date: "Jan 2020 – Sep 2021",
      body: `<ul>
        <li>Developed secure banking apps with Spring MVC & Boot.</li>
        <li>Built microservices for account and fraud detection.</li>
        <li>Created customer portals with React.js.</li>
      </ul>`
    },
    {
      title: "Java Developer — Tekion, Bengaluru, India",
      date: "Jan 2017 – Dec 2019",
      body: `<ul>
        <li>Developed vehicle telematics apps using Spring and J2EE.</li>
        <li>Built data processing for OBD-II streams.</li>
        <li>Designed dealer portals using HTML5, CSS3, jQuery.</li>
      </ul>`
    }
  ];
  /* -------------------------
     End customization block
     ------------------------- */

  // Generic DOM helpers
  const $ = (q,ctx=document) => ctx.querySelector(q);
  const $$ = (q,ctx=document) => Array.from(ctx.querySelectorAll(q));

  // Insert current year
  $('#year').textContent = new Date().getFullYear();

  // Email copy
  $('#copy-email').addEventListener('click', ()=> {
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(()=> showToast('Email copied to clipboard'));
  });
  $('#copy-email-2').addEventListener('click', ()=> {
    navigator.clipboard?.writeText(CONTACT_EMAIL).then(()=> showToast('Email copied to clipboard'));
  });

  // Footer mailto link
  $('#footer-email').href = `mailto:${CONTACT_EMAIL}`;

  // Render skills
  const skillsGrid = $('#skills-grid');
  SKILLS.forEach(s => {
    const el = document.createElement('div');
    el.className = 'skill';
    el.innerHTML = `<h4>${s.name}</h4><div class="meta">${s.pct}% proficiency</div><div class="progress" aria-hidden="true"><i style="width:0%"></i></div>`;
    skillsGrid.appendChild(el);
  });

  // Animate skill bars when in view
  const skillBars = $$('.skill .progress i');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e=> {
      if(e.isIntersecting){
        skillBars.forEach((b,i)=> {
          const pct = SKILLS[i].pct;
          b.style.width = pct + "%";
        });
        obs.disconnect();
      }
    });
  }, { threshold: 0.25 });
  obs.observe(skillsGrid);

  // Render projects
  const projectsGrid = $('#projects-grid');
  function renderProjects(filter='all'){
    projectsGrid.innerHTML = '';
    const list = PROJECTS.filter(p => filter==='all' || p.tags.includes(filter));
    list.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `<h3>${p.title}</h3><p>${p.short}</p>
        <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <div style="margin-top:.8rem; display:flex; gap:.6rem">
          <button class="btn outline open-project" data-id="${p.id}">Details</button>
        </div>`;
      projectsGrid.appendChild(card);
    });
    $$('.open-project', projectsGrid).forEach(b=>{
      b.addEventListener('click', (ev)=> openProjectModal(ev.target.dataset.id));
    });
  }
  renderProjects();

  // Filter buttons
  $$('.filter-btn').forEach(b=>{
    b.addEventListener('click', ()=> {
      $$('.filter-btn').forEach(x=>x.classList.remove('active'));
      b.classList.add('active');
      renderProjects(b.dataset.filter);
    });
  });

  // Modal handling
  const modal = $('#modal');
  const modalContent = $('#modal-content');
  const closeModal = () => {
    modal.setAttribute('aria-hidden','true');
    modalContent.innerHTML = '';
  };
  $('#modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e)=> { if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e)=> { if(e.key==='Escape') closeModal(); });

  function openProjectModal(id){
    const p = PROJECTS.find(x=>x.id===id);
    if(!p) return;
    modalContent.innerHTML = `
      <h3>${p.title}</h3>
      <p style="color:var(--muted)">${p.details}</p>
      <ul>${p.bullets.map(b=>`<li style="margin:.25rem 0">${b}</li>`).join('')}</ul>
      <div style="margin-top:1rem; display:flex; gap:.6rem">
        ${p.links.map(l => `<a class="btn outline" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('')}
      </div>
    `;
    modal.setAttribute('aria-hidden','false');
  }

  // === EXPERIENCE rendering (carousel) ===
  const experienceGrid = $('#experience-grid');
  function renderExperience() {
    experienceGrid.innerHTML = '';
    TIMELINE_ITEMS.forEach(it => {
      const card = document.createElement('article');
      card.className = 'experience-card';
      card.innerHTML = `
        <h4>${it.title}</h4>
        <div style="color:var(--muted);font-weight:600">${it.date}</div>
        <div style="margin-top:.6rem;color:var(--muted)">${it.body}</div>
      `;
      experienceGrid.appendChild(card);
    });
  }
  renderExperience();

  // Arrow navigation
  const scrollStep = 320;
  document.querySelector('.exp-nav.left').addEventListener('click', () => {
    experienceGrid.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });
  document.querySelector('.exp-nav.right').addEventListener('click', () => {
    experienceGrid.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });

  // BLOG rendering & search
  const blogList = $('#blog-list');
  function renderBlog(list= BLOG){
    blogList.innerHTML = '';
    list.forEach(p=>{
      const el = document.createElement('article');
      el.className = 'card';
      el.innerHTML = `<h3>${p.title}</h3><div style="color:var(--muted);font-weight:600">${p.date}</div><p style="margin-top:.5rem;color:var(--muted)">${p.excerpt}</p>
        <div style="margin-top:.6rem"><button class="btn outline open-post" data-id="${p.id}">Read</button></div>`;
      blogList.appendChild(el);
    });
    $$('.open-post', blogList).forEach(b => b.addEventListener('click', (ev)=> openPostModal(ev.target.dataset.id)));
  }
  renderBlog();

  function openPostModal(id){
    const p = BLOG.find(x=>x.id===id);
    modalContent.innerHTML = `<h3>${p.title}</h3><div style="color:var(--muted);font-weight:600">${p.date}</div><article style="margin-top:1rem;color:var(--muted)">${p.content}</article>`;
    modal.setAttribute('aria-hidden','false');
  }

  $('#blog-search').addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    if(!q) return renderBlog();
    const filtered = BLOG.filter(p => (p.title + ' ' + p.excerpt + ' ' + (p.tags||[]).join(' ')).toLowerCase().includes(q));
    renderBlog(filtered);
  });

  // CONTACT form
  $('#contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const formData = new FormData(f);
    const name = formData.get('name'), email=formData.get('email'), msg=formData.get('message');
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    showToast('Opened mail client. You can also copy the email from the footer.');
    f.reset();
  });

  $('#contact-mailto').addEventListener('click', ()=> {
    window.location.href = `mailto:${CONTACT_EMAIL}`;
  });

  // small helper toast
  function showToast(msg){
    const t = document.createElement('div');
    t.style.position='fixed'; t.style.bottom='26px'; t.style.right='26px';
    t.style.padding='10px 14px'; t.style.background='rgba(0,0,0,0.7)'; t.style.color='white';
    t.style.borderRadius='8px'; t.style.zIndex=200;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=> t.remove(), 2600);
  }

  /* NAV highlight on scroll */
  const navLinks = $$('.nav-links a');
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href')));
  window.addEventListener('scroll', ()=> {
    const top = window.scrollY + 120;
    sections.forEach((s,i)=>{
      if(!s) return;
      if(top >= s.offsetTop && top < s.offsetTop + s.offsetHeight){
        navLinks.forEach(x=>x.classList.remove('active'));
        navLinks[i].classList.add('active');
      }
    });
  });

  /* BACKGROUND canvas particle */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  function resizeCanvas(){ canvas.width = innerWidth; canvas.height = innerHeight; }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches === false){
    for(let i=0;i<70;i++){
      particles.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        r: Math.random()*1.8+0.4,
        vx: (Math.random()-0.5)*0.3,
        vy: (Math.random()-0.5)*0.3,
        hue: Math.random()*360
      });
    }
    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach(p=>{
        p.x += p.vx; p.y += p.vy;
        if(p.x<0) p.x = canvas.width;
        if(p.x>canvas.width) p.x=0;
        if(p.y<0) p.y = canvas.height;
        if(p.y>canvas.height) p.y=0;
        ctx.beginPath();
        const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*8);
        g.addColorStop(0, `hsla(${p.hue},90%,60%,0.09)`);
        g.addColorStop(1, `rgba(0,0,0,0)`);
        ctx.fillStyle = g;
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
});
