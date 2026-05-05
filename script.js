// ----------------------------------------------------
// 1. THREE.JS 3D UNIVERSE + FLOATING SHAPES
// ----------------------------------------------------
const canvas = document.querySelector('#bg-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// A. Particles (Stars)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 4000; 
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 25; // Wide spread
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.015,
    color: 0xc084fc, // purple-400
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// B. Floating 3D Geometric Shapes
const shapes = [];
const wireframeMaterial = new THREE.MeshBasicMaterial({ 
    color: 0x60a5fa, // blue-400
    wireframe: true,
    transparent: true,
    opacity: 0.15
});

// Create different geometries
const geometries = [
    new THREE.TorusGeometry(1, 0.4, 16, 50),
    new THREE.IcosahedronGeometry(1.5, 0),
    new THREE.OctahedronGeometry(1.2, 0)
];

// Add shapes to scene at random positions
for(let i = 0; i < 6; i++) {
    const geometry = geometries[Math.floor(Math.random() * geometries.length)];
    const mesh = new THREE.Mesh(geometry, wireframeMaterial);
    
    // Random position within visible range
    mesh.position.x = (Math.random() - 0.5) * 15;
    mesh.position.y = (Math.random() - 0.5) * 15;
    mesh.position.z = (Math.random() - 0.5) * 10 - 5;
    
    // Random rotation
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;
    
    // Assign random rotation speed
    mesh.userData = {
        rx: (Math.random() - 0.5) * 0.01,
        ry: (Math.random() - 0.5) * 0.01,
        rz: (Math.random() - 0.5) * 0.01
    };
    
    scene.add(mesh);
    shapes.push(mesh);
}


camera.position.z = 5;

// Mouse tracking for parallax
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotate particles
    particlesMesh.rotation.y = elapsedTime * 0.02;
    particlesMesh.rotation.x = elapsedTime * 0.01;

    // Rotate and float shapes
    shapes.forEach((shape, index) => {
        shape.rotation.x += shape.userData.rx;
        shape.rotation.y += shape.userData.ry;
        shape.rotation.z += shape.userData.rz;
        
        // Slight bobbing effect
        shape.position.y += Math.sin(elapsedTime * 0.5 + index) * 0.005;
    });

    // Smooth mouse parallax easing
    targetX = mouseX * 0.001;
    targetY = mouseY * 0.001;
    
    scene.rotation.y += 0.02 * (targetX - scene.rotation.y);
    scene.rotation.x += 0.02 * (targetY - scene.rotation.x);

    renderer.render(scene, camera);
}
animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});


// ----------------------------------------------------
// 2. TYPEWRITER EFFECT
// ----------------------------------------------------
const texts = ["Website Developer.", "Digital Marketer.", "Graphic Designer.", "Video Editor."];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
let isDeleting = false;
const typewriterElement = document.getElementById('typewriter');

function type() {
    if(count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    
    if (isDeleting) {
        letter = currentText.slice(0, --index);
    } else {
        letter = currentText.slice(0, ++index);
    }
    
    typewriterElement.textContent = letter + "|";
    
    let typeSpeed = 100;
    
    if (isDeleting) {
        typeSpeed /= 2;
    }
    
    if(!isDeleting && letter.length === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && letter.length === 0) {
        isDeleting = false;
        count++;
        typeSpeed = 500;
    }
    
    setTimeout(type, typeSpeed);
}
type();


// ----------------------------------------------------
// 3. GSAP SCROLL ANIMATIONS
// ----------------------------------------------------
gsap.registerPlugin(ScrollTrigger);

const revealElements = document.querySelectorAll('.gs-reveal');

revealElements.forEach((elem) => {
    gsap.fromTo(elem, 
        { 
            autoAlpha: 0, 
            y: 80,
            scale: 0.95
        }, 
        {
            duration: 1.2, 
            autoAlpha: 1, 
            y: 0, 
            scale: 1,
            ease: "expo.out",
            scrollTrigger: {
                trigger: elem,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});
