// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only enable custom cursor if device has a pointer (not touch)
if (matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Slight delay for the outline for a smooth effect
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Hover effect on links and buttons
    const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, .social-icon');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(0, 210, 255, 0.1)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });
}

// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Sticky Header & Active Link Highlighting
const header = document.querySelector('header');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Header background on scroll
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Active link highlighting
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing once revealed
            // revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// Form Validation placeholder
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simple visual feedback
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Sent Successfully! <i class="fa-solid fa-check"></i>';
        btn.style.background = '#28a745';
        btn.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.3)';
        
        contactForm.reset();
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.boxShadow = '';
        }, 3000);
    });
}

// ------------------------------------------------------------------
// THREE.JS IMPLEMENTATION - CLASSY SPACE ANIMATION
// ------------------------------------------------------------------

// 1. Background Starfield Scene
const bgCanvas = document.getElementById('bg-canvas');
const bgScene = new THREE.Scene();

const bgCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
bgCamera.position.z = 100; // Move camera back

const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
bgRenderer.setSize(window.innerWidth, window.innerHeight);
bgRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create Stars
const starsGeometry = new THREE.BufferGeometry();
const starsCount = window.innerWidth < 768 ? 1500 : 4000;
const starsPosArray = new Float32Array(starsCount * 3);

for(let i = 0; i < starsCount * 3; i+=3) {
    // x, y spread widely, z spread depth
    starsPosArray[i] = (Math.random() - 0.5) * 600;
    starsPosArray[i+1] = (Math.random() - 0.5) * 600;
    starsPosArray[i+2] = (Math.random() - 0.5) * 600;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPosArray, 3));

const starsMaterial = new THREE.PointsMaterial({
    size: 0.8,
    color: 0xffffff,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const starsMesh = new THREE.Points(starsGeometry, starsMaterial);
bgScene.add(starsMesh);

// 2. Hero 3D Object Scene (Planet with Rings)
const heroContainer = document.querySelector('.hero-3d-model');
const heroScene = new THREE.Scene();

const heroCamera = new THREE.PerspectiveCamera(45, heroContainer.clientWidth / heroContainer.clientHeight, 0.1, 100);
heroCamera.position.z = 15;

const heroRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
heroRenderer.setSize(heroContainer.clientWidth, heroContainer.clientHeight);
heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
heroContainer.appendChild(heroRenderer.domElement);

// Create Main Planet
const mainPlanetGeometry = new THREE.SphereGeometry(3, 64, 64);
const mainPlanetMaterial = new THREE.MeshStandardMaterial({
    color: 0x111122,
    emissive: 0x051020,
    roughness: 0.4,
    metalness: 0.8,
});
const mainPlanet = new THREE.Mesh(mainPlanetGeometry, mainPlanetMaterial);

// Main Planet Atmosphere Glow
const atmosphereGeometry = new THREE.SphereGeometry(3.1, 64, 64);
const atmosphereMaterial = new THREE.MeshStandardMaterial({
    color: 0x00aaff,
    transparent: true,
    opacity: 0.15,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
});
const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
mainPlanet.add(atmosphere);

// Main Planet Rings
const ringGeometry = new THREE.RingGeometry(4.5, 6.5, 64);
const ringMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4af37, // Elegant gold
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
    metalness: 0.5,
    roughness: 0.8
});
const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
ringMesh.rotation.x = Math.PI / 2.2;
ringMesh.rotation.y = 0.1;
mainPlanet.add(ringMesh);

// Group for Main Planet
const planetSystem = new THREE.Group();
planetSystem.add(mainPlanet);
// Tilt the whole system
planetSystem.rotation.z = 0.2;
heroScene.add(planetSystem);

// Create Second Planet (Moon)
const moonGeometry = new THREE.SphereGeometry(0.8, 32, 32);
const moonMaterial = new THREE.MeshStandardMaterial({
    color: 0x8899aa,
    emissive: 0x112233,
    roughness: 0.8,
    metalness: 0.2,
});
const moon = new THREE.Mesh(moonGeometry, moonMaterial);
heroScene.add(moon); // Added to scene directly to control its orbit

// Create Third Planet (Distant)
const distantPlanetGeometry = new THREE.SphereGeometry(1.5, 32, 32);
const distantPlanetMaterial = new THREE.MeshStandardMaterial({
    color: 0x331122,
    emissive: 0x220510,
    roughness: 0.6,
    metalness: 0.4,
});
const distantPlanet = new THREE.Mesh(distantPlanetGeometry, distantPlanetMaterial);
distantPlanet.position.set(-6, -4, -5);
heroScene.add(distantPlanet);

