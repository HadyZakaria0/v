
import { gsap } from 'gsap';

export function createLetter(container) {
  if (!container) {
    throw new Error('BOBTY: Letter container not found.');
  }

  // =========================================
  // PERSONAL LETTER — EDIT YOUR MESSAGE HERE
  // =========================================

  const letter = {
    title: 'رسالة ليكي',
    greeting: 'إلى بوبتي،',

    paragraphs: [
      'بوبي يبوبي عامله ايه يحبيبي انتي وحشتيني اوي ووحشني كلامك وحكاويكييي وصوت ضحكتك وانتي كلك ع بعض وحشتيني عيونك وحلاوتك وملامحك الحلوه واما كنا نروح بيت جدي كل حاجه بتجمعنا سوا بحبها ومش بكون عايزها تخلص عارف ان الفتره الي فاتت دي كلها مكنتش حلوه ولا احسن حاجه بس صدقيني انا حاولت اعمل حاجه صح مكنتش حاببلك المشاكل ولا اي حاجه كنتت عايز اقولك انك اجمل واحلي واحن حاجه حصلتلي او ممكن تحصلي مشفتش حد ف حنيتك ولا ف طيبتك يبوبي بحبك وان شاء الله كل حاجه ترجع زي الاول واحسن كمان ربنا يخليكي لياااا يبيبااا ونتجوز كده واخدك انتي وروح ويامن الي عايزاه ده ونخرج الساعه ١٢ كده افسحكم واجيب لعيالي لعب وورد وشكولاته واروحكم عارفه يحبيبه بجد بحبك فوق الوصف والله مش لاقي تفسير ل ده 💗💗💗💗😂'
    ],

    closing: 'وهنا تنتهي كلماتي... لكن لسه فيه حاجة أخيرة.'
  };

  // =========================================
  // AUDIO
  // =========================================

  const audio = new Audio(import.meta.env.BASE_URL + 'audio/voice-message.ogg');
  audio.preload = 'metadata';

  // =========================================
  // ROOT
  // =========================================

  const root = document.createElement('section');
  root.className = 'letter-scene';

  root.innerHTML = `
    <div class="letter-universe">
      <div class="letter-nebula nebula-one"></div>
      <div class="letter-nebula nebula-two"></div>
      <div class="letter-stars"></div>
      <div class="letter-particles"></div>
    </div>

    <header class="letter-header">
      <span class="letter-eyebrow">A LETTER FROM THE UNIVERSE</span>
      <h1>For Someone Special</h1>
      <div class="letter-header-line"></div>
    </header>

    <main class="letter-main">

      <div class="letter-paper">
        <div class="paper-glow"></div>

        <div class="paper-content" dir="rtl">
          <div class="paper-top">
            <span class="paper-date">06 · 08 · 2023</span>
            <span class="paper-star">✦</span>
          </div>

          <div class="paper-divider"></div>

          <h2 class="letter-greeting"></h2>

          <div class="letter-paragraphs"></div>

          <p class="letter-closing"></p>

          <div class="paper-signature">
            <span>✦</span>
          </div>
        </div>
      </div>

      <div class="letter-next">
        <div class="letter-next-line"></div>
        <p>ولسه فيه حاجة أخيرة...</p>
        <button class="reveal-audio-button">
          <span>استمعي للمفاجأة</span>
          <span class="button-arrow">↓</span>
        </button>
      </div>

      <section class="voice-section" dir="rtl">
        <span class="voice-eyebrow">A PERSONAL MESSAGE</span>
        <h2>رسالة بصوتي ليكي</h2>
        <p class="voice-description">
          فيه كلام حبيت أقولهولك بصوتي...
        </p>

        <div class="voice-player">

          <div class="voice-player-top">
            <div class="voice-icon">♫</div>
            <div class="voice-track-info">
              <strong>رسالة صوتية</strong>
              <span>BOBTY · PERSONAL RECORDING</span>
            </div>
            <span class="voice-duration">00:00</span>
          </div>

          <div class="voice-waveform" aria-label="Audio waveform">
            ${Array.from({ length: 48 }, (_, i) => {
              const heights = [14, 23, 35, 19, 29, 42, 17, 31];
              return `<span style="--bar-height:${heights[i % heights.length]}px"></span>`;
            }).join('')}
          </div>

          <div class="voice-progress-area">
            <span class="voice-current-time">00:00</span>
            <input
              class="voice-progress"
              type="range"
              min="0"
              max="100"
              value="0"
              aria-label="تقدم التسجيل"
            />
            <span class="voice-total-time">00:00</span>
          </div>

          <div class="voice-controls">
            <button class="voice-play-button" aria-label="تشغيل التسجيل">
              <span class="play-symbol">▶</span>
            </button>
            <span class="voice-play-label">اضغطي للاستماع</span>
          </div>
        </div>

        <p class="voice-footer">MADE WITH CARE · BOBTY</p>
      </section>

    </main>

    <footer class="letter-footer">
      <span>THE UNIVERSE OF BOBTY</span>
      <span>✦</span>
    </footer>
  `;

  container.appendChild(root);

  // =========================================
  // ELEMENTS
  // =========================================

  const greetingElement = root.querySelector('.letter-greeting');
  const paragraphsElement = root.querySelector('.letter-paragraphs');
  const closingElement = root.querySelector('.letter-closing');

  const revealButton = root.querySelector('.reveal-audio-button');
  const voiceSection = root.querySelector('.voice-section');

  const playButton = root.querySelector('.voice-play-button');
  const playSymbol = root.querySelector('.play-symbol');
  const playLabel = root.querySelector('.voice-play-label');

  const progress = root.querySelector('.voice-progress');
  const currentTimeElement = root.querySelector('.voice-current-time');
  const totalTimeElement = root.querySelector('.voice-total-time');
  const durationElement = root.querySelector('.voice-duration');

  const waveform = root.querySelector('.voice-waveform');

  greetingElement.textContent = letter.greeting;
  closingElement.textContent = letter.closing;

  letter.paragraphs.forEach((paragraph) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    paragraphsElement.appendChild(p);
  });

  // =========================================
  // STYLES
  // =========================================

  const style = document.createElement('style');

  style.textContent = `
    .letter-scene {
      position: relative;
      isolation: isolate;
      width: 100%;
      min-height: 100vh;
      overflow: hidden;
      color: #f5ede8;
      background:
        radial-gradient(ellipse at 50% 35%, #172343 0%, #0b1227 45%, #080d1b 100%);
      font-family: Georgia, serif;
      opacity: 0;
    }

    .letter-universe {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      overflow: hidden;
    }

    .letter-nebula {
      position: absolute;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      filter: blur(110px);
      opacity: .12;
    }

    .nebula-one {
      top: 5%;
      left: -15%;
      background: #9a6ca9;
    }

    .nebula-two {
      bottom: -15%;
      right: -15%;
      background: #d98fa8;
      opacity: .09;
    }

    .letter-stars {
      position: absolute;
      inset: 0;
      background-image:
        radial-gradient(1px 1px at 10% 20%, #fff 99%, transparent),
        radial-gradient(1px 1px at 80% 30%, #e9c98d 99%, transparent),
        radial-gradient(2px 2px at 40% 70%, #fff 99%, transparent),
        radial-gradient(1px 1px at 70% 85%, #fff 99%, transparent),
        radial-gradient(1px 1px at 25% 90%, #e9c98d 99%, transparent),
        radial-gradient(1px 1px at 90% 60%, #fff 99%, transparent);
      background-size: 250px 250px;
      opacity: .55;
    }

    .letter-particles {
      position: absolute;
      inset: 0;
      background-image:
        radial-gradient(circle, rgba(233,201,141,.8) 1px, transparent 2px);
      background-size: 95px 95px;
      opacity: .12;
      animation: letterParticleDrift 35s linear infinite;
    }

    @keyframes letterParticleDrift {
      from { transform: translateY(0); }
      to { transform: translateY(-95px); }
    }

    .letter-header {
      position: relative;
      text-align: center;
      padding: 75px 20px 45px;
    }

    .letter-eyebrow,
    .voice-eyebrow {
      color: #e9c98d;
      font-size: 9px;
      letter-spacing: 4px;
    }

    .letter-header h1 {
      margin: 18px 0;
      font-weight: 400;
      font-size: clamp(25px, 4vw, 42px);
      letter-spacing: 2px;
    }

    .letter-header-line {
      width: 55px;
      height: 1px;
      background: #e9c98d;
      margin: 0 auto;
      opacity: .7;
    }

    .letter-main {
      width: min(760px, 90%);
      margin: 0 auto;
      padding-bottom: 90px;
    }

    .letter-paper {
      position: relative;
      padding: clamp(30px, 7vw, 75px);
      background:
        linear-gradient(145deg, #fffaf0 0%, #f3e9d8 50%, #e9dcc7 100%);
      color: #343044;
      box-shadow:
        0 25px 100px rgba(0,0,0,.35),
        0 0 70px rgba(233,201,141,.12);
      overflow: hidden;
    }

    .letter-paper::before {
      content: "";
      position: absolute;
      inset: 12px;
      border: 1px solid rgba(165,128,82,.23);
      pointer-events: none;
    }

    .paper-glow {
      position: absolute;
      top: -150px;
      right: -100px;
      width: 300px;
      height: 300px;
      background: rgba(233,201,141,.17);
      filter: blur(75px);
      pointer-events: none;
    }

    .paper-content {
      position: relative;
      z-index: 1;
      font-family: "Cairo", "Arial", sans-serif;
      text-align: right;
    }

    .paper-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #9d815d;
      font-family: Georgia, serif;
      font-size: 10px;
      letter-spacing: 2px;
    }

    .paper-star {
      font-size: 20px;
      color: #b7955e;
    }

    .paper-divider {
      width: 100%;
      height: 1px;
      margin: 28px 0 35px;
      background: linear-gradient(90deg, transparent, #b99b70, transparent);
    }

    .letter-greeting {
      margin: 0 0 30px;
      font-size: 23px;
      font-weight: 600;
      color: #55415b;
    }

    .letter-paragraphs {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .letter-paragraphs p {
      margin: 0;
      font-size: 16px;
      line-height: 2.25;
      color: #514b4a;
      white-space: pre-wrap;
    }

    .letter-closing {
      margin: 38px 0 0;
      color: #8e6e50;
      font-size: 16px;
      line-height: 2;
      font-weight: 600;
    }

    .paper-signature {
      margin-top: 35px;
      text-align: left;
      color: #b7955e;
      font-size: 25px;
    }

    .letter-next {
      text-align: center;
      padding: 65px 15px 40px;
    }

    .letter-next-line {
      width: 1px;
      height: 55px;
      margin: 0 auto 25px;
      background: linear-gradient(transparent, #e9c98d);
    }

    .letter-next p {
      color: #d7c5c1;
      font-family: "Cairo", sans-serif;
      font-size: 14px;
      margin-bottom: 24px;
    }

    .reveal-audio-button {
      display: inline-flex;
      align-items: center;
      gap: 15px;
      padding: 15px 25px;
      color: #f5ede8;
      background: rgba(233,201,141,.07);
      border: 1px solid rgba(233,201,141,.55);
      font-family: "Cairo", sans-serif;
      font-size: 12px;
      cursor: pointer;
      transition: .4s ease;
    }

    .reveal-audio-button:hover {
      background: rgba(233,201,141,.16);
      box-shadow: 0 0 35px rgba(233,201,141,.12);
      transform: translateY(-3px);
    }

    .button-arrow {
      color: #e9c98d;
      font-size: 17px;
    }

    .voice-section {
      display: none;
      padding: 45px 20px;
      text-align: center;
      opacity: 0;
      transform: translateY(25px);
    }

    .voice-section.visible {
      display: block;
    }

    .voice-section h2 {
      color: #f5ede8;
      font-family: "Cairo", sans-serif;
      font-weight: 500;
      font-size: 25px;
      margin: 18px 0 10px;
    }

    .voice-description {
      color: #a9afc2;
      font-family: "Cairo", sans-serif;
      font-size: 13px;
      margin-bottom: 35px;
    }

    .voice-player {
      width: min(480px, 100%);
      margin: 0 auto;
      padding: 25px;
      text-align: right;
      background: linear-gradient(145deg, rgba(25,37,66,.94), rgba(11,19,39,.96));
      border: 1px solid rgba(233,201,141,.25);
      box-shadow: 0 20px 65px rgba(0,0,0,.3);
    }

    .voice-player-top {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .voice-icon {
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      border: 1px solid rgba(233,201,141,.4);
      color: #e9c98d;
      font-size: 22px;
    }

    .voice-track-info {
      display: flex;
      flex: 1;
      flex-direction: column;
      gap: 6px;
    }

    .voice-track-info strong {
      font-family: "Cairo", sans-serif;
      color: #f5ede8;
      font-size: 14px;
      font-weight: 500;
    }

    .voice-track-info span {
      color: #9ca6bd;
      font-family: Georgia, serif;
      font-size: 8px;
      letter-spacing: 1.5px;
    }

    .voice-duration {
      color: #e9c98d;
      font-size: 10px;
    }

    .voice-waveform {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: 65px;
      margin: 22px 0 10px;
      overflow: hidden;
    }

    .voice-waveform span {
      width: 3px;
      height: var(--bar-height);
      border-radius: 5px;
      background: #d9b77f;
      opacity: .65;
      transform-origin: center;
    }

    .voice-player.playing .voice-waveform span {
      animation: voiceWave .7s ease-in-out infinite alternate;
      animation-delay: calc(var(--i, 0) * -0.04s);
    }

    .voice-waveform span:nth-child(3n) {
      background: #d98fa8;
    }

    @keyframes voiceWave {
      from { transform: scaleY(.45); opacity: .4; }
      to { transform: scaleY(1.1); opacity: 1; }
    }

    .voice-progress-area {
      display: flex;
      align-items: center;
      gap: 10px;
      direction: ltr;
    }

    .voice-progress-area span {
      color: #a9afc2;
      font-size: 9px;
      min-width: 32px;
      text-align: center;
    }

    .voice-progress {
      flex: 1;
      height: 3px;
      accent-color: #e9c98d;
      cursor: pointer;
    }

    .voice-controls {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 14px;
      margin-top: 22px;
    }

    .voice-play-button {
      width: 48px;
      height: 48px;
      display: grid;
      place-items: center;
      border: 1px solid #e9c98d;
      border-radius: 50%;
      background: #e9c98d;
      color: #101b35;
      cursor: pointer;
      transition: .3s ease;
    }

    .voice-play-button:hover {
      transform: scale(1.08);
      box-shadow: 0 0 25px rgba(233,201,141,.3);
    }

    .play-symbol {
      font-size: 15px;
      margin-left: 3px;
    }

    .voice-play-label {
      color: #c6c8d2;
      font-family: "Cairo", sans-serif;
      font-size: 11px;
    }

    .voice-footer {
      margin-top: 30px;
      color: rgba(233,201,141,.5);
      font-family: Georgia, serif;
      font-size: 8px;
      letter-spacing: 3px;
    }

    .letter-footer {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
      padding: 25px 15px 40px;
      color: rgba(233,201,141,.45);
      font-size: 8px;
      letter-spacing: 3px;
    }

    @media (max-width: 600px) {
      .letter-header {
        padding-top: 55px;
      }

      .letter-main {
        width: 92%;
      }

      .letter-paper {
        padding: 35px 25px;
      }

      .letter-paragraphs p {
        font-size: 14px;
        line-height: 2.1;
      }

      .letter-greeting {
        font-size: 20px;
      }

      .voice-player {
        padding: 18px;
      }

      .voice-waveform {
        gap: 3px;
      }
    }
  `;

  document.head.appendChild(style);

  // =========================================
  // AUDIO PLAYER
  // =========================================

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return '00:00';

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return (
      String(minutes).padStart(2, '0') +
      ':' +
      String(remainingSeconds).padStart(2, '0')
    );
  }

  function updateProgress() {
    const duration = audio.duration || 0;
    const current = audio.currentTime || 0;

    progress.value = duration
      ? String((current / duration) * 100)
      : '0';

    currentTimeElement.textContent = formatTime(current);
  }

  function updatePlayState(playing) {
    root.querySelector('.voice-player').classList.toggle('playing', playing);
    playSymbol.textContent = playing ? 'Ⅱ' : '▶';
    playLabel.textContent = playing ? 'جاري تشغيل التسجيل' : 'اضغطي للاستماع';
    playButton.setAttribute(
      'aria-label',
      playing ? 'إيقاف مؤقت' : 'تشغيل التسجيل'
    );
  }

  function handlePlay() {
    if (audio.paused) {
      audio.play().catch((error) => {
        console.error('BOBTY: Audio playback failed:', error);
        playLabel.textContent = 'تعذر تشغيل التسجيل';
      });
    } else {
      audio.pause();
    }
  }

  function handleLoadedMetadata() {
    totalTimeElement.textContent = formatTime(audio.duration);
    durationElement.textContent = formatTime(audio.duration);
  }

  function handleEnded() {
    updatePlayState(false);
    audio.currentTime = 0;
    updateProgress();
  }

  function handleSeek() {
    if (!Number.isFinite(audio.duration)) return;
    audio.currentTime = (Number(progress.value) / 100) * audio.duration;
  }

  playButton.addEventListener('click', handlePlay);
  audio.addEventListener('loadedmetadata', handleLoadedMetadata);
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('play', () => updatePlayState(true));
  audio.addEventListener('pause', () => updatePlayState(false));
  audio.addEventListener('ended', handleEnded);
  progress.addEventListener('input', handleSeek);

  audio.addEventListener('error', () => {
    playLabel.textContent = 'ملف التسجيل غير موجود';
    console.error('BOBTY: Check public/audio/voice-message.ogg');
  });

  // =========================================
  // REVEAL AUDIO SECTION
  // =========================================

  let audioRevealed = false;

  function revealAudio() {
    if (audioRevealed) return;

    audioRevealed = true;
    voiceSection.classList.add('visible');

    gsap.to(voiceSection, {
      opacity: 1,
      y: 0,
      duration: 1.3,
      ease: 'power3.out',
      onComplete: () => {
        voiceSection.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    });

    revealButton.disabled = true;
    revealButton.style.opacity = '.4';
    revealButton.style.cursor = 'default';
  }

  revealButton.addEventListener('click', revealAudio);

  // =========================================
  // SCENE ENTRY
  // =========================================

  let entered = false;

  function enter() {
    if (entered) return;
    entered = true;

    gsap.killTweensOf(root);

    gsap.to(root, {
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out'
    });

    gsap.fromTo(
      '.letter-header',
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out'
      }
    );

    gsap.fromTo(
      '.letter-paper',
      { opacity: 0, y: 45, scale: .98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        delay: .25,
        ease: 'power3.out'
      }
    );

    gsap.fromTo(
      '.letter-next',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: .9,
        ease: 'power2.out'
      }
    );
  }

  // =========================================
  // DISPOSE
  // =========================================

  function dispose() {
    audio.pause();
    audio.currentTime = 0;
    audio.removeAttribute('src');
    audio.load();

    gsap.killTweensOf(root);
    gsap.killTweensOf(voiceSection);

    playButton.removeEventListener('click', handlePlay);
    progress.removeEventListener('input', handleSeek);
    revealButton.removeEventListener('click', revealAudio);

    audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    audio.removeEventListener('timeupdate', updateProgress);
    audio.removeEventListener('ended', handleEnded);

    root.remove();
    style.remove();
  }

  return { enter, dispose };
}
