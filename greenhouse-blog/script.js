function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// LIVE WALLPAPER ANIMATION
function createLiveWallpaper() {
  const wallpaper = document.getElementById('liveWallpaper');

  // Create floating particles
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.width = (Math.random() * 20 + 10) + 'px';
    particle.style.height = particle.style.width;
    particle.style.animationDelay = Math.random() * 8 + 's';
    wallpaper.appendChild(particle);
  }

  // Create expanding waves
  for (let i = 0; i < 15; i++) {
    const wave = document.createElement('div');
    wave.className = 'wave';
    wave.style.left = Math.random() * 100 + '%';
    wave.style.top = Math.random() * 100 + '%';
    wave.style.width = (Math.random() * 100 + 50) + 'px';
    wave.style.height = wave.style.width;
    wave.style.animationDelay = Math.random() * 6 + 's';
    wallpaper.appendChild(wave);
  }

  // Create heat distortion waves
  for (let i = 0; i < 30; i++) {
    const heatWave = document.createElement('div');
    heatWave.className = 'heat-wave';
    heatWave.style.left = Math.random() * 100 + '%';
    heatWave.style.top = Math.random() * 100 + '%';
    heatWave.style.animationDelay = Math.random() * 4 + 's';
    wallpaper.appendChild(heatWave);
  }
}

// Initialize live wallpaper when page loads
document.addEventListener('DOMContentLoaded', () => {
  createLiveWallpaper();
  revealOnScroll();
});

// SCROLL REVEAL ANIMATION WITH RANDOM EFFECTS
const cards = document.querySelectorAll(".card");

// Random transition effects
const transitionEffects = [
  'slide-left', 'slide-right'
];

const revealTimeouts = new WeakMap();

function getRandomEffect() {
  return transitionEffects[Math.floor(Math.random() * transitionEffects.length)];
}

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;

  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const top = rect.top;
    const bottom = rect.bottom;
    const visible = top < trigger && bottom > 0;
    const currentEffect = transitionEffects.find(effect => card.classList.contains(effect));

    const pendingTimer = revealTimeouts.get(card);

    if (visible && !card.classList.contains("show")) {
      const effect = getRandomEffect();
      card.dataset.transitionEffect = effect;
      card.classList.remove("slide-left-hide", "slide-right-hide");

      if (pendingTimer) {
        clearTimeout(pendingTimer);
      }

      const timer = setTimeout(() => {
        card.classList.add("show", effect);
        revealTimeouts.delete(card);
      }, index * 150 + Math.random() * 300); // Random staggered delay

      revealTimeouts.set(card, timer);
    }

    if (!visible) {
      if (pendingTimer) {
        clearTimeout(pendingTimer);
        revealTimeouts.delete(card);
      }

      if (card.classList.contains("show")) {
        const hideEffect = currentEffect || card.dataset.transitionEffect || getRandomEffect();
        card.classList.remove("show", "slide-left", "slide-right");
        card.classList.add(`${hideEffect}-hide`);
        card.removeAttribute("data-transition-effect");
      }
    }
  });
}

// METER & COUNTERS
const co2Slider = document.getElementById("co2-slider");
const meterFill = document.querySelector(".meter-fill");
const co2Value = document.getElementById("co2-value");
const warmingText = document.getElementById("warming-text");
const stats = document.querySelectorAll(".stat-value[data-target]");

function updateMeter() {
  const value = Number(co2Slider.value);
  const ratio = (value - 280) / (420 - 280);
  const warming = (0.6 + ratio * 1.0).toFixed(1);

  co2Value.textContent = value;
  warmingText.textContent = `Estimated warming ~${warming}°C`;
  meterFill.style.width = `${ratio * 100}%`;
}

