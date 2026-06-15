// Intersection Observer for fade-in animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Particle cursor trail
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:0.4;';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

  const particles = [];
  let mx = -100, my = -100;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function spawnParticle() {
    particles.push({ x: mx, y: my, vx: (Math.random()-0.5)*1.5, vy: (Math.random()-0.5)*1.5 - 0.5, life: 1, size: Math.random()*3+1 });
  }
  let fc = 0;
  function loop() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    fc++;
    if (fc % 3 === 0) spawnParticle();
    for (let i = particles.length-1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.life -= 0.025;
      if (p.life <= 0) { particles.splice(i,1); continue; }
      ctx.globalAlpha = p.life * 0.6;
      ctx.fillStyle = p.life > 0.5 ? '#d4f700' : '#f0ff60';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();

  // Nav active state
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    navLinks.forEach(a => {
      a.style.color = a.getAttribute('href') === '#'+current ? 'var(--accent)' : '';
    });
  });

  // Submit button feedback
  document.querySelector('.btn-submit').addEventListener('click', function() {
    this.textContent = 'Message Sent ✓';
    this.style.background = 'linear-gradient(135deg, #d4f700, #a8c900)';
    setTimeout(() => {
      this.textContent = 'Send Message →';
      this.style.background = '';
    }, 3000);
  });