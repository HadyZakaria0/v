
import * as THREE from 'three';
import { gsap } from 'gsap';
import './style.css';

import { createGarden } from './scenes/garden.js';
import { createMemories } from './scenes/memories.js';
import { createLetter } from './scenes/letter.js';
import { createUniverse } from './scenes/universe.js';
import { createFinalSecret } from './scenes/finalSecret.js';

// =========================================
// BOBTY — MAIN EXPERIENCE
// =========================================

const app = document.querySelector('#app');
const sceneContainer = document.querySelector('#scene-container');
const gardenContainer = document.querySelector('#garden-container');
const enterButton = document.querySelector('#enter-button');

if (!app || !sceneContainer || !gardenContainer || !enterButton) {
  throw new Error('BOBTY: Required HTML elements were not found.');
}

// =========================================
// INTRO SCENE
// =========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color('#080d1b');
scene.fog = new THREE.FogExp2('#080d1b', 0.025);

const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 12);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance'
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;

sceneContainer.appendChild(renderer.domElement);

// =========================================
// STARS
// =========================================

const starCount = 1800;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
  starPositions[i * 3] = (Math.random() - 0.5) * 65;
  starPositions[i * 3 + 1] = (Math.random() - 0.5) * 40;
  starPositions[i * 3 + 2] = (Math.random() - 0.5) * 35;
}

const starGeometry = new THREE.BufferGeometry();

starGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(starPositions, 3)
);

