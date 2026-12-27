// Subtle Rising 4-Point Stars Background
const starsCanvas = document.getElementById('starsCanvas');
if (starsCanvas) {
  const ctx = starsCanvas.getContext('2d');
  let w, h, stars = [];
  const STAR_COUNT = 50;

  function resize() {
    w = starsCanvas.width = window.innerWidth;
    h = starsCanvas.height = window.innerHeight;
  }

  function initStars() {
    stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2.5 + 1.2,
      speed: Math.random() * 0.3 + 0.1,
      alpha: Math.random() * 0.55 + 0.25,
      twinkle: Math.random() * 0.02 + 0.005
    }));
  }

  function drawStarShape(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
    ctx.beginPath();
    // 4-point star shape
    ctx.moveTo(0, -size * 1.8);
    ctx.quadraticCurveTo(0, 0, size * 1.8, 0);
    ctx.quadraticCurveTo(0, 0, 0, size * 1.8);
    ctx.quadraticCurveTo(0, 0, -size * 1.8, 0);
    ctx.quadraticCurveTo(0, 0, 0, -size * 1.8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawStars() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.y -= s.speed;
      s.alpha += Math.sin(Date.now() * s.twinkle) * 0.008;
      if (s.alpha < 0.15) s.alpha = 0.15;
      if (s.alpha > 0.85) s.alpha = 0.85;
      if (s.y < -10) {
        s.y = h + 10;
        s.x = Math.random() * w;
      }
      drawStarShape(s.x, s.y, s.size, s.alpha);
    }
    requestAnimationFrame(drawStars);
  }

  resize();
  initStars();
  drawStars();
  window.addEventListener('resize', () => { resize(); initStars(); });
}


// Handle missing profile.jpg gracefully
const profileImg = document.getElementById('profileImg');
const profileFallback = document.getElementById('profileFallback');
if (profileImg) {
  profileImg.addEventListener('error', () => {
    profileImg.style.display = 'none';
    if (profileFallback) profileFallback.style.display = 'flex';
  });
}




// Scroll Reveal Animations (guaranteed visible)
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.05 }
);
revealEls.forEach((el) => {
  observer.observe(el);
  setTimeout(() => el.classList.add('visible'), 120);
});

// Skills Page Logic
const skillsGrid = document.getElementById('skillsGrid');
const skillModal = document.getElementById('skillModal');
if (skillsGrid) {
  const icons = {
    radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><circle cx="12" cy="12" r="2"/></svg>',
    bug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M20 13h-4M4 13h4"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/></svg>'
  };

  const skillsData = [
    { name: 'Nmap', cat: 'security', icon: 'radar', desc: 'Network discovery, port scanning, service enumeration, and NSE scripting.' },
    { name: 'Burp Suite', cat: 'security', icon: 'bug', desc: 'Web application interception, request tampering, and vulnerability testing.' },
    { name: 'Netcat', cat: 'security', icon: 'terminal', desc: 'Raw TCP/UDP networking, banner grabbing, and reverse shell handling.' },
    { name: 'ffuf', cat: 'security', icon: 'zap', desc: 'Fast web fuzzing for hidden directories, parameters, and virtual hosts.' },
    { name: 'Wireshark', cat: 'security', icon: 'activity', desc: 'Deep packet inspection and network traffic analysis.' },
    { name: 'Kali Linux', cat: 'security', icon: 'shield', desc: 'Primary offensive security environment inside VMware Workstation.' },
    { name: 'Hack The Box', cat: 'security', icon: 'box', desc: 'Hands-on penetration testing labs and machine exploitation practice.' },
    { name: 'Packet Tracer', cat: 'security', icon: 'network', desc: 'Routing, switching, subnetting, and network topology simulation.' },
    { name: 'Python', cat: 'dev', icon: 'code', desc: 'Automation scripts, security tooling, AI search visualizers, and Tkinter apps.' },
    { name: 'JavaScript', cat: 'dev', icon: 'code', desc: 'Interactive web interfaces, Node.js APIs, and structured test suites.' },
    { name: 'React', cat: 'dev', icon: 'layers', desc: 'Component-driven frontend applications deployed on Vercel.' },
    { name: 'Node.js', cat: 'dev', icon: 'server', desc: 'Backend REST APIs using Express and relational database integration.' },
    { name: 'SQL / MySQL', cat: 'dev', icon: 'database', desc: 'Schema design, ER modeling, complex joins, and SQL Server administration.' },
    { name: 'Git & GitHub', cat: 'dev', icon: 'git', desc: 'Version control, repository workflows, and project publishing.' }
  ];

  function renderSkills(filter = 'all') {
    skillsGrid.innerHTML = '';
    skillsData
      .filter((s) => filter === 'all' || s.cat === filter)
      .forEach((skill) => {
        const isSec = skill.cat === 'security';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'skill-tile';
        btn.innerHTML = `
          <div class="skill-icon-box ${isSec ? 'sec' : 'dev'}">${icons[skill.icon]}</div>
          <div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-cat ${isSec ? 'accent-red' : 'accent-blue'}">${isSec ? 'SECURITY' : 'DEV'}</div>
          </div>
        `;
        btn.addEventListener('click', () => {
          const badge = document.getElementById('skillModalBadge');
          badge.textContent = isSec ? 'CYBERSECURITY / OFFENSIVE' : 'DEVELOPMENT / ENGINEERING';
          badge.className = `tag-pill ${isSec ? 'red' : 'blue'}`;
          document.getElementById('skillModalTitle').textContent = skill.name;
          document.getElementById('skillModalDesc').textContent = skill.desc;
          skillModal.classList.remove('hidden');
        });
        skillsGrid.appendChild(btn);
      });
  }

  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderSkills(tab.dataset.filter);
    });
  });

  document.getElementById('skillClose')?.addEventListener('click', () => skillModal.classList.add('hidden'));
  skillModal?.addEventListener('click', (e) => {
    if (e.target === skillModal) skillModal.classList.add('hidden');
  });

  renderSkills();
}

