
import * as THREE from 'three';
import { gsap } from 'gsap';

export function createGarden(container) {
  if (!container) throw new Error('Garden container not found');

  // =========================================
  // CONFIGURATION
  // =========================================

  const CONFIG = {
    fireflies: 42,
    stars: 600,
    butterflies: 5,
    petals: 28,
    flowers: 32,
    leaves: 105
  };

  // =========================================
  // SCENE
  // =========================================

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#080d1b');
  scene.fog = new THREE.FogExp2('#080d1b', 0.035);

  const camera = new THREE.PerspectiveCamera(
    48,
    1,
    0.1,
    100
  );

  camera.position.set(0, 3.5, 13);
  camera.lookAt(0, 3, 0);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: 'low-power'
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.4)
  );

  renderer.setSize(
    container.clientWidth || window.innerWidth,
    container.clientHeight || window.innerHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.inset = '0';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.opacity = '0';

  container.appendChild(renderer.domElement);

  // =========================================
  // LIGHTING
  // =========================================

  scene.add(
    new THREE.AmbientLight('#8996c5', 1.15)
  );

  const moonLight = new THREE.DirectionalLight(
    '#b9c9ff',
    1.7
  );

  moonLight.position.set(-5, 9, 5);
  scene.add(moonLight);

  const treeLight = new THREE.PointLight(
    '#e9c98d',
    25,
    13
  );

  treeLight.position.set(0, 5, 0);
  scene.add(treeLight);

  const pinkLight = new THREE.PointLight(
    '#d98fa8',
    13,
    10
  );

  pinkLight.position.set(-4, 2, 3);
  scene.add(pinkLight);

  // =========================================
  // MATERIALS
  // =========================================

  const materials = {
    trunk: new THREE.MeshStandardMaterial({
      color: '#49332e',
      roughness: 0.92
    }),

    branch: new THREE.MeshStandardMaterial({
      color: '#62443a',
      roughness: 0.9
    }),

    leaves: [
      new THREE.MeshStandardMaterial({
        color: '#244c42',
        roughness: 0.85
      }),
      new THREE.MeshStandardMaterial({
        color: '#315b4b',
        roughness: 0.85
      }),
      new THREE.MeshStandardMaterial({
        color: '#416b55',
        roughness: 0.85
      })
    ],

    petal: new THREE.MeshStandardMaterial({
      color: '#d98fa8',
      roughness: 0.65,
      side: THREE.DoubleSide
    }),

    petalLight: new THREE.MeshStandardMaterial({
      color: '#f0b7c8',
      roughness: 0.6,
      side: THREE.DoubleSide
    }),

    flowerCenter: new THREE.MeshStandardMaterial({
      color: '#e9c98d',
      roughness: 0.55
    }),

    ground: new THREE.MeshStandardMaterial({
      color: '#111e24',
      roughness: 1
    }),

    stone: new THREE.MeshStandardMaterial({
      color: '#657078',
      roughness: 0.95
    })
  };

  // =========================================
  // GROUND
  // =========================================

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(11, 64),
    materials.ground
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.12;
  scene.add(ground);

  // =========================================
  // TREE
  // =========================================

  const tree = new THREE.Group();
  scene.add(tree);

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.29, 4.2, 10),
    materials.trunk
  );

  trunk.position.set(0, 2.1, 0);
  tree.add(trunk);

  // Branches

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;

    const length = 1.7 + Math.random() * 0.8;
    const height = 2.6 + Math.random() * 1.3;

    const branch = new THREE.Mesh(
      new THREE.CylinderGeometry(
        0.045,
        0.12,
        length,
        7
      ),
      materials.branch
    );

    branch.position.set(
      Math.cos(angle) * 0.45,
      height,
      Math.sin(angle) * 0.45
    );

    branch.rotation.z = Math.cos(angle) * 0.8;
    branch.rotation.x = Math.sin(angle) * 0.8;

    tree.add(branch);
  }

  // Leaves

  const leafGeometry = new THREE.SphereGeometry(
    0.34,
    8,
    7
  );

  const leafPositions = [];

  for (let i = 0; i < CONFIG.leaves; i++) {
    const leaf = new THREE.Mesh(
      leafGeometry,
      materials.leaves[
        Math.floor(Math.random() * materials.leaves.length)
      ]
    );

    const angle = Math.random() * Math.PI * 2;
    const radius = 0.8 + Math.random() * 1.7;

    const height = 3.5 + Math.random() * 3.4;

    leaf.position.set(
      Math.cos(angle) * radius,
      height,
      Math.sin(angle) * radius
    );

    const scale = 0.65 + Math.random() * 0.8;

    leaf.scale.set(
      scale * 1.1,
      scale,
      scale
    );

    leaf.rotation.set(
      Math.random(),
      Math.random(),
      Math.random()
    );

    tree.add(leaf);

    leafPositions.push({
      mesh: leaf,
      originalY: height,
      phase: Math.random() * Math.PI * 2
    });
  }

  // =========================================
  // GOLDEN TREE PARTICLES
  // =========================================

  const treeParticles = [];

  const goldenGeometry = new THREE.SphereGeometry(
    0.035,
    6,
    6
  );

  const goldenMaterial = new THREE.MeshBasicMaterial({
    color: '#f5d89b'
  });

  for (let i = 0; i < 24; i++) {
    const particle = new THREE.Mesh(
      goldenGeometry,
      goldenMaterial
    );

    particle.position.set(
      (Math.random() - 0.5) * 4,
      2.5 + Math.random() * 5,
      (Math.random() - 0.5) * 2.5
    );

    scene.add(particle);

    treeParticles.push({
      mesh: particle,
      phase: Math.random() * Math.PI * 2
    });
  }

  // =========================================
  // FLOWERS
  // =========================================

  const flowers = new THREE.Group();
  scene.add(flowers);

  const stemMaterial = new THREE.MeshStandardMaterial({
    color: '#426b4d',
    roughness: 0.9
  });

  const stemGeometry = new THREE.CylinderGeometry(
    0.025,
    0.035,
    0.65,
    5
  );

  const flowerPetalGeometry = new THREE.SphereGeometry(
    0.13,
    8,
    7
  );

  const flowerCenterGeometry = new THREE.SphereGeometry(
    0.085,
    8,
    7
  );

  for (let i = 0; i < CONFIG.flowers; i++) {
    const flower = new THREE.Group();

    const angle = Math.random() * Math.PI * 2;
    const radius = 2.2 + Math.random() * 4.2;

    flower.position.set(
      Math.cos(angle) * radius,
      0,
      Math.sin(angle) * radius
    );

    const stem = new THREE.Mesh(
      stemGeometry,
      stemMaterial
    );

    stem.position.y = 0.32;
    flower.add(stem);

    const flowerMaterial =
      Math.random() > 0.5
        ? materials.petal
        : materials.petalLight;

    for (let j = 0; j < 5; j++) {
      const petal = new THREE.Mesh(
        flowerPetalGeometry,
        flowerMaterial
      );

      const petalAngle = (j / 5) * Math.PI * 2;

      petal.position.set(
        Math.cos(petalAngle) * 0.15,
        0.68,
        Math.sin(petalAngle) * 0.15
      );

      petal.scale.set(1, 0.65, 0.8);
      flower.add(petal);
    }

    const center = new THREE.Mesh(
      flowerCenterGeometry,
      materials.flowerCenter
    );

    center.position.y = 0.69;
    flower.add(center);

    flowers.add(flower);
  }

  // =========================================
  // GARDEN PATH
  // =========================================

  const path = new THREE.Group();
  scene.add(path);

  for (let i = 0; i < 9; i++) {
    const stone = new THREE.Mesh(
      new THREE.BoxGeometry(
        0.8 + Math.random() * 0.2,
        0.12,
        0.65
      ),
      materials.stone
    );

    stone.position.set(
      (Math.random() - 0.5) * 0.35,
      0,
      2.5 + i * 0.9
    );

    stone.rotation.y = (Math.random() - 0.5) * 0.2;

    path.add(stone);
  }

  // =========================================
  // FIREFLIES
  // =========================================

  const fireflies = [];

  const fireflyGeometry = new THREE.SphereGeometry(
    0.045,
    7,
    7
  );

  const fireflyMaterial = new THREE.MeshBasicMaterial({
    color: '#ffe6a8'
  });

  for (let i = 0; i < CONFIG.fireflies; i++) {
    const group = new THREE.Group();

    const glow = new THREE.Mesh(
      fireflyGeometry,
      fireflyMaterial
    );

    group.add(glow);

    const light = new THREE.PointLight(
      '#f5d99a',
      0.7,
      1.5
    );

    group.add(light);

    const x = (Math.random() - 0.5) * 12;
    const y = 0.7 + Math.random() * 5;
    const z = (Math.random() - 0.5) * 7;

    group.position.set(x, y, z);

    scene.add(group);

    fireflies.push({
      group,
      light,
      baseX: x,
      baseY: y,
      baseZ: z,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.8,
      amplitude: 0.3 + Math.random() * 0.5
    });
  }

  // =========================================
  // DISTANT STARS
  // =========================================

  const starPositions = new Float32Array(
    CONFIG.stars * 3
  );

  const starSizes = new Float32Array(CONFIG.stars);

  const starPhases = [];

  for (let i = 0; i < CONFIG.stars; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 12 + Math.random() * 15;

    starPositions[i * 3] =
      Math.cos(angle) * radius;

    starPositions[i * 3 + 1] =
      4 + Math.random() * 13;

    starPositions[i * 3 + 2] =
      -8 - Math.random() * 15;

    starSizes[i] = 0.04 + Math.random() * 0.07;

    starPhases.push(Math.random() * Math.PI * 2);
  }

  const starGeometry = new THREE.BufferGeometry();

  starGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(starPositions, 3)
  );

  starGeometry.setAttribute(
    'size',
    new THREE.BufferAttribute(starSizes, 1)
  );

  const starMaterial = new THREE.PointsMaterial({
    color: '#f5dfba',
    size: 0.075,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
    depthWrite: false
  });

  const stars = new THREE.Points(
    starGeometry,
    starMaterial
  );

  scene.add(stars);

  // =========================================
  // BUTTERFLIES
  // =========================================

  const butterflies = [];

  const butterflyBodyGeometry = new THREE.CapsuleGeometry(
    0.035,
    0.19,
    3,
    5
  );

  const butterflyBodyMaterial = new THREE.MeshBasicMaterial({
    color: '#302a3c'
  });

  const wingGeometry = new THREE.CircleGeometry(
    0.19,
    12
  );

  const butterflyColors = [
    '#e9a6c0',
    '#e9c98d',
    '#b6c6ed',
    '#d9b5d9'
  ];

  for (let i = 0; i < CONFIG.butterflies; i++) {
    const butterfly = new THREE.Group();

    const body = new THREE.Mesh(
      butterflyBodyGeometry,
      butterflyBodyMaterial
    );

    body.rotation.x = Math.PI / 2;
    butterfly.add(body);

    const wingMaterial = new THREE.MeshBasicMaterial({
      color: butterflyColors[
        i % butterflyColors.length
      ],
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9
    });

    const leftPivot = new THREE.Group();
    const rightPivot = new THREE.Group();

    const leftWing = new THREE.Mesh(
      wingGeometry,
      wingMaterial
    );

    const rightWing = new THREE.Mesh(
      wingGeometry,
      wingMaterial
    );

    leftWing.position.x = -0.16;
    rightWing.position.x = 0.16;

    leftPivot.add(leftWing);
    rightPivot.add(rightWing);

    butterfly.add(leftPivot);
    butterfly.add(rightPivot);

    leftPivot.position.x = -0.035;
    rightPivot.position.x = 0.035;

    butterfly.position.set(
      (Math.random() - 0.5) * 7,
      2 + Math.random() * 3,
      (Math.random() - 0.5) * 5
    );

    scene.add(butterfly);

    butterflies.push({
      group: butterfly,
      leftPivot,
      rightPivot,
      baseX: butterfly.position.x,
      baseY: butterfly.position.y,
      baseZ: butterfly.position.z,
      phase: Math.random() * Math.PI * 2,
      speed: 0.5 + Math.random() * 0.45,
      radius: 0.5 + Math.random() * 0.8
    });
  }

  // =========================================
  // FLOATING PETALS
  // =========================================

  const floatingPetals = [];

  const floatingPetalGeometry = new THREE.SphereGeometry(
    0.075,
    7,
    5
  );

  const floatingPetalMaterials = [
    new THREE.MeshBasicMaterial({
      color: '#d98fa8',
      transparent: true,
      opacity: 0.85
    }),

    new THREE.MeshBasicMaterial({
      color: '#f0b7c8',
      transparent: true,
      opacity: 0.8
    }),

    new THREE.MeshBasicMaterial({
      color: '#e9c98d',
      transparent: true,
      opacity: 0.65
    })
  ];

  for (let i = 0; i < CONFIG.petals; i++) {
    const petal = new THREE.Mesh(
      floatingPetalGeometry,
      floatingPetalMaterials[
        i % floatingPetalMaterials.length
      ]
    );

    const x = (Math.random() - 0.5) * 11;
    const y = 1 + Math.random() * 6;
    const z = (Math.random() - 0.5) * 7;

    petal.position.set(x, y, z);

    petal.scale.set(
      1.4,
      0.65,
      0.4
    );

    scene.add(petal);

    floatingPetals.push({
      mesh: petal,
      baseX: x,
      baseY: y,
      baseZ: z,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.6,
      rotationSpeed: (Math.random() - 0.5) * 1.5
    });
  }

  // =========================================
  // ANIMATION
  // =========================================

  let running = false;
  let started = false;
  let animationFrame = null;
  let elapsed = 0;

  const clock = new THREE.Clock();

  function animate() {
    if (!running) return;

    animationFrame = requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.04);
    elapsed += delta;

    // Tree movement

    tree.rotation.y = Math.sin(elapsed * 0.15) * 0.035;

    leafPositions.forEach((item) => {
      item.mesh.position.y =
        item.originalY +
        Math.sin(elapsed * 0.8 + item.phase) * 0.025;
    });

    // Fireflies

    fireflies.forEach((item) => {
      const t = elapsed * item.speed + item.phase;

      item.group.position.x =
        item.baseX + Math.sin(t) * item.amplitude;

      item.group.position.y =
        item.baseY + Math.sin(t * 1.4) * 0.35;

      item.group.position.z =
        item.baseZ + Math.cos(t * 0.8) * 0.35;

      const pulse =
        0.35 + (Math.sin(t * 2) + 1) * 0.35;

      item.light.intensity = pulse;
    });

    // Golden tree particles

    treeParticles.forEach((item) => {
      const t = elapsed + item.phase;

      item.mesh.position.y +=
        Math.sin(t * 1.5) * 0.0015;

      item.mesh.material.opacity =
        0.5 + Math.sin(t * 2) * 0.3;
    });

    // Butterflies

    butterflies.forEach((item) => {
      const t = elapsed * item.speed + item.phase;

      item.group.position.x =
        item.baseX + Math.sin(t) * item.radius;

      item.group.position.y =
        item.baseY + Math.sin(t * 1.7) * 0.35;

      item.group.position.z =
        item.baseZ + Math.cos(t * 0.8) * 0.6;

      item.group.rotation.y =
        Math.sin(t) * 0.35;

      const wingMotion = Math.sin(t * 13) * 0.85;

      item.leftPivot.rotation.y = wingMotion;
      item.rightPivot.rotation.y = -wingMotion;
    });

    // Floating petals

    floatingPetals.forEach((item) => {
      const t = elapsed * item.speed + item.phase;

      item.mesh.position.x =
        item.baseX + Math.sin(t) * 0.7;

      item.mesh.position.y =
        item.baseY + Math.sin(t * 0.7) * 0.5;

      item.mesh.position.z =
        item.baseZ + Math.cos(t * 0.6) * 0.4;

      item.mesh.rotation.x += delta * item.rotationSpeed;
      item.mesh.rotation.y += delta * 0.35;

      if (item.mesh.position.x > 7) {
        item.mesh.position.x = -7;
      }
    });

    // Stars twinkle

    starMaterial.opacity =
      0.72 + Math.sin(elapsed * 0.7) * 0.12;

    // Gentle lighting

    treeLight.intensity =
      24 + Math.sin(elapsed * 0.8) * 2;

    pinkLight.intensity =
      12 + Math.sin(elapsed * 0.6) * 2;

    renderer.render(scene, camera);
  }

  // =========================================
  // RESIZE
  // =========================================

  function resize() {
    const width =
      container.clientWidth || window.innerWidth;

    const height =
      container.clientHeight || window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 1.4)
    );
  }

  window.addEventListener('resize', resize);

  // =========================================
  // ENTER
  // =========================================

  function enter() {
    if (started) return;

    started = true;
    running = true;

    clock.start();
    animate();

    gsap.to(renderer.domElement, {
      opacity: 1,
      duration: 2.2,
      ease: 'power2.inOut'
    });

    gsap.fromTo(
      camera.position,
      {
        x: 0,
        y: 2.2,
        z: 17
      },
      {
        x: 0,
        y: 3.5,
        z: 13,
        duration: 4,
        ease: 'power3.out'
      }
    );
  }

  // =========================================
  // DISPOSE
  // =========================================

  function dispose() {
    running = false;

    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    window.removeEventListener('resize', resize);

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(renderer.domElement);

    scene.traverse((object) => {
      if (object.geometry) {
        object.geometry.dispose();
      }

      if (object.material) {
        const objectMaterials = Array.isArray(object.material)
          ? object.material
          : [object.material];

        objectMaterials.forEach((material) => {
          material.dispose();
        });
      }
    });

    renderer.dispose();

    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  }

  // =========================================
  // RETURN
  // =========================================

  return {
    enter,
    dispose
  };
}