// Add Foreground Dust/Asteroids for depth
const dustGeometry = new THREE.BufferGeometry();
const dustCount = 200;
const dustPosArray = new Float32Array(dustCount * 3);
for(let i = 0; i < dustCount * 3; i++) {
    dustPosArray[i] = (Math.random() - 0.5) * 20;
}
dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPosArray, 3));
const dustMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0xd4af37,
    transparent: true,
    opacity: 0.6
});
const dustParticles = new THREE.Points(dustGeometry, dustMaterial);
heroScene.add(dustParticles);


// Cinematic Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2); // Very subtle ambient
heroScene.add(ambientLight);

// Key light - Cool cyan from top right
const keyLight = new THREE.DirectionalLight(0x00d2ff, 2);
keyLight.position.set(10, 10, 5);
heroScene.add(keyLight);

// Fill light - Warm gold from bottom left
const fillLight = new THREE.DirectionalLight(0xd4af37, 1);
fillLight.position.set(-10, -5, 5);
heroScene.add(fillLight);

// Back light - Deep purple for rim lighting
const backLight = new THREE.PointLight(0x5500ff, 3);
backLight.position.set(-5, 5, -10);
heroScene.add(backLight);

// Mouse interaction for Parallax Effect
let mouseX = 0;
let mouseY = 0;

if (matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
}

// Window Resize Handler
window.addEventListener('resize', () => {
    // Update Background
    bgCamera.aspect = window.innerWidth / window.innerHeight;
    bgCamera.updateProjectionMatrix();
    bgRenderer.setSize(window.innerWidth, window.innerHeight);
    
    // Update Hero Object
    if (heroContainer) {
        heroCamera.aspect = heroContainer.clientWidth / heroContainer.clientHeight;
        heroCamera.updateProjectionMatrix();
        heroRenderer.setSize(heroContainer.clientWidth, heroContainer.clientHeight);
    }
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();

    // 1. Animate Starfield (Cinematic slow drift)
    const positions = starsGeometry.attributes.position.array;
    for(let i = 1; i < starsCount * 3; i += 3) {
        positions[i+2] += 0.15; // Much slower, classy drift
        if(positions[i+2] > 100) {
            positions[i+2] = -500;
        }
    }
    starsGeometry.attributes.position.needsUpdate = true;
    starsMesh.rotation.z = elapsedTime * 0.005; // Very slow rotation
    starsMesh.rotation.y = elapsedTime * 0.002;

    // 2. Animate Main Planet System
    mainPlanet.rotation.y = elapsedTime * 0.05;
    ringMesh.rotation.z = elapsedTime * -0.02;
    atmosphere.rotation.y = elapsedTime * -0.03;
    
    // Float main system up and down
    planetSystem.position.y = Math.sin(elapsedTime * 0.8) * 0.3;

    // 3. Orbit the Moon around the Main Planet
    const moonOrbitRadius = 7;
    const moonSpeed = 0.3;
    moon.position.x = planetSystem.position.x + Math.cos(elapsedTime * moonSpeed) * moonOrbitRadius;
    moon.position.z = planetSystem.position.z + Math.sin(elapsedTime * moonSpeed) * moonOrbitRadius;
    moon.position.y = planetSystem.position.y + Math.sin(elapsedTime * moonSpeed * 0.5) * 2; // Slight vertical wobble
    moon.rotation.y = elapsedTime * 0.1;

    // 4. Animate Distant Planet
    distantPlanet.rotation.y = elapsedTime * 0.02;
    distantPlanet.position.y = -4 + Math.sin(elapsedTime * 0.5) * 0.2;

    // 5. Animate Foreground Dust
    dustParticles.rotation.y = elapsedTime * 0.02;
    dustParticles.rotation.x = elapsedTime * 0.01;

    // Mouse Parallax Effect on entire scene
    const targetX = mouseX * 0.8;
    const targetY = mouseY * 0.8;
    
    heroCamera.position.x += (targetX - heroCamera.position.x) * 0.02;
    heroCamera.position.y += (targetY - heroCamera.position.y) * 0.02;
    heroCamera.lookAt(planetSystem.position); // Keep camera focused on main planet

    // Render both scenes
    bgRenderer.render(bgScene, bgCamera);
    heroRenderer.render(heroScene, heroCamera);
}

animate();