// Command Palette (Ctrl+K)
const cmdModal = document.getElementById('cmdModal');
const cmdBtn = document.getElementById('cmdBtn');
const cmdClose = document.getElementById('cmdClose');
const cmdSearch = document.getElementById('cmdSearch');
if (cmdModal) {
  const toggleCmd = (show) => {
    cmdModal.classList.toggle('hidden', !show);
    if (show && cmdSearch) setTimeout(() => cmdSearch.focus(), 50);
  };
  cmdBtn?.addEventListener('click', () => toggleCmd(true));
  cmdClose?.addEventListener('click', () => toggleCmd(false));
  cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) toggleCmd(false); });
  cmdSearch?.addEventListener('input', () => {
    const q = cmdSearch.value.toLowerCase();
    document.querySelectorAll('.cmd-link').forEach((link) => {
      link.style.display = link.textContent.toLowerCase().includes(q) ? 'block' : 'none';
    });
  });
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleCmd(cmdModal.classList.contains('hidden'));
    }
    if (e.key === 'Escape') {
      toggleCmd(false);
      skillModal?.classList.add('hidden');
    }
  });
}

// Interactive Terminal
const termInput = document.getElementById('termInput');
const termOutput = document.getElementById('termOutput');
if (termInput && termOutput) {
  const commands = {
    help: 'Available: whoami, projects, skills, clear',
    whoami: 'Abdulrahman Mohammed Nabawy — Red Teaming & Aspiring Penetration Tester.',
    projects: ['• EliteVo Co.', '• Maze Solver', '• CPU Scheduling Simulator', '• Student Management System & EduGuide'].join('\n'),
    skills: '• Offensive Security : Nmap, Burp Suite, ffuf, httpx, Kali Linux, HTB\n• Scripting & Web  : Python, Bash, Git, HTML/CSS\n→ Visit skills.html to inspect the full interactive arsenal.',
    contact:'• Email : abdo24681mn@gmail.com\n• WhatsApp : +201060123627\n→ Or visit contact.html to send a message directly.'
  };
  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = termInput.value.trim().toLowerCase();
      termInput.value = '';
      if (!val) return;
      if (val === 'clear') { termOutput.innerHTML = ''; return; }
      const p = document.createElement('p');
      p.innerHTML = `<span class="accent-red">$</span> ${val}`;
      termOutput.appendChild(p);
      const res = document.createElement('p');
      res.className = 'term-res';
      res.textContent = commands[val] || `Command not found: ${val}. Type 'help'.`;
      termOutput.appendChild(res);
      termOutput.scrollTop = termOutput.scrollHeight;
    }
  });
}


// Manual Scroll Controls for Certificate Rows
document.querySelectorAll('.cert-group').forEach(group => {
  const viewport = group.querySelector('.cert-track-viewport');
  const prev = group.querySelector('.prev-btn');
  const next = group.querySelector('.next-btn');
  if (!viewport || !prev || !next) return;

  const step = 368; // card width (350) + gap (18)
  prev.addEventListener('click', () => viewport.scrollBy({ left: -step, behavior: 'smooth' }));
  next.addEventListener('click', () => viewport.scrollBy({ left: step, behavior: 'smooth' }));
});