const starMaterial = new THREE.PointsMaterial({
  color: '#f5ede8',
  size: 0.055,
  transparent: true,
  opacity: 0.8,
  sizeAttenuation: true
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// =========================================
// FLOATING PARTICLES
// =========================================

const particleCount = 450;
const particlePositions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 24;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 15;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: '#d98fa8',
  size: 0.035,
  transparent: true,
  opacity: 0.5
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// =========================================
// LIGHTING
// =========================================

scene.add(new THREE.AmbientLight('#8a91bd', 0.7));

const centerLight = new THREE.PointLight('#d98fa8', 3, 30);
centerLight.position.set(0, 1, 5);
scene.add(centerLight);

// =========================================
// SCENE CONTAINERS
// =========================================

gardenContainer.style.opacity = '0';
gardenContainer.style.pointerEvents = 'none';

function createSceneContainer(id, zIndex = 30) {
  const container = document.createElement('div');
  container.id = id;

  Object.assign(container.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    overflowY: 'auto',
    overflowX: 'hidden',
    zIndex: String(zIndex),
    opacity: '0',
    visibility: 'hidden',
    pointerEvents: 'none'
  });

  document.body.appendChild(container);
  return container;
}

const memoriesContainer = createSceneContainer('memories-container');
const letterContainer = createSceneContainer('letter-container');
const universeContainer = createSceneContainer('universe-container');
const finalSecretContainer = createSceneContainer('final-secret-container');

// =========================================
// NAVIGATION
// =========================================

const navigation = document.createElement('div');
navigation.id = 'bobty-nav';

Object.assign(navigation.style, {
  position: 'fixed',
  bottom: '30px',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: '100',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '12px',
  opacity: '0',
  pointerEvents: 'none',
  transition: 'opacity .5s ease',
  width: 'max-content',
  maxWidth: '94%'
});

navigation.innerHTML = `
  <button class="bobty-nav-button" id="open-memories">
    OUR MEMORIES <span>↗</span>
  </button>

  <button class="bobty-nav-button" id="back-to-garden">
    <span>←</span> GARDEN
  </button>

  <button class="bobty-nav-button" id="open-letter">
    A LETTER FOR YOU <span>↗</span>
  </button>

  <button class="bobty-nav-button" id="back-to-memories">
    <span>←</span> MEMORIES
  </button>

  <button class="bobty-nav-button" id="open-universe">
    OUR UNIVERSE <span>✦</span>
  </button>

  <button class="bobty-nav-button" id="back-to-letter">
    <span>←</span> THE LETTER
  </button>

  <button class="bobty-nav-button" id="open-final-secret">
    THE FINAL SECRET <span>✧</span>
  </button>

  <button class="bobty-nav-button" id="back-to-universe">
    <span>←</span> OUR UNIVERSE
  </button>
`;

const navigationStyle = document.createElement('style');

navigationStyle.textContent = `
  .bobty-nav-button {
    padding: 13px 22px;
    border: 1px solid rgba(233,201,141,.45);
    background: rgba(8,13,27,.88);
    color: #f5ede8;
    font-family: Georgia, serif;
    font-size: 10px;
    letter-spacing: 2px;
    cursor: pointer;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: .35s ease;
  }

  .bobty-nav-button span {
    color: #e9c98d;
    margin: 0 5px;
  }

  .bobty-nav-button:hover {
    background: rgba(217,143,168,.18);
    border-color: #e9c98d;
    transform: translateY(-3px);
    box-shadow: 0 5px 25px rgba(217,143,168,.12);
  }

  .bobty-nav-button:disabled {
    opacity: .5;
    cursor: default;
  }

  @media (max-width: 600px) {
    #bobty-nav {
      bottom: 15px !important;
      gap: 8px !important;
    }

    .bobty-nav-button {
      padding: 11px 13px;
      font-size: 9px;
      letter-spacing: 1px;
    }
  }
`;

document.head.appendChild(navigationStyle);
document.body.appendChild(navigation);

const openMemoriesButton = navigation.querySelector('#open-memories');
const backToGardenButton = navigation.querySelector('#back-to-garden');
const openLetterButton = navigation.querySelector('#open-letter');
const backToMemoriesButton = navigation.querySelector('#back-to-memories');
const openUniverseButton = navigation.querySelector('#open-universe');
const backToLetterButton = navigation.querySelector('#back-to-letter');
const openFinalSecretButton = navigation.querySelector('#open-final-secret');
const backToUniverseButton = navigation.querySelector('#back-to-universe');

// =========================================
// INITIALIZE SCENES
// =========================================

let garden = null;
let memories = null;
let letter = null;
let universe = null;
let finalSecret = null;

let hasEntered = false;
let currentScene = 'intro';
let isTransitioning = false;

try {
  garden = createGarden(gardenContainer);
} catch (error) {
  console.error('BOBTY Garden initialization failed:', error);
}

try {
  memories = createMemories(memoriesContainer);
} catch (error) {
  console.error('BOBTY Memories initialization failed:', error);
}

try {
  letter = createLetter(letterContainer);
} catch (error) {
  console.error('BOBTY Letter initialization failed:', error);
}

try {
  universe = createUniverse(universeContainer);
} catch (error) {
  console.error('BOBTY Universe initialization failed:', error);
}

try {
  finalSecret = createFinalSecret(finalSecretContainer);
} catch (error) {
  console.error('BOBTY Final Secret initialization failed:', error);
}

// =========================================
// INTRO ANIMATION
// =========================================

gsap.set(
  [
    '.topbar',
    '.hero-content',
    '.bottom-note',
    '.corner-decoration'
  ],
  { opacity: 0 }
);

const intro = gsap.timeline({
  defaults: { ease: 'power3.out' }
});

intro
  .to('.topbar', {
    opacity: 1,
    duration: 1.2
  })
  .to('.hero-content', {
    opacity: 1,
    duration: 1.5,
    y: 0
  }, '-=0.6')
  .to('.bottom-note, .corner-decoration', {
    opacity: 1,
    duration: 1.2
  }, '-=0.8');

// =========================================
// NAVIGATION HELPERS
// =========================================

function showNavigation(sceneName) {
  currentScene = sceneName;

  const buttons = [
    [openMemoriesButton, 'garden'],
    [backToGardenButton, 'memories'],
    [openLetterButton, 'memories'],
    [backToMemoriesButton, 'letter'],
    [openUniverseButton, 'letter'],
    [backToLetterButton, 'universe'],
    [openFinalSecretButton, 'universe'],
    [backToUniverseButton, 'finalSecret']
  ];

  buttons.forEach(([button, targetScene]) => {
    button.style.display = sceneName === targetScene ? 'block' : 'none';
  });

  navigation.style.opacity = '1';
  navigation.style.pointerEvents = 'auto';
}

function hideNavigation() {
  navigation.style.opacity = '0';
  navigation.style.pointerEvents = 'none';
}

function showContainer(container) {
  container.style.visibility = 'visible';
  container.style.pointerEvents = 'auto';
}

function hideContainer(container) {
  container.style.visibility = 'hidden';
  container.style.pointerEvents = 'none';
}

// =========================================
// ENTER THE GARDEN
// =========================================

enterButton.addEventListener('click', () => {
  if (hasEntered || isTransitioning) return;

  if (!garden) {
    console.error('BOBTY: Garden could not be initialized.');
    return;
  }

  hasEntered = true;
  isTransitioning = true;
  enterButton.disabled = true;

  const transition = gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      isTransitioning = false;
      showNavigation('garden');
    }
  });

  transition
    .to('.hero-content', {
      opacity: 0,
      y: -35,
      duration: 0.8
    })
    .to('.topbar, .bottom-note, .corner-decoration', {
      opacity: 0,
      duration: 0.6
    }, '-=0.5')
    .to(sceneContainer, {
      opacity: 0,
      duration: 1.5
    }, '-=0.3')
    .to(gardenContainer, {
      opacity: 1,
      duration: 2
    }, '-=1.1')
    .add(() => {
      gardenContainer.style.pointerEvents = 'auto';
      sceneContainer.style.pointerEvents = 'none';
      garden.enter();
    });
});

