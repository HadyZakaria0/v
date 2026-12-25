
import { gsap } from 'gsap';

export function createFinalSecret(container) {
  if (!container) throw new Error('Final Secret container not found');

  const root = document.createElement('section');
  root.className = 'final-secret-scene';

  root.innerHTML = `
    <div class="final-stars"></div>
    <div class="final-glow"></div>

    <main class="final-content">
      <span class="final-eyebrow">THE LAST CHAPTER</span>

      <h1 class="final-title">One Last Secret</h1>

      <p class="final-subtitle">
        قبل ما الرحلة تنتهي... فيه حاجة لسه مستنياكي.
      </p>

      <div class="secret-box-area">
        <div class="secret-aura"></div>

        <button class="secret-box" aria-label="افتحي الصندوق">
          <div class="box-light"></div>

          <div class="box-lid">
            <span class="box-star">✦</span>
          </div>

          <div class="box-body">
            <span class="box-lock">✧</span>
          </div>
        </button>
      </div>

      <p class="final-hint">اضغطي على الصندوق لاكتشاف السر</p>

      <div class="final-message">
        <div class="message-star">✦</div>

        <h2>وهنا تبدأ الحكاية من جديد</h2>

        <p>
          اكتب هنا رسالتك الأخيرة...
          خلي الكلمات دي تعبر عن اللي حابب تقوله.
        </p>

        <span class="message-signature">06 · 08 · 2023</span>
      </div>

      <div class="final-footer">MADE OF MEMORIES & STARDUST</div>
    </main>
  `;

  container.appendChild(root);

  const style = document.createElement('style');

  style.textContent = `
    .final-secret-scene {
      position: absolute;
      inset: 0;
      min-height: 100%;
      overflow-x: hidden;
      overflow-y: auto;
      background: #050916;
      color: #f5ede8;
      direction: rtl;
      font-family: 'Cairo', sans-serif;
      isolation: isolate;
    }

    .final-stars {
      position: fixed;
      inset: 0;
      pointer-events: none;
      background-image:
        radial-gradient(1px 1px at 10% 20%, #fff 99%, transparent),
        radial-gradient(1px 1px at 75% 15%, #e9c98d 99%, transparent),
        radial-gradient(2px 2px at 45% 65%, #fff 99%, transparent),
        radial-gradient(1px 1px at 85% 80%, #fff 99%, transparent),
        radial-gradient(1px 1px at 25% 85%, #e9c98d 99%, transparent);
      background-size: 190px 190px;
      opacity: .65;
      animation: finalStarDrift 45s linear infinite;
      z-index: -1;
    }

    @keyframes finalStarDrift {
      to { transform: translateY(-190px); }
    }

    .final-glow {
      position: fixed;
      inset: -20%;
      z-index: -2;
      pointer-events: none;
      background:
        radial-gradient(ellipse at 50% 55%, #9a567033, transparent 35%),
        radial-gradient(ellipse at 20% 20%, #344c7a33, transparent 45%);
      filter: blur(45px);
    }

    .final-content {
      width: min(850px, 92%);
      min-height: 100%;
      margin: auto;
      padding: 65px 15px 35px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }

    .final-eyebrow {
      color: #e9c98d;
      font-family: Montserrat, sans-serif;
      font-size: 10px;
      letter-spacing: 5px;
      opacity: 0;
    }

    .final-title {
      margin: 20px 0 10px;
      font-family: Montserrat, sans-serif;
      font-size: clamp(36px, 7vw, 70px);
      font-weight: 400;
      letter-spacing: 1px;
      text-shadow: 0 0 35px #d98fa833;
      opacity: 0;
    }

    .final-subtitle {
      color: #c7bdc5;
      font-size: 14px;
      opacity: 0;
    }

    .secret-box-area {
      position: relative;
      width: 240px;
      height: 230px;
      display: grid;
      place-items: center;
      margin-top: 35px;
      opacity: 0;
    }

    .secret-aura {
      position: absolute;
      width: 175px;
      height: 175px;
      border-radius: 50%;
      background: #d98fa8;
      filter: blur(70px);
      opacity: .32;
      animation: auraPulse 3s ease-in-out infinite alternate;
    }

    @keyframes auraPulse {
      to { transform: scale(1.45); opacity: .55; }
    }

    .secret-box {
      position: relative;
      width: 155px;
      height: 145px;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;
      filter: drop-shadow(0 15px 25px #0008);
      animation: boxFloat 3.5s ease-in-out infinite;
    }

    @keyframes boxFloat {
      50% { transform: translateY(-12px); }
    }

    .box-body {
      position: absolute;
      bottom: 0;
      left: 10px;
      width: 135px;
      height: 95px;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, #9d617d, #603c65 60%, #392b52);
      border: 1px solid #e9c98d99;
      border-radius: 3px 3px 10px 10px;
      box-shadow: inset 0 0 25px #f5ede822;
    }

    .box-body::before {
      content: '';
      position: absolute;
      width: 15px;
      height: 100%;
      background: linear-gradient(90deg, #e9c98d, #b98b54);
      opacity: .85;
    }

    .box-lid {
      position: absolute;
      z-index: 2;
      left: 2px;
      top: 24px;
      width: 151px;
      height: 35px;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, #e9c98d, #a87a49);
      border: 1px solid #f7e3b6;
      border-radius: 5px;
      box-shadow: inset 0 -5px 10px #76502e55;
      transform-origin: 10% 100%;
      transition: filter .4s;
    }

    .box-star {
      color: #fff4d8;
      font-size: 21px;
      text-shadow: 0 0 12px white;
    }

    .box-lock {
      color: #f3d9a4;
      font-size: 30px;
      text-shadow: 0 0 15px #e9c98d;
    }

    .box-light {
      position: absolute;
      z-index: -1;
      top: 30px;
      left: 50%;
      width: 90px;
      height: 90px;
      transform: translateX(-50%);
      border-radius: 50%;
      background: #fff2c9;
      filter: blur(45px);
      opacity: .15;
    }

    .secret-box:hover .box-lid {
      filter: brightness(1.2);
    }

    .final-hint {
      margin-top: 15px;
      color: #d9b878;
      font-size: 12px;
      opacity: 0;
      letter-spacing: 1px;
    }

    .final-message {
      width: min(540px, 95%);
      margin-top: 25px;
      padding: 25px 20px;
      border-top: 1px solid #e9c98d55;
      opacity: 0;
      visibility: hidden;
    }

    .message-star {
      color: #e9c98d;
      font-size: 30px;
      margin-bottom: 12px;
    }

    .final-message h2 {
      color: #f5ede8;
      font-weight: 400;
      font-size: clamp(20px, 4vw, 27px);
      margin: 0 0 18px;
    }

    .final-message p {
      color: #d5cbd2;
      font-size: 15px;
      line-height: 2.2;
      white-space: pre-line;
    }

    .message-signature {
      display: block;
      margin-top: 20px;
      color: #e9c98d;
      font-family: Montserrat, sans-serif;
      font-size: 11px;
      letter-spacing: 3px;
    }

    .final-footer {
      margin-top: auto;
      padding-top: 40px;
      color: #827b91;
      font-family: Montserrat, sans-serif;
      font-size: 9px;
      letter-spacing: 4px;
      opacity: 0;
    }

    @media (max-width: 600px) {
      .final-content { padding-top: 75px; }
      .final-subtitle { font-size: 12px; }
      .secret-box-area { margin-top: 20px; }
      .final-message p { font-size: 14px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .final-stars,
      .secret-aura,
      .secret-box {
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);

  const box = root.querySelector('.secret-box');
  const lid = root.querySelector('.box-lid');
  const message = root.querySelector('.final-message');
  const hint = root.querySelector('.final-hint');

  let started = false;
  let opened = false;
  let disposed = false;

  function enter() {
    if (started || disposed) return;
    started = true;

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to(root.querySelector('.final-eyebrow'), {
        opacity: 1,
        duration: 1
      })
      .to(root.querySelector('.final-title'), {
        opacity: 1,
        y: -5,
        duration: 1.2
      }, '-=.5')
      .to(root.querySelector('.final-subtitle'), {
        opacity: 1,
        duration: 1
      }, '-=.6')
      .to(root.querySelector('.secret-box-area'), {
        opacity: 1,
        duration: 1.3
      }, '-=.3')
      .to(hint, {
        opacity: 1,
        duration: 1
      }, '-=.5')
      .to(root.querySelector('.final-footer'), {
        opacity: 1,
        duration: 1
      }, '-=.5');
  }

  function openBox() {
    if (opened || disposed) return;
    opened = true;

    box.disabled = true;
    gsap.killTweensOf(box);

    gsap.timeline({
      defaults: { ease: 'power3.inOut' }
    })
      .to(box, {
        scale: 1.08,
        duration: .4
      })
      .to(lid, {
        y: -55,
        x: -22,
        rotation: -35,
        duration: 1.1,
        ease: 'back.out(1.5)'
      })
      .to(root.querySelector('.box-light'), {
        opacity: 1,
        scale: 2.5,
        duration: .8
      }, '-=.6')
      .to(hint, {
        opacity: 0,
        duration: .4
      }, '-=1')
      .to(message, {
        autoAlpha: 1,
        y: -5,
        duration: 1.5,
        ease: 'power3.out'
      }, '-=.1')
      .to(box, {
        opacity: .45,
        scale: .85,
        duration: .8
      }, '-=1');
  }

  box.addEventListener('click', openBox);

  function dispose() {
    if (disposed) return;
    disposed = true;

    box.removeEventListener('click', openBox);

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