// Interactive Skills Page Filter & Inspector
const skillData = {
  nmap: { cat: 'SECURITY', title: 'Nmap', desc: 'Network discovery, port scanning, service version detection, and NSE scripting across lab subnets and Hack The Box machines.', ctx: 'NTI Penetration Testing (120 hrs) · Hack The Box Labs' },
  burp: { cat: 'SECURITY', title: 'Burp Suite', desc: 'HTTP/HTTPS request interception, repeater testing, parameter manipulation, and web vulnerability assessment.', ctx: 'Web App Security Labs · NTI Training' },
  ffuf: { cat: 'SECURITY', title: 'ffuf', desc: 'Fast web fuzzing for directory discovery, virtual host (vHost) enumeration, and subdomain testing.', ctx: 'Kali Linux Recon Workflows · Lab Enumeration' },
  wireshark: { cat: 'SECURITY', title: 'Wireshark', desc: 'Packet capture analysis, protocol inspection, and network traffic troubleshooting across TCP/IP layers.', ctx: 'CCNA Coursework · Network Analysis Labs' },
  netcat: { cat: 'SECURITY', title: 'Netcat', desc: 'TCP/UDP connection testing, banner grabbing, listeners, and lab shell handling.', ctx: 'Hack The Box · Offensive Security Practice' },
  htb: { cat: 'SECURITY', title: 'Hack The Box', desc: 'Hands-on Red Teaming and Capture The Flag practice covering enumeration, privilege escalation, and exploitation.', ctx: 'Ongoing Practical Lab Track' },
  kali: { cat: 'SYSTEMS & QA', title: 'Kali Linux', desc: 'Primary offensive security environment running inside VMware Workstation with OpenVPN for isolated lab connectivity.', ctx: 'Daily Lab Environment · Security Testing' },
  linux: { cat: 'SYSTEMS & QA', title: 'Linux (RH104)', desc: 'Command-line navigation, file system hierarchy, permissions management, and shell fundamentals.', ctx: 'Red Hat Training: RH104 · Ver. 9.1' },
  packet: { cat: 'SYSTEMS & QA', title: 'Packet Tracer', desc: 'Designing, configuring, and troubleshooting IPv4/IPv6 routed and switched network topologies.', ctx: 'Cisco CCNA: Introduction to Networks' },
  curl: { cat: 'SYSTEMS & QA', title: 'curl & smbclient', desc: 'Direct HTTP header inspection, status-code debugging, and SMB share enumeration from the terminal.', ctx: 'CLI Enumeration & Web Diagnostics' },
  istqb: { cat: 'SYSTEMS & QA', title: 'ISTQB & Selenium', desc: 'Structured test case design, defect reporting, and UI automation concepts following ISTQB V4.0 guidelines.', ctx: 'ITI Mahara-Tech Certifications · Software Testing Coursework' },
  python: { cat: 'DEVELOPMENT', title: 'Python', desc: 'Automation scripting, Telegram bots, GUI simulators (Tkinter/Pygame), and data visualization (Matplotlib/pandas).', ctx: 'Maze Solver · CPU Scheduling Simulator · Coursera Microsoft' },
  js: { cat: 'DEVELOPMENT', title: 'JavaScript', desc: 'Modular front-end logic, interactive DOM apps, algorithm visualizations, and Node.js testing suites.', ctx: 'Portfolio · EliteVo Co. · Web Maze Solver' },
  react: { cat: 'DEVELOPMENT', title: 'React & Vite', desc: 'Component-based web interfaces built and deployed quickly to Vercel with REST/SheetDB integrations.', ctx: 'EduGuide Web App' },
  node: { cat: 'DEVELOPMENT', title: 'Node.js & Express', desc: 'Backend API development, database routing, and automated unit, integration, and system tests.', ctx: 'EliteVo Co. Bilingual Full-Stack App' },
  sql: { cat: 'DEVELOPMENT', title: 'SQL / MySQL', desc: 'Relational schema design, ER diagrams, and analytical queries across MySQL, MariaDB, and SQL Server.', ctx: 'StudentManagementSystem · EliteVo Co.' },
  git: { cat: 'DEVELOPMENT', title: 'Git & GitHub', desc: 'Version control, branching, and publishing academic and personal projects cleanly to GitHub.', ctx: 'github.com/abdoD2 · All Portfolio Projects' }
};

const filterPills = document.querySelectorAll('.filter-pill');
const skillGroups = document.querySelectorAll('.skill-group');
const skillChips = document.querySelectorAll('.skill-chip');

filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    const target = pill.dataset.filter;

    skillGroups.forEach(group => {
      const match = target === 'all' || group.dataset.category === target;
      group.classList.toggle('is-hidden', !match);
    });
  });
});

skillChips.forEach(chip => {
  const showSkill = () => {
    const info = skillData[chip.dataset.skill];
    if (!info) return;
    skillChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    document.getElementById('inspCat').textContent = info.cat;
    document.getElementById('inspTitle').textContent = info.title;
    document.getElementById('inspDesc').textContent = info.desc;
    document.getElementById('inspContext').textContent = info.ctx;
  };
  chip.addEventListener('click', showSkill);
  chip.addEventListener('mouseenter', showSkill);
});
// Copy buttons & mailto form handler on Contact page
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const original = btn.textContent;
      btn.textContent = 'Copied';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 1500);
    } catch {
      btn.textContent = 'Failed';
    }
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const msg = document.getElementById('senderMsg').value.trim();

    const formattedText = `Hello Abdulrahman, I'm ${name} (${email}).\n\n${msg}`;
    const phone = '201060123627';
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(formattedText)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}

