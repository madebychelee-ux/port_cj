document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initNavScrollEffect();
  drawLock();
  initParallax();
});

function initScrollAnimations() {
  const elements = document.querySelectorAll(
    '.philosophy, .project-card, .about__header, .about__content'
  );

  elements.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 100);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

function initNavScrollEffect() {
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 80) {
      nav.style.borderBottom = '1px solid rgba(0,0,0,0.06)';
    } else {
      nav.style.borderBottom = 'none';
    }
    lastScroll = currentScroll;
  }, { passive: true });
}

function initParallax() {
  const hero = document.querySelector('.hero__lock-wrapper');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const rate = scrolled * 0.15;
    hero.style.transform = `translateY(${rate}px)`;
  }, { passive: true });
}

function drawLock() {
  const canvas = document.getElementById('lockCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2 + 30;

  let frame = 0;
  const accentColor = '#00d4ff';

  function render() {
    ctx.clearRect(0, 0, w, h);
    frame++;

    const time = frame * 0.02;

    drawShackle(ctx, cx, cy, time);
    drawBody(ctx, cx, cy, time);
    drawKeyhole(ctx, cx, cy + 20, time);
    drawMechanism(ctx, cx, cy, time);
    drawWireframe(ctx, cx, cy, time);
    drawParticles(ctx, w, h, time);

    requestAnimationFrame(render);
  }

  function drawShackle(ctx, cx, cy, t) {
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.6 + Math.sin(t) * 0.1;

    const shackleW = 80;
    const shackleH = 100;
    const topY = cy - 110;

    ctx.beginPath();
    ctx.moveTo(cx - shackleW / 2, cy - 40);
    ctx.lineTo(cx - shackleW / 2, topY + 30);
    ctx.quadraticCurveTo(cx - shackleW / 2, topY, cx - shackleW / 2 + 30, topY);

    const openOffset = 15 + Math.sin(t * 0.5) * 5;
    ctx.lineTo(cx + shackleW / 2 - 30, topY - openOffset);
    ctx.quadraticCurveTo(cx + shackleW / 2, topY - openOffset, cx + shackleW / 2, topY + 30 - openOffset);
    ctx.lineTo(cx + shackleW / 2, cy - 60);
    ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const t2 = i / 8;
      const x = cx - shackleW / 2 + t2 * shackleW;
      const y = topY + Math.sin(t2 * Math.PI) * -20 - (t2 > 0.5 ? openOffset * (t2 - 0.5) * 2 : 0);
      ctx.beginPath();
      ctx.arc(x, y + 10, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.3 + Math.sin(t + i) * 0.2;
      ctx.fill();
    }

    ctx.restore();
  }

  function drawBody(ctx, cx, cy, t) {
    ctx.save();
    const bw = 180;
    const bh = 120;
    const bx = cx - bw / 2;
    const by = cy - 40;

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1;

    const perspective = 20;
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bw, by);
    ctx.lineTo(bx + bw + perspective, by - perspective);
    ctx.lineTo(bx + perspective, by - perspective);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(bx + bw, by);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw + perspective, by + bh - perspective);
    ctx.lineTo(bx + bw + perspective, by - perspective);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = 0.08;
    ctx.fillRect(bx, by, bw, bh);

    ctx.globalAlpha = 0.5 + Math.sin(t) * 0.1;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + perspective, by - perspective);
    ctx.lineTo(bx + bw + perspective, by - perspective);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bx + bw, by);
    ctx.lineTo(bx + bw + perspective, by - perspective);
    ctx.lineTo(bx + bw + perspective, by + bh - perspective);
    ctx.lineTo(bx + bw, by + bh);
    ctx.stroke();

    const gridLines = 6;
    ctx.globalAlpha = 0.12;
    for (let i = 1; i < gridLines; i++) {
      const gx = bx + (bw / gridLines) * i;
      ctx.beginPath();
      ctx.moveTo(gx, by);
      ctx.lineTo(gx, by + bh);
      ctx.stroke();
    }
    for (let i = 1; i < 4; i++) {
      const gy = by + (bh / 4) * i;
      ctx.beginPath();
      ctx.moveTo(bx, gy);
      ctx.lineTo(bx + bw, gy);
      ctx.stroke();
    }

    ctx.globalAlpha = 0.4;
    const screws = [
      [bx + 15, by + 15],
      [bx + bw - 15, by + 15],
      [bx + 15, by + bh - 15],
      [bx + bw - 15, by + bh - 15],
    ];
    screws.forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(sx - 3, sy);
      ctx.lineTo(sx + 3, sy);
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawKeyhole(ctx, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.7;

    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.moveTo(cx - 7, cy + 8);
    ctx.lineTo(cx + 7, cy + 8);
    ctx.lineTo(cx + 4, cy + 30);
    ctx.lineTo(cx - 4, cy + 30);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3 + Math.sin(t * 2) * 0.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 0.15 + Math.sin(t * 2 + 1) * 0.1;
    ctx.beginPath();
    ctx.arc(cx, cy, 25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  function drawMechanism(ctx, cx, cy, t) {
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 0.8;

    const springs = [
      { x: cx - 55, y: cy - 10, h: 50, phase: 0 },
      { x: cx - 25, y: cy - 5, h: 55, phase: 1 },
      { x: cx + 25, y: cy - 8, h: 48, phase: 2 },
      { x: cx + 55, y: cy - 12, h: 52, phase: 0.5 },
    ];

    springs.forEach((spring) => {
      ctx.globalAlpha = 0.3 + Math.sin(t + spring.phase) * 0.15;
      const coils = 6;
      const amplitude = 8;
      const compress = Math.sin(t * 0.8 + spring.phase) * 3;

      ctx.beginPath();
      for (let i = 0; i <= coils * 10; i++) {
        const progress = i / (coils * 10);
        const sx = spring.x + Math.sin(progress * coils * Math.PI * 2) * amplitude;
        const sy = spring.y + progress * (spring.h + compress);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      ctx.globalAlpha = 0.2;
      ctx.beginPath();
      ctx.arc(spring.x, spring.y - 3, 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(spring.x, spring.y + spring.h + compress + 3, 3, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.globalAlpha = 0.15;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 70, cy + 50);
    ctx.lineTo(cx + 70, cy + 50);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.restore();
  }

  function drawWireframe(ctx, cx, cy, t) {
    ctx.save();
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 0.4;
    ctx.globalAlpha = 0.08;

    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + t * 0.1;
      const r1 = 100;
      const r2 = 130;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1 * 0.5);
      ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2 * 0.5);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawParticles(ctx, w, h, t) {
    ctx.save();
    ctx.fillStyle = accentColor;

    for (let i = 0; i < 20; i++) {
      const seed = i * 137.508;
      const x = ((Math.sin(seed) * 0.5 + 0.5) * w * 0.6) + w * 0.2;
      const y = ((Math.cos(seed * 0.7) * 0.5 + 0.5) * h * 0.6) + h * 0.2;
      const drift = Math.sin(t + seed) * 15;
      const size = 1 + Math.sin(t * 0.5 + i) * 0.5;
      ctx.globalAlpha = 0.1 + Math.sin(t + i * 0.5) * 0.08;
      ctx.beginPath();
      ctx.arc(x + drift, y + Math.cos(t * 0.3 + i) * 10, size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  render();
}