// =========================================
// GARDEN → MEMORIES
// =========================================

openMemoriesButton.addEventListener('click', () => {
  if (currentScene !== 'garden' || isTransitioning || !memories) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      isTransitioning = false;
      showNavigation('memories');
    }
  })
    .to(gardenContainer, {
      opacity: 0,
      duration: 1.1
    })
    .add(() => {
      gardenContainer.style.pointerEvents = 'none';
      showContainer(memoriesContainer);
      memories.enter();
    })
    .to(memoriesContainer, {
      opacity: 1,
      duration: 1.5
    }, '-=0.3');
});

// =========================================
// MEMORIES → GARDEN
// =========================================

backToGardenButton.addEventListener('click', () => {
  if (currentScene !== 'memories' || isTransitioning) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      hideContainer(memoriesContainer);
      isTransitioning = false;
      showNavigation('garden');
    }
  })
    .to(memoriesContainer, {
      opacity: 0,
      duration: 1
    })
    .to(gardenContainer, {
      opacity: 1,
      duration: 1.4
    }, '-=0.4')
    .add(() => {
      gardenContainer.style.pointerEvents = 'auto';
    });
});

// =========================================
// MEMORIES → LETTER
// =========================================

openLetterButton.addEventListener('click', () => {
  if (currentScene !== 'memories' || isTransitioning || !letter) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      isTransitioning = false;
      showNavigation('letter');
    }
  })
    .to(memoriesContainer, {
      opacity: 0,
      duration: 1
    })
    .add(() => {
      memoriesContainer.style.pointerEvents = 'none';
      showContainer(letterContainer);
      letter.enter();
    })
    .to(letterContainer, {
      opacity: 1,
      duration: 1.5
    }, '-=0.3');
});

// =========================================
// LETTER → MEMORIES
// =========================================

backToMemoriesButton.addEventListener('click', () => {
  if (currentScene !== 'letter' || isTransitioning) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      hideContainer(letterContainer);
      isTransitioning = false;
      showNavigation('memories');
    }
  })
    .to(letterContainer, {
      opacity: 0,
      duration: 1
    })
    .add(() => {
      letterContainer.style.pointerEvents = 'none';
      showContainer(memoriesContainer);
      memories.enter();
    })
    .to(memoriesContainer, {
      opacity: 1,
      duration: 1.4
    }, '-=0.3');
});

// =========================================
// LETTER → UNIVERSE
// =========================================

openUniverseButton.addEventListener('click', () => {
  if (currentScene !== 'letter' || isTransitioning || !universe) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      isTransitioning = false;
      showNavigation('universe');
    }
  })
    .to(letterContainer, {
      opacity: 0,
      duration: 1.2
    })
    .add(() => {
      letterContainer.style.pointerEvents = 'none';
      showContainer(universeContainer);
      universe.enter();
    })
    .to(universeContainer, {
      opacity: 1,
      duration: 1.8
    }, '-=0.3');
});

