
import { gsap } from 'gsap';

export function createUniverse(container) {
  if (!container) throw new Error('Universe container not found');

  const root = document.createElement('section');
  root.className = 'universe-scene';

  root.innerHTML = `
    <canvas class="universe-canvas"></canvas>

    <div class="universe-nebula"></div>

    <div class="universe-content">
      <div class="universe-eyebrow">A PLACE BEYOND THE STARS</div>

      <h1 class="universe-title">Our Universe</h1>

      <p class="universe-subtitle">
        بعض التواريخ بتفضل منوّرة مهما عدى عليها وقت...
      </p>

      <div class="universe-date">
        <span>06</span>
        <i>·</i>
        <span>08</span>
        <i>·</i>
        <span>2023</span>
      </div>

      <div class="universe-constellation">
        <svg viewBox="0 0 500 260" aria-label="خريطة نجوم تفاعلية">
          <g class="constellation-lines">
            <path d="M80 180 L155 80 L245 125 L330 45 L420 150 L350 205 L245 125"/>
            <path d="M155 80 L180 220 L245 125"/>
            <path d="M330 45 L350 205"/>
          </g>

          <g class="constellation-stars">
            <circle cx="80" cy="180" r="5"/>
            <circle cx="155" cy="80" r="7"/>
            <circle cx="245" cy="125" r="9"/>
            <circle cx="330" cy="45" r="6"/>
            <circle cx="420" cy="150" r="5"/>
            <circle cx="350" cy="205" r="6"/>
            <circle cx="180" cy="220" r="4"/>
          </g>
        </svg>
      </div>

      <p class="universe-caption">
        ومن هنا بدأت حكاية تستحق أن تبقى في السماء.
      </p>

      <button class="universe-secret">
        اكتشفي السر <span>✦</span>
      </button>

      <div class="universe-reveal">
        <div class="reveal-star">✦</div>
        <p class="reveal-message">
          اكتب هنا رسالتك الأخيرة...
        </p>
        <span class="reveal-signature">— من عالمك الخاص</span>
      </div>
    </div>
  `;

  container.appendChild(root);

  const style = document.createElement('style');
  style.textContent = `
    .universe-scene {
      position: absolute;
      inset: 0;
      overflow: hidden;
      background: #050916;
      color: #f5ede8;
      font-family: 'Cairo', sans-serif;
      direction: rtl;
      isolation: isolate;
    }

    .universe-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: -2;
    }

    .universe-nebula {
      position: absolute;
      inset: -20%;
      z-index: -1;
      pointer-events: none;
      background:
        radial-gradient(ellipse at 25% 35%, #26345c55, transparent 45%),
        radial-gradient(ellipse at 75% 65%, #8b426333, transparent 40%),
        radial-gradient(ellipse at 50% 50%, #182b4b44, transparent 60%);
      filter: blur(35px);
      animation: universeNebula 16s ease-in-out infinite alternate;
    }

    @keyframes universeNebula {
      from { transform: scale(1) rotate(0deg); }
      to { transform: scale(1.12) rotate(7deg); }
    }

    .universe-content {
      position: relative;
      z-index: 2;
      width: min(900px, 92%);
      min-height: 100%;
      margin: auto;
      padding: 65px 15px 45px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .universe-eyebrow {
      color: #d9b878;
      font-family: Montserrat, sans-serif;
      font-size: 10px;
      letter-spacing: 5px;
      opacity: 0;
    }

    .universe-title {
      margin: 20px 0 12px;
      font-family: Montserrat, sans-serif;
      font-size: clamp(38px, 7vw, 76px);
      font-weight: 400;
      letter-spacing: 2px;
      color: #f8eee8;
      text-shadow: 0 0 35px #d9b87833;
      opacity: 0;
    }

    .universe-subtitle {
      color: #c8c5d0;
      font-size: 14px;
      opacity: 0;
    }

    .universe-date {
      display: flex;
      align-items: center;
      gap: 18px;
      margin-top: 32px;
      color: #e9c98d;
      font-family: Montserrat, sans-serif;
      font-size: clamp(22px, 4vw, 34px);
      letter-spacing: 5px;
      opacity: 0;
    }

    .universe-date i {
      font-style: normal;
      color: #9b7894;
    }

    .universe-constellation {
      width: min(500px, 90%);
      margin: 25px auto 10px;
      filter: drop-shadow(0 0 12px #d9b87866);
      opacity: 0;
    }

    .universe-constellation svg {
      width: 100%;
      overflow: visible;
    }

    .constellation-lines path {
      fill: none;
      stroke: #d9b878;
      stroke-width: 1;
      stroke-dasharray: 400;
      stroke-dashoffset: 400;
    }

    .constellation-stars circle {
      fill: #fff1cb;
      filter: drop-shadow(0 0 7px #e9c98d);
      transform-box: fill-box;
      transform-origin: center;
      animation: constellationPulse 2.5s ease-in-out infinite alternate;
    }

    .constellation-stars circle:nth-child(even) {
      animation-delay: .7s;
    }

    @keyframes constellationPulse {
      from { opacity: .5; transform: scale(.75); }
      to { opacity: 1; transform: scale(1.25); }
    }

    .universe-caption {
      margin-top: 10px;
      color: #c7bdc5;
      font-size: 14px;
      opacity: 0;
    }

    .universe-secret {
      margin-top: 35px;
      padding: 13px 30px;
      border: 1px solid #d9b87888;
      border-radius: 40px;
      background: #d9b8780d;
      color: #e9c98d;
      font-family: inherit;
      font-size: 14px;
      cursor: pointer;
      transition: .35s ease;
      opacity: 0;
    }

    .universe-secret:hover {
      background: #d9b87820;
      box-shadow: 0 0 30px #d9b87822;
      transform: translateY(-3px);
    }

    .universe-secret span {
      margin-right: 8px;
    }

    .universe-reveal {
      max-width: 520px;
      margin-top: 28px;
      padding: 25px;
      border-top: 1px solid #d9b87855;
      opacity: 0;
      visibility: hidden;
      transform: translateY(15px);
    }

    .reveal-star {
      color: #e9c98d;
      font-size: 26px;
      margin-bottom: 12px;
    }

    .reveal-message {
      color: #f5ede8;
      font-size: 17px;
      line-height: 2.2;
    }

    .reveal-signature {
      display: block;
      margin-top: 15px;
      color: #d9b878;
      font-size: 12px;
    }

    @media (max-width: 600px) {
      .universe-content { padding-top: 75px; }
      .universe-subtitle, .universe-caption { font-size: 12px; }
      .universe-constellation { margin-top: 40px; }
      .universe-reveal { padding: 18px 8px; }
    }
  `;

  document.head.appendChild(style);

  const canvas = root.querySelector('.universe-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let stars = [];
  let animationFrame;
  let started = false;
  let disposed = false;

  function resize() {
    const rect = root.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = Array.from(
      { length: Math.min(260, Math.floor(width * height / 4500)) },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + .3,
        alpha: Math.random() * .65 + .2,
        speed: Math.random() * .012 + .003,
        phase: Math.random() * Math.PI * 2
      })
    );
  }

  function draw(time = 0) {
    if (disposed) return;

    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
      const alpha = star.alpha + Math.sin(time * star.speed + star.phase) * .25;

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 239, 205, ${Math.max(.08, alpha)})`;
      ctx.fill();
    });

    animationFrame = requestAnimationFrame(draw);
  }

  resize();

  window.addEventListener('resize', resize);

  function enter() {
    if (started || disposed) return;
    started = true;

    const tl = gsap.timeline();

    tl.to(root.querySelector('.universe-eyebrow'), {
      opacity: 1,
      duration: 1
    })
    .to(root.querySelector('.universe-title'), {
      opacity: 1,
      y: -5,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=.4')
    .to(root.querySelector('.universe-subtitle'), {
      opacity: 1,
      duration: 1
    }, '-=.6')
    .to(root.querySelector('.universe-date'), {
      opacity: 1,
      duration: 1.2
    }, '-=.4')
    .to(root.querySelector('.universe-constellation'), {
      opacity: 1,
      duration: 1.2
    }, '-=.3')
    .to(root.querySelectorAll('.constellation-lines path'), {
      strokeDashoffset: 0,
      duration: 2,
      stagger: .25,
      ease: 'power2.inOut'
    }, '-=.8')
    .to(root.querySelector('.universe-caption'), {
      opacity: 1,
      duration: 1
    }, '-=.5')
    .to(root.querySelector('.universe-secret'), {
      opacity: 1,
      duration: 1
    }, '-=.4');

    draw();
  }

  const secretButton = root.querySelector('.universe-secret');
  const reveal = root.querySelector('.universe-reveal');

  function revealSecret() {
    secretButton.disabled = true;

    gsap.to(reveal, {
      autoAlpha: 1,
      y: 0,
      duration: 1.3,
      ease: 'power3.out'
    });

    gsap.to(secretButton, {
      opacity: 0,
      duration: .4,
      onComplete: () => secretButton.remove()
    });
  }

  secretButton.addEventListener('click', revealSecret);

  function dispose() {
    if (disposed) return;
    disposed = true;

    cancelAnimationFrame(animationFrame);
    window.removeEventListener('resize', resize);
    secretButton.removeEventListener('click', revealSecret);

    gsap.killTweensOf(root);
    gsap.killTweensOf(root.querySelectorAll('*'));

    root.remove();
    style.remove();
  }

  return {
    enter,
    dispose
  };
}