function animateCounters() {
  const trigger = window.innerHeight * 0.9;

  stats.forEach(stat => {
    if (stat.dataset.animated) return;
    const top = stat.getBoundingClientRect().top;

    if (top < trigger) {
      stat.dataset.animated = "true";
      const end = Number(stat.dataset.target);
      if (!Number.isFinite(end)) return;
      let current = 0;
      const step = Math.max(1, Math.round(end / 30));

      const interval = setInterval(() => {
        current += step;
        if (current >= end) {
          stat.textContent = end;
          clearInterval(interval);
        } else {
          stat.textContent = current;
        }
      }, 25);
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("scroll", animateCounters);

const interactiveSlides = document.querySelectorAll('.interactive-slide');
interactiveSlides.forEach(slide => {
  slide.addEventListener('click', event => {
    if (!event.target.classList.contains('slide-action')) return;
    slide.classList.toggle('active');
  });
});

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (scrollTop / height) * 100;
  document.querySelector(".progress").style.width = scrolled + "%";
});

co2Slider.addEventListener("input", updateMeter);

// QUIZ INTERACTION
const quizResponse = document.getElementById("quiz-response");
const quizReset = document.getElementById("quiz-reset");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizProgress = document.getElementById("quiz-progress");

const quizQuestions = [
  {
    question: "Which gas is the biggest contributor to the enhanced greenhouse effect?",
    options: ["Solar particles", "Carbon dioxide (CO₂)", "Water vapor", "Nitrogen"],
    correct: 1,
    explanation: "CO₂ is the main greenhouse gas from human activity driving today’s warming."
  },
  {
    question: "What happens when too much heat is trapped in the atmosphere?",
    options: ["The atmosphere cools", "Nothing changes", "Global temperatures rise", "The sun gets weaker"],
    correct: 2,
    explanation: "Trapped heat raises global temperatures, which changes weather and melts ice."
  },
  {
    question: "Which action most directly reduces greenhouse gas emissions?",
    options: ["Switching to renewable energy", "Watching more videos", "Opening windows", "Using more plastic bags"],
    correct: 0,
    explanation: "Renewable energy replaces fossil fuels, cutting CO₂ emissions at the source."
  },
  {
    question: "The greenhouse effect is like a blanket around Earth. What does that blanket represent?",
    options: ["Clouds only", "The ozone layer", "Air pressure", "Greenhouse gases"],
    correct: 3,
    explanation: "The blanket is made of greenhouse gases that trap heat in the atmosphere."
  }
];

let currentQuestion = 0;

function loadQuizQuestion() {
  const current = quizQuestions[currentQuestion];
  quizQuestionEl.textContent = current.question;
  quizResponse.textContent = "Choose an answer to see why.";
  quizProgress.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  quizOptionsEl.innerHTML = current.options.map((option, index) =>
    `<button class="quiz-option" data-index="${index}">${option}</button>`
  ).join("");

  const quizOptions = document.querySelectorAll(".quiz-option");
  quizOptions.forEach(option => {
    option.addEventListener("click", () => {
      const selectedIndex = Number(option.dataset.index);
      const isCorrect = selectedIndex === current.correct;

      quizOptions.forEach(btn => {
        btn.disabled = true;
        btn.classList.remove("correct", "wrong");
      });

      option.classList.add(isCorrect ? "correct" : "wrong");
      quizResponse.textContent = isCorrect
        ? `Correct! ${current.explanation}`
        : `Not quite. ${current.explanation}`;
    });
  });
}

quizReset.addEventListener("click", () => {
  currentQuestion = (currentQuestion + 1) % quizQuestions.length;
  loadQuizQuestion();
});

loadQuizQuestion();

// EMISSION SOURCES DATA
const emissionDetails = {
  energy: "Energy production, heating, and transportation are the largest drivers of climate change, accounting for nearly 3/4 of all emissions. Coal, oil, and natural gas combustion release massive amounts of CO₂.",
  agriculture: "Livestock farming (especially cattle) produces methane, a greenhouse gas 28x more potent than CO₂. Rice paddies and fertilizers also release significant emissions.",
  industry: "Manufacturing cement, steel, and chemicals requires immense energy. These industries are energy-intensive and hard to decarbonize.",
  waste: "Landfills produce methane as organic waste decomposes. Waste treatment and disposal contribute significantly to emissions."
};

// EMISSION SOURCE INTERACTION
const emissionSources = document.querySelectorAll(".emission-source");
const emissionDetailsDiv = document.getElementById("emission-details");
const emissionDetailText = document.getElementById("emission-detail-text");

emissionSources.forEach(source => {
  source.addEventListener("click", () => {
    const sector = source.dataset.sector;
    const percentage = source.dataset.percentage;
    
    emissionDetailsDiv.style.display = "block";
    emissionDetailText.innerHTML = `<strong>${sector.charAt(0).toUpperCase() + sector.slice(1)} (${percentage}%):</strong> ${emissionDetails[sector]}`;
    
    emissionSources.forEach(s => s.style.borderColor = "rgba(0, 212, 255, 0.2)");
    source.style.borderColor = "#ff4444";
  });
});

// EMISSIONS BAR ANIMATION ON SCROLL
function animateEmissions() {
  const trigger = window.innerHeight * 0.8;
  
  emissionSources.forEach((source, index) => {
    if (source.dataset.animated) return;
    const top = source.getBoundingClientRect().top;
    
    if (top < trigger) {
      source.dataset.animated = "true";
      const fill = source.querySelector(".emission-fill");
      const percentage = source.dataset.percentage;
      
      setTimeout(() => {
        fill.style.width = percentage + "%";
      }, index * 100);
    }
  });
}

window.addEventListener("scroll", animateEmissions);

// CARBON CALCULATOR
const electricityInput = document.getElementById("electricity");
const drivingInput = document.getElementById("driving");
const flightsInput = document.getElementById("flights");
const meatInput = document.getElementById("meat");
const carbonResult = document.getElementById("carbon-result");

function updateCarbon() {
  // Calculate CO2 emissions
  const electricity = (electricityInput.value * 12 * 0.385) / 1000; // kg to metric tons
  const driving = (drivingInput.value * 12 * 0.411) / 1000;
  const flights = (flightsInput.value * 90) / 1000;
  const meat = (meatInput.value * 52 * 6.61) / 1000;

  const total = (electricity + driving + flights + meat).toFixed(2);
  carbonResult.textContent = total;

  // Update displays
  document.getElementById("electricity-display").textContent = electricityInput.value + " kWh";
  document.getElementById("driving-display").textContent = drivingInput.value + " miles";
  document.getElementById("flights-display").textContent = flightsInput.value + " hours";
  document.getElementById("meat-display").textContent = meatInput.value + " meals";
}

function showReductions() {
  alert("💡 Ways to reduce your footprint:\n\n🚗 Switch to electric vehicle or carpool\n⚡ Use renewable energy\n✈️ Take fewer flights\n🥗 Eat more plant-based meals\n💡 Use LED bulbs\n🏠 Improve home insulation\n\nEvery action counts!");
}

electricityInput.addEventListener("input", updateCarbon);
drivingInput.addEventListener("input", updateCarbon);
flightsInput.addEventListener("input", updateCarbon);
meatInput.addEventListener("input", updateCarbon);

updateCarbon();

// CHALLENGES
const challengeCards = document.querySelectorAll(".challenge-card");
const activitiesCompleted = document.getElementById("activities-completed");
const achievementFill = document.getElementById("achievement-fill");
let completedCount = 0;

function completeChallenge(btn) {
  const card = btn.closest(".challenge-card");
  
  if (card.classList.contains("completed")) {
    card.classList.remove("completed");
    btn.textContent = "✓ Complete";
    completedCount--;
  } else {
    card.classList.add("completed");
    btn.textContent = "✓ Done!";
    completedCount++;
    celebrateCompletion();
  }
  
  activitiesCompleted.textContent = completedCount;
  const percentage = (completedCount / 6) * 100;
  achievementFill.style.width = percentage + "%";
}

function celebrateCompletion() {
  if (typeof confetti !== "undefined") {
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.6 }
    });
  }
}