// =========================================
// UNIVERSE → LETTER
// =========================================

backToLetterButton.addEventListener('click', () => {
  if (currentScene !== 'universe' || isTransitioning) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      hideContainer(universeContainer);
      isTransitioning = false;
      showNavigation('letter');
    }
  })
    .to(universeContainer, {
      opacity: 0,
      duration: 1.1
    })
    .to(letterContainer, {
      opacity: 1,
      duration: 1.5
    }, '-=0.3')
    .add(() => {
      letterContainer.style.pointerEvents = 'auto';
    });
});

// =========================================
// UNIVERSE → FINAL SECRET
// =========================================

openFinalSecretButton.addEventListener('click', () => {
  if (
    currentScene !== 'universe' ||
    isTransitioning ||
    !finalSecret
  ) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      isTransitioning = false;
      showNavigation('finalSecret');
    }
  })
    .to(universeContainer, {
      opacity: 0,
      duration: 1.3
    })
    .add(() => {
      universeContainer.style.pointerEvents = 'none';
      showContainer(finalSecretContainer);
      finalSecret.enter();
    })
    .to(finalSecretContainer, {
      opacity: 1,
      duration: 1.8
    }, '-=0.3');
});

// =========================================
// FINAL SECRET → UNIVERSE
// =========================================

backToUniverseButton.addEventListener('click', () => {
  if (currentScene !== 'finalSecret' || isTransitioning) return;

  isTransitioning = true;
  hideNavigation();

  gsap.timeline({
    defaults: { ease: 'power3.inOut' },
    onComplete: () => {
      hideContainer(finalSecretContainer);
      isTransitioning = false;
      showNavigation('universe');
    }
  })
    .to(finalSecretContainer, {
      opacity: 0,
      duration: 1.1
    })
    .to(universeContainer, {
      opacity: 1,
      duration: 1.5
    }, '-=0.3')
    .add(() => {
      universeContainer.style.pointerEvents = 'auto';
    });
});

// =========================================
// MOUSE PARALLAX
// =========================================

let mouseX = 0;
let mouseY = 0;

function handlePointerMove(event) {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
}

window.addEventListener('pointermove', handlePointerMove);

// =========================================
// INTRO ANIMATION LOOP
// =========================================

const clock = new THREE.Clock();

let animationFrame = null;
let animationRunning = true;

function animate() {
  if (!animationRunning) return;

  animationFrame = requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  stars.rotation.y = elapsed * 0.008;
  stars.rotation.x = Math.sin(elapsed * 0.08) * 0.015;

  particles.rotation.y = elapsed * 0.012;
  particles.rotation.x = elapsed * 0.006;

  camera.position.x +=
    (mouseX * 0.18 - camera.position.x) * 0.015;

  camera.position.y +=
    (-mouseY * 0.12 - camera.position.y) * 0.015;

  centerLight.intensity =
    2.8 + Math.sin(elapsed * 0.8) * 0.35;

  renderer.render(scene, camera);
}

animate();

// =========================================
// RESPONSIVE
// =========================================

function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
}

window.addEventListener('resize', handleResize);

// =========================================
// CLEANUP
// =========================================

window.addEventListener('beforeunload', () => {
  animationRunning = false;

  if (animationFrame !== null) {
    cancelAnimationFrame(animationFrame);
  }

  window.removeEventListener('resize', handleResize);
  window.removeEventListener('pointermove', handlePointerMove);

  if (garden?.dispose) garden.dispose();
  if (memories?.dispose) memories.dispose();
  if (letter?.dispose) letter.dispose();
  if (universe?.dispose) universe.dispose();
  if (finalSecret?.dispose) finalSecret.dispose();

  starGeometry.dispose();
  starMaterial.dispose();

  particleGeometry.dispose();
  particleMaterial.dispose();

  renderer.dispose();

  navigation.remove();
  navigationStyle.remove();

  memoriesContainer.remove();
  letterContainer.remove();
  universeContainer.remove();
  finalSecretContainer.remove();
});
