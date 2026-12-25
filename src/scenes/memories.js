
import { gsap } from 'gsap';

export function createMemories(container) {
  if (!container) throw new Error('Memories container not found');

  const memories = [
    {
      image: import.meta.env.BASE_URL + 'images/memories/memory-01.jpg',
      title: 'ذكرى جميلة',
      caption: 'اكتب هنا تعليق الذكرى الأولى'
    },
    {
      image: import.meta.env.BASE_URL + 'images/memories/memory-02.jpg',
      title: 'لحظة مميزة',
      caption: 'اكتب هنا تعليق الذكرى الثانية'
    },
    {
      image: import.meta.env.BASE_URL + 'images/memories/memory-03.jpg',
      title: 'تفاصيل صغيرة',
      caption: 'اكتب هنا تعليق الذكرى الثالثة'
    },
    {
      image: import.meta.env.BASE_URL + 'images/memories/memory-04.jpg',
      title: 'يوم لا يُنسى',
      caption: 'اكتب هنا تعليق الذكرى الرابعة'
    },
    {
      image: import.meta.env.BASE_URL + 'images/memories/memory-05.jpg',
      title: 'ابتسامة',
      caption: 'اكتب هنا تعليق الذكرى الخامسة'
    },
    {
      image: import.meta.env.BASE_URL + 'images/memories/memory-06.jpg',
      title: 'من أجمل اللحظات',
      caption: 'اكتب هنا تعليق الذكرى السادسة'
    }
  ];

  const root = document.createElement('section');
  root.className = 'memories-scene';

  root.innerHTML = `
    <div class="memories-background"></div>

    <div class="memories-stars"></div>

    <header class="memories-header">
      <span class="memories-eyebrow">A COLLECTION OF MOMENTS</span>
      <h1>Our Memories</h1>
      <p>بعض اللحظات تستحق أن تظل حاضرة دائمًا</p>
    </header>

    <div class="memories-gallery"></div>

    <div class="memories-footer">
      <span>EVERY MOMENT MATTERS</span>
      <span class="memories-count">06 MEMORIES</span>
    </div>

    <div class="memory-viewer">
      <button class="memory-close" aria-label="إغلاق">×</button>
      <div class="memory-viewer-content">
        <div class="memory-viewer-photo"></div>
        <div class="memory-viewer-text">
          <h2></h2>
          <p></p>
        </div>
      </div>
    </div>
  `;

  container.appendChild(root);

  // =========================================
  // STYLES
  // =========================================

  const style = document.createElement('style');
  style.textContent = `
    .memories-scene {
      position: relative;
      width: 100%;
      min-height: 100vh;
      overflow: hidden;
      isolation: isolate;
      background: #080d1b;
      color: #f5ede8;
      font-family: 'Cairo', sans-serif;
      direction: rtl;
      opacity: 0;
    }

    .memories-background {
      position: absolute;
      inset: 0;
      z-index: -3;
      background:
        radial-gradient(ellipse at 50% 35%,
          rgba(93, 57, 87, .25), transparent 55%),
        radial-gradient(ellipse at 10% 90%,
          rgba(217, 143, 168, .12), transparent 45%),
        linear-gradient(180deg, #080d1b, #101326 75%, #080d1b);
    }

    .memories-stars {
      position: absolute;
      inset: 0;
      z-index: -2;
      pointer-events: none;
      background-image:
        radial-gradient(1px 1px at 12% 20%, #f5dfba 80%, transparent),
        radial-gradient(1px 1px at 75% 15%, #f5dfba 80%, transparent),
        radial-gradient(2px 2px at 43% 60%, #e9c98d 80%, transparent),
        radial-gradient(1px 1px at 88% 75%, #f5dfba 80%, transparent),
        radial-gradient(1px 1px at 25% 82%, #f5dfba 80%, transparent);
      background-size: 240px 220px;
      opacity: .55;
    }

    .memories-header {
      position: relative;
      text-align: center;
      padding: 85px 20px 20px;
      z-index: 2;
    }

    .memories-eyebrow {
      display: block;
      color: #e9c98d;
      font-family: Georgia, serif;
      font-size: 10px;
      letter-spacing: 5px;
      direction: ltr;
      margin-bottom: 17px;
    }

    .memories-header h1 {
      margin: 0;
      font-family: Georgia, serif;
      font-size: clamp(38px, 7vw, 72px);
      font-weight: 400;
      letter-spacing: 2px;
      direction: ltr;
      color: #f5ede8;
      text-shadow: 0 0 35px rgba(217,143,168,.2);
    }

    .memories-header p {
      color: #c6b6bd;
      font-size: 15px;
      margin-top: 17px;
    }

    .memories-gallery {
      position: relative;
      z-index: 2;
      width: min(1050px, 92%);
      margin: 45px auto 100px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 45px 35px;
      align-items: center;
      justify-items: center;
    }

    .memory-card {
      position: relative;
      width: min(100%, 245px);
      padding: 11px 11px 18px;
      background: #f3eee8;
      color: #29232b;
      border-radius: 2px;
      cursor: pointer;
      box-shadow:
        0 15px 35px rgba(0,0,0,.3),
        0 0 35px rgba(217,143,168,.07);
      transform: rotate(var(--tilt));
      transition:
        box-shadow .4s ease,
        filter .4s ease;
      will-change: transform;
    }

    .memory-card:hover {
      box-shadow:
        0 25px 55px rgba(0,0,0,.45),
        0 0 40px rgba(217,143,168,.2);
      filter: brightness(1.04);
    }

    .memory-photo {
      width: 100%;
      aspect-ratio: 4 / 4.5;
      position: relative;
      overflow: hidden;
      background:
        linear-gradient(135deg, #47394b, #a16e83 55%, #e0b8ad);
    }

    .memory-photo img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform .8s ease;
    }

    .memory-card:hover .memory-photo img {
      transform: scale(1.06);
    }

    .memory-placeholder {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      color: rgba(255,255,255,.85);
      font-family: Georgia, serif;
      font-size: 13px;
      letter-spacing: 2px;
      direction: ltr;
      background:
        radial-gradient(circle at 70% 25%,
          rgba(255,255,255,.2), transparent 30%),
        linear-gradient(145deg, #252d45, #815c72, #d29b9d);
    }

    .memory-card-caption {
      text-align: center;
      padding-top: 15px;
    }

    .memory-card-caption h3 {
      margin: 0;
      font-family: Georgia, serif;
      font-size: 17px;
      font-weight: 400;
    }

    .memory-card-caption span {
      display: block;
      margin-top: 5px;
      color: #8c777d;
      font-size: 11px;
    }

    .memories-footer {
      position: relative;
      display: flex;
      justify-content: space-between;
      padding: 20px 6%;
      color: rgba(233,201,141,.65);
      font: 10px Georgia, serif;
      letter-spacing: 3px;
      direction: ltr;
      border-top: 1px solid rgba(233,201,141,.12);
    }

    .memory-viewer {
      position: fixed;
      inset: 0;
      z-index: 20;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 25px;
      background: rgba(4,6,15,.94);
      backdrop-filter: blur(14px);
      opacity: 0;
      visibility: hidden;
      transition: opacity .35s ease, visibility .35s ease;
    }

    .memory-viewer.active {
      opacity: 1;
      visibility: visible;
    }

    .memory-close {
      position: absolute;
      top: 25px;
      left: 30px;
      border: 1px solid rgba(233,201,141,.4);
      color: #f5ede8;
      background: transparent;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      font-size: 28px;
      cursor: pointer;
      transition: .3s ease;
    }

    .memory-close:hover {
      background: rgba(217,143,168,.2);
      transform: rotate(90deg);
    }

    .memory-viewer-content {
      width: min(850px, 95vw);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 35px;
    }

    .memory-viewer-photo {
      width: min(480px, 55vw);
      aspect-ratio: 4 / 4.5;
      background: #252d45;
      box-shadow: 0 20px 80px rgba(0,0,0,.5);
      background-size: cover;
      background-position: center;
    }

    .memory-viewer-text {
      max-width: 250px;
    }

    .memory-viewer-text h2 {
      color: #e9c98d;
      font: 32px Georgia, serif;
      font-weight: 400;
    }

    .memory-viewer-text p {
      color: #d4c5ca;
      line-height: 2;
      font-size: 15px;
    }

    @media (max-width: 700px) {
      .memories-header {
        padding-top: 65px;
      }

      .memories-gallery {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 30px 15px;
        width: 94%;
        margin-top: 35px;
      }

      .memory-card {
        width: 100%;
        padding: 7px 7px 13px;
      }

      .memory-card-caption h3 {
        font-size: 14px;
      }

      .memory-viewer-content {
        flex-direction: column;
        gap: 18px;
      }

      .memory-viewer-photo {
        width: min(75vw, 380px);
      }

      .memory-viewer-text {
        text-align: center;
        max-width: 90%;
      }

      .memory-viewer-text h2 {
        font-size: 25px;
        margin: 0 0 8px;
      }

      .memory-viewer-text p {
        margin: 0;
        font-size: 13px;
      }

      .memory-close {
        top: 15px;
        left: 15px;
      }

      .memories-footer {
        font-size: 8px;
        letter-spacing: 1.5px;
      }
    }
  `;

  document.head.appendChild(style);

  // =========================================
  // BUILD GALLERY
  // =========================================

  const gallery = root.querySelector('.memories-gallery');
  const viewer = root.querySelector('.memory-viewer');
  const viewerPhoto = root.querySelector('.memory-viewer-photo');
  const viewerTitle = root.querySelector('.memory-viewer-text h2');
  const viewerCaption = root.querySelector('.memory-viewer-text p');
  const closeButton = root.querySelector('.memory-close');

  const cards = [];

  memories.forEach((memory, index) => {
    const card = document.createElement('article');
    card.className = 'memory-card';

    const tilt = (Math.random() * 8 - 4).toFixed(2);

    card.style.setProperty('--tilt', `${tilt}deg`);

    card.innerHTML = `
      <div class="memory-photo">
        <div class="memory-placeholder">A MOMENT TO KEEP</div>
        <img src="${memory.image}" alt="${memory.title}">
      </div>

      <div class="memory-card-caption">
        <h3>${memory.title}</h3>
        <span>MEMORY ${String(index + 1).padStart(2, '0')}</span>
      </div>
    `;

    const img = card.querySelector('img');
    const placeholder = card.querySelector('.memory-placeholder');

    img.addEventListener('load', () => {
      placeholder.style.display = 'none';
    });

    img.addEventListener('error', () => {
      img.style.display = 'none';
    });

    card.addEventListener('click', () => {
      viewerPhoto.style.backgroundImage = `url("${memory.image}")`;
      viewerTitle.textContent = memory.title;
      viewerCaption.textContent = memory.caption;

      if (img.style.display === 'none') {
        viewerPhoto.style.backgroundImage =
          'linear-gradient(145deg, #252d45, #815c72, #d29b9d)';
      }

      viewer.classList.add('active');

      gsap.fromTo(
        '.memory-viewer-content',
        { y: 25, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' }
      );
    });

    gallery.appendChild(card);
    cards.push(card);
  });

  // =========================================
  // VIEWER CONTROLS
  // =========================================

  function closeViewer() {
    viewer.classList.remove('active');
  }

  closeButton.addEventListener('click', closeViewer);

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) closeViewer();
  });

  function handleKeydown(event) {
    if (event.key === 'Escape') closeViewer();
  }

  window.addEventListener('keydown', handleKeydown);

  // =========================================
  // ANIMATION
  // =========================================

  let started = false;

  function enter() {
    if (started) return;
    started = true;

    gsap.to(root, {
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out'
    });

    gsap.fromTo(
      '.memories-header',
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2
      }
    );

    gsap.fromTo(
      cards,
      {
        y: 70,
        opacity: 0,
        rotation: () => Math.random() * 12 - 6
      },
      {
        y: 0,
        opacity: 1,
        rotation: 0,
        duration: 1.1,
        stagger: 0.13,
        ease: 'power3.out',
        delay: 0.45,
        onComplete: () => {
          cards.forEach((card, index) => {
            gsap.to(card, {
              y: index % 2 === 0 ? -9 : 9,
              duration: 2.8 + Math.random(),
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: Math.random()
            });
          });
        }
      }
    );
  }

  function dispose() {
    gsap.killTweensOf(root);
    gsap.killTweensOf(cards);
    cards.forEach((card) => gsap.killTweensOf(card));

    window.removeEventListener('keydown', handleKeydown);

    closeButton.removeEventListener('click', closeViewer);

    root.remove();

    style.remove();
  }

  return {
    enter,
    dispose
  };
}