// 3D GREENHOUSE EFFECT SIMULATION
const worldMapContainer = document.querySelector('.world-map');
const canvas3dElement = document.getElementById('globeCanvas');
const co2SimulationInput = document.getElementById("co2-simulation");
const co2LevelDisplay = document.getElementById("co2-level-display");
const simTempDisplay = document.getElementById("sim-temp");
const simTrappedDisplay = document.getElementById("sim-trapped");
const simMessage = document.getElementById("sim-message");

let scene, camera, renderer, earth, sunRays, heatRays, atmosphere;
let rayCount = 0;
let trappedHeatIntensity = 0;
let heatSprites = [];
const hotspots = [
  { lat: 14.6, lon: -61.0 }, // Caribbean
  { lat: 51.5, lon: -0.1 },  // London
  { lat: 40.7, lon: -74.0 }, // NYC
  { lat: 35.7, lon: 139.7 }, // Tokyo
  { lat: -33.9, lon: 151.2 },// Sydney
  { lat: 28.6, lon: 77.2 },  // Delhi
  { lat: -1.3, lon: 36.8 }   // Nairobi
];

function initSimulation() {
  // Scene setup
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x020615);

  // Camera
  camera = new THREE.PerspectiveCamera(
    65,
    worldMapContainer.clientWidth / worldMapContainer.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 0, 3.8);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas: canvas3dElement, antialias: true, alpha: true });
  renderer.setSize(worldMapContainer.clientWidth, worldMapContainer.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.setClearColor(0x020615, 1);
  canvas3dElement.style.width = '100%';
  canvas3dElement.style.height = '100%';

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0x99bbff, 0x080820, 0.35);
  scene.add(hemiLight);
  const directional = new THREE.DirectionalLight(0xffffff, 1.3);
  directional.position.set(5, 3, 5);
  scene.add(directional);
  const fillLight = new THREE.DirectionalLight(0x3366ff, 0.25);
  fillLight.position.set(-5, 2, -3);
  scene.add(fillLight);

  // Star field background
  createStarField();

  // Load earth textures (higher-detail day/night textures and clouds)
  const loader = new THREE.TextureLoader();
  const urls = {
    map: 'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
    normal: 'https://threejs.org/examples/textures/planets/earth_normal_2048.jpg',
    specular: 'https://threejs.org/examples/textures/planets/earth_specular_2048.jpg',
    clouds: 'https://threejs.org/examples/textures/planets/earth_clouds_1024.png',
    lights: 'https://threejs.org/examples/textures/planets/earth_lights_2048.png'
  };

  function loadTexture(url) {
    return new Promise((resolve, reject) => {
      loader.load(url, texture => {
        if (texture.encoding) texture.encoding = THREE.sRGBEncoding;
        resolve(texture);
      }, undefined, reject);
    });
  }

  Promise.all([
    loadTexture(urls.map),
    loadTexture(urls.normal),
    loadTexture(urls.specular),
    loadTexture(urls.lights),
    loadTexture(urls.clouds)
  ]).then(([mapTexture, normalTexture, specularTexture, lightsTexture, cloudTex]) => {
    // Ensure correct color encoding for display
    if (mapTexture) mapTexture.encoding = THREE.sRGBEncoding;
    if (cloudTex) cloudTex.encoding = THREE.sRGBEncoding;
    if (lightsTexture) lightsTexture.encoding = THREE.sRGBEncoding;

    const earthMaterial = new THREE.MeshStandardMaterial({
      map: mapTexture,
      normalMap: normalTexture,
      roughnessMap: specularTexture,
      roughness: 0.7,
      metalness: 0.0,
      emissiveMap: lightsTexture,
      emissive: new THREE.Color(0x101020),
      emissiveIntensity: 0.9
    });

    if (earth) {
      earth.material.dispose();
      earth.material = earthMaterial;
    }

    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    const cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(1.018, 64, 64), cloudMat);
    cloudMesh.name = 'clouds';
    scene.add(cloudMesh);
  }).catch(error => {
    console.error('Earth texture load failed:', error);
  });

  // Earth (sphere) - placeholder, will be replaced with textured version
  const geometry = new THREE.SphereGeometry(1, 64, 64);
  const material = new THREE.MeshPhongMaterial({
    color: 0x2e5f8f,
    emissive: 0x0a0a1a,
    shininess: 20,
    wireframe: false
  });
  earth = new THREE.Mesh(geometry, material);
  scene.add(earth);

  // Atmosphere halo - subtle glow around Earth
  const atmosphereGeometry = new THREE.SphereGeometry(1.08, 64, 64);
  const atmosphereMaterial = new THREE.MeshBasicMaterial({
    color: 0x73b3ff,
    transparent: true,
    opacity: 0.12,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending
  });
  atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
  scene.add(atmosphere);

  // Create heat sprites (projected hotspots) using additive sprites
  const spriteTex = createHeatTexture();
  hotspots.forEach(h => {
    const mat = new THREE.SpriteMaterial({ map: spriteTex, color: 0xff4444, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    const pos = latLonToVector3(h.lat, h.lon, 1.01);
    sprite.position.copy(pos);
    sprite.scale.set(0.6, 0.6, 0.6);
    scene.add(sprite);
    heatSprites.push(sprite);
  });

  // Create sun rays container
  sunRays = new THREE.Group();
  scene.add(sunRays);

  // Create heat rays container
  heatRays = new THREE.Group();
  scene.add(heatRays);

  // Initial sun rays
  createSunRays();

  // Animation loop
  animate();
  window.addEventListener("resize", onWindowResize);
}

function createSunRays() {
  // Clear existing rays
  sunRays.children.forEach(child => sunRays.remove(child));
  heatRays.children.forEach(child => heatRays.remove(child));

  const rayCount = 14;

  for (let i = 0; i < rayCount; i++) {
    const angle = (i / rayCount) * Math.PI * 2;
    const rayGeometry = new THREE.BufferGeometry();
    const rayPositions = new Float32Array([
      Math.cos(angle) * 4,
      Math.sin(angle) * 4,
      0,
      Math.cos(angle) * 1.3,
      Math.sin(angle) * 1.3,
      0
    ]);
    rayGeometry.setAttribute("position", new THREE.BufferAttribute(rayPositions, 3));

    const rayMaterial = new THREE.LineBasicMaterial({
      color: 0xffcc77,
      linewidth: 2,
      transparent: true,
      opacity: 0.65
    });
    const ray = new THREE.Line(rayGeometry, rayMaterial);
    sunRays.add(ray);
  }
}

function updateHeatTrapping(co2Level) {
  // Clear heat rays
  const n = Number(co2Level);
  const safe = Number.isFinite(n) ? n : (co2SimulationInput && Number(co2SimulationInput.value)) || 50;
  const intensity = safe / 100;
  trappedHeatIntensity = intensity;

  // Update heat sprites: scale + opacity (if present)
  if (heatSprites && heatSprites.length) {
    heatSprites.forEach((s, i) => {
      const scale = 0.4 + intensity * 1.6 * (0.8 + Math.sin(i * 2 + Date.now() * 0.002) * 0.2);
      s.scale.set(scale, scale, scale);
      if (s.material) s.material.opacity = Math.min(0.9, 0.2 + intensity * 1.2);
    });
  }

  // Atmosphere glow increases with CO2 (guarding for material types)
  if (atmosphere && atmosphere.material) {
    if (atmosphere.material.uniforms) {
      atmosphere.material.uniforms.c.value = 0.45 - intensity * 0.25;
      atmosphere.material.uniforms.p.value = 1.8 + intensity * 1.2;
    } else {
      atmosphere.material.opacity = 0.08 + intensity * 0.35;
    }
  }

  // make earth slightly emissive where heat is high
  if (earth && earth.material) {
    if (earth.material.emissive) earth.material.emissive.setHex(0x000000);
    if (typeof earth.material.emissiveIntensity !== 'undefined') earth.material.emissiveIntensity = intensity * 0.25;
  }
}

function updateSimulationStats(co2Level) {
  const inputValue = Number(co2Level);
  const slider = document.getElementById('co2-simulation');
  const sliderValue = slider ? Number(slider.value || 50) : 50;
  const fallback = Number.isFinite(sliderValue) ? sliderValue : 50;
  const rawValue = Number.isFinite(inputValue) ? inputValue : fallback;
  const percentage = Math.min(100, Math.max(0, rawValue));

  co2LevelDisplay.textContent = `${Math.round(percentage)}%`;

  const tempIncrease = (percentage / 100) * 3;
  const tempValueC = 0.3 + tempIncrease;
  const tempValueF = Number.isFinite(tempValueC) ? tempValueC * 9 / 5 : 0.54;
  const tempText = Number.isFinite(tempValueC) && Number.isFinite(tempValueF)
    ? `${tempValueC.toFixed(1)}°C (${tempValueF.toFixed(1)}°F)`
    : `0.3°C (0.5°F)`;
  simTempDisplay.textContent = tempText;

  const trappedPercentage = Number.isFinite(percentage) ? Math.round(percentage * 0.8) : 40;
  const trappedTempC = (trappedPercentage / 100) * 3;
  const trappedTempF = Number.isFinite(trappedTempC) ? trappedTempC * 9 / 5 : 1.2;
  simTrappedDisplay.textContent = `${trappedPercentage}% (≈${trappedTempC.toFixed(2)}°C / ${trappedTempF.toFixed(2)}°F)`;

  if (percentage < 33) {
    simMessage.textContent = "🟢 Low CO₂. Earth's climate is stable.";
  } else if (percentage < 66) {
    simMessage.textContent = "🟡 Moderate CO₂. Earth is warming noticeably.";
  } else {
    simMessage.textContent = "🔴 High CO₂. Significant warming and climate disruption!";
  }
}

function animate() {
  requestAnimationFrame(animate);

  if (earth) earth.rotation.y += 0.001 + trappedHeatIntensity * 0.0008;
  if (atmosphere) atmosphere.rotation.y = earth.rotation.y * 1.02;

  heatSprites.forEach(s => s.lookAt(camera.position));

  const clouds = scene.getObjectByName('clouds');
  if (clouds) clouds.rotation.y += 0.0015 + trappedHeatIntensity * 0.0005;

  const stars = scene.getObjectByName('starField');
  if (stars) stars.rotation.y += 0.00003;

  if (sunRays) sunRays.children.forEach((ray, i) => {
    const pulse = Math.sin(Date.now() * 0.003 + i) * 0.1;
    ray.material.opacity = 0.55 + pulse * 0.25;
  });

  renderer.render(scene, camera);
}

function onWindowResize() {
  const width = worldMapContainer.clientWidth;
  const height = worldMapContainer.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function createStarField() {
  const starGeometry = new THREE.BufferGeometry();
  const starCount = 1200;
  const positions = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount; i++) {
    const radius = 45 + Math.random() * 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    positions[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * radius;
    positions[i * 3 + 2] = Math.cos(phi) * radius;
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.75,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });
  const starField = new THREE.Points(starGeometry, starMaterial);
  starField.name = 'starField';
  scene.add(starField);
}

// Helper: create a soft radial gradient used for heat sprite texture
function createHeatTexture(size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size; const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
  grad.addColorStop(0, 'rgba(255,200,120,1)');
  grad.addColorStop(0.2, 'rgba(255,120,80,0.9)');
  grad.addColorStop(0.45, 'rgba(255,68,68,0.6)');
  grad.addColorStop(1, 'rgba(26,10,10,0)');
  ctx.fillStyle = grad; ctx.fillRect(0,0,size,size);
  const tex = new THREE.CanvasTexture(c); tex.needsUpdate = true; return tex;
}

// Convert lat/lon to Vector3 on sphere
function latLonToVector3(lat, lon, radius=1) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

// Add simple drag-to-rotate controls for the globe
(function addGlobeDragControls(){
  let isDown = false, startX=0, startY=0, startRotY=0, startRotX=0;
  canvas3dElement.addEventListener('pointerdown', e=>{ isDown=true; startX=e.clientX; startY=e.clientY; startRotY = earth ? earth.rotation.y : 0; startRotX = earth ? earth.rotation.x : 0; canvas3dElement.setPointerCapture(e.pointerId); });
  window.addEventListener('pointermove', e=>{ if(!isDown || !earth) return; const dx = (e.clientX - startX)/300; const dy = (e.clientY - startY)/300; earth.rotation.y = startRotY + dx; earth.rotation.x = Math.max(-0.8, Math.min(0.8, startRotX + dy)); });
  window.addEventListener('pointerup', e=>{ isDown=false; try{ canvas3dElement.releasePointerCapture(e.pointerId);}catch(e){} });
})();

// Initialize simulation when page loads
window.addEventListener("load", () => {
  if (canvas3dElement) {
    setTimeout(() => initSimulation(), 500);
  }
});

// Handle CO2 slider
co2SimulationInput.addEventListener("input", (e) => {
  const rawValue = e.target.value;
  console.debug("CO2 slider input", { rawValue });
  const co2Level = Number(rawValue);
  updateHeatTrapping(co2Level);
  updateSimulationStats(co2Level);
});

// Initialize stats from current slider value
if (co2SimulationInput) {
  const initVal = Number(co2SimulationInput.value || 50);
  console.debug("Initializing simulation stats", { initVal });
  updateHeatTrapping(initVal);
  updateSimulationStats(initVal);
}
