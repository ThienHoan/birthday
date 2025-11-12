// ============================
// Configuration
// ============================
const CONFIG = {
    password: '12112004', // Thay đổi mật khẩu tại đây (ví dụ: ngày sinh ddmmyyyy)
    yourName: 'Đại Ca', // Tên của bạn
    herName: 'NeNe', // Tên của bạn gái
    typedMessages: [
        'Chào Nene, em gái đệ của Đại ca! 💕',
        'Hôm nay là một ngày đặc biệt...',
        'Là ngày sinh nhật của Nene! 🎂',
        'Đại ca đã chuẩn bị những điều này dành cho Nene...',
        'Hãy cuộn xuống để xem nhé! 👇'
    ]
};

// ============================
// Variables
// ============================
let musicPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

// ============================
// Login Functionality
// ============================
document.getElementById('loginBtn').addEventListener('click', checkPassword);
document.getElementById('passwordInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
    const input = document.getElementById('passwordInput').value;
    const errorMsg = document.getElementById('errorMessage');
    
    if (input === CONFIG.password) {
        // Success animation
        gsap.to('#loginScreen', {
            scale: 0,
            opacity: 0,
            duration: 0.8,
            ease: 'back.in',
            onComplete: () => {
                document.getElementById('loginScreen').classList.add('hidden');
                document.getElementById('mainContent').classList.remove('hidden');
                initMainContent();
            }
        });
        
        // Confetti on success
        confetti({
            particleCount: 200,
            spread: 100,
            origin: { y: 0.6 }
        });
        
        // Play music
        setTimeout(() => {
            playMusic();
        }, 500);
        
    } else {
        // Error shake animation
        errorMsg.textContent = '❌ Sai mật khẩu rồi! Thử lại nhé!';
        gsap.to('.login-container', {
            x: -10,
            duration: 0.1,
            repeat: 5,
            yoyo: true,
            ease: 'power1.inOut',
            onComplete: () => {
                gsap.set('.login-container', { x: 0 });
            }
        });
        
        // Clear input
        setTimeout(() => {
            document.getElementById('passwordInput').value = '';
            errorMsg.textContent = '';
        }, 2000);
    }
}

// ============================
// Initialize Main Content
// ============================
function initMainContent() {
    // Wait a bit to ensure all libraries are loaded
    setTimeout(() => {
        // Initialize Particles.js
        if (typeof particlesJS !== 'undefined') {
            initParticles();
        }
        
        // Initialize AOS (Animate On Scroll)
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
        
        // Initialize Swiper
        initSwiper();
        
        // Initialize Typed.js
        initTyped();
        
        // Confetti on page load
        celebrateWithConfetti();
        
        // Scroll indicator
        document.querySelector('.scroll-indicator').addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
        
        // Surprise button
        document.getElementById('surpriseBtn').addEventListener('click', showSurprise);
        
        // Add hover effects to wish cards
        addWishCardEffects();
        
        // Animate hero title
        animateHeroTitle();
        
        // Initialize lightbox for image viewing
        initLightbox();
    }, 100);
}

// ============================
// Particles.js Configuration
// ============================
function initParticles() {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ['#ff6b9d', '#c44569', '#ffa502', '#ffeaa7']
            },
            shape: {
                type: ['circle', 'heart', 'star'],
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: 0.6,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 8,
                random: true,
                anim: {
                    enable: true,
                    speed: 3,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: false
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'top',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'bubble'
                },
                onclick: {
                    enable: true,
                    mode: 'repulse'
                },
                resize: true
            },
            modes: {
                bubble: {
                    distance: 200,
                    size: 12,
                    duration: 2,
                    opacity: 0.8
                },
                repulse: {
                    distance: 200,
                    duration: 0.4
                }
            }
        },
        retina_detect: true
    });
}

// ============================
// Swiper Initialization
// ============================
function initSwiper() {
    new Swiper('.photoSwiper', {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        loop: true,
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false
        }
    });
}

// ============================
// Typed.js Initialization
// ============================
function initTyped() {
    // Check if Typed is available
    if (typeof Typed !== 'undefined') {
        new Typed('#typedText', {
            strings: CONFIG.typedMessages,
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            startDelay: 500,
            loop: false,
            showCursor: true,
            cursorChar: '|'
        });
    } else {
        // Fallback if Typed.js fails to load
        console.warn('Typed.js not loaded, using fallback');
        document.getElementById('typedText').textContent = CONFIG.typedMessages.join(' ');
    }
}

// ============================
// Hero Title Animation
// ============================
function animateHeroTitle() {
    const heroTitle = document.getElementById('heroTitle');
    const text = `Happy Birthday ${CONFIG.herName}!`;
    heroTitle.textContent = '';
    
    const letters = text.split('');
    letters.forEach((letter, index) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.display = 'inline-block';
        heroTitle.appendChild(span);
        
        gsap.from(span, {
            opacity: 0,
            y: -50,
            rotation: 360,
            duration: 0.8,
            delay: index * 0.05,
            ease: 'bounce.out'
        });
    });
}

// ============================
// Music Control
// ============================
musicToggle.addEventListener('click', toggleMusic);

function toggleMusic() {
    if (musicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    bgMusic.play().then(() => {
        musicPlaying = true;
        musicToggle.classList.add('playing');
        musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
    }).catch(error => {
        console.log('Auto-play prevented:', error);
        // Show message to user
        Swal.fire({
            icon: 'info',
            title: 'Bật nhạc nhé!',
            text: 'Nhấn vào nút nhạc để bật nhạc nền 🎵',
            confirmButtonText: 'OK',
            confirmButtonColor: '#ff6b9d'
        });
    });
}

function pauseMusic() {
    bgMusic.pause();
    musicPlaying = false;
    musicToggle.classList.remove('playing');
    musicToggle.innerHTML = '<i class="fas fa-music"></i>';
}

// ============================
// Confetti Effects
// ============================
function celebrateWithConfetti() {
    // Initial confetti burst
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
    
    // Random confetti bursts
    setInterval(() => {
        if (Math.random() > 0.7) {
            confetti({
                particleCount: 30,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
        }
        if (Math.random() > 0.7) {
            confetti({
                particleCount: 30,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });
        }
    }, 3000);
}

// ============================
// Wish Card Effects
// ============================
function addWishCardEffects() {
    const wishCards = document.querySelectorAll('.wish-card');
    
    wishCards.forEach(card => {
        card.addEventListener('click', () => {
            // Pulse animation
            gsap.to(card, {
                scale: 1.05,
                duration: 0.2,
                yoyo: true,
                repeat: 1
            });
            
            // Confetti from card position
            const rect = card.getBoundingClientRect();
            const x = (rect.left + rect.width / 2) / window.innerWidth;
            const y = (rect.top + rect.height / 2) / window.innerHeight;
            
            confetti({
                particleCount: 50,
                spread: 60,
                origin: { x, y }
            });
        });
        
        // Hover effect with GSAP
        card.addEventListener('mouseenter', () => {
            gsap.to(card.querySelector('.wish-icon'), {
                rotation: 360,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
    });
}

// ============================
// Surprise Button
// ============================
function showSurprise() {
    // Massive confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
    
    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        
        if (timeLeft <= 0) {
            clearInterval(interval);
            showFinalMessage();
            return;
        }
        
        const particleCount = 50 * (timeLeft / duration);
        
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
    }, 250);
}

function showFinalMessage() {
    Swal.fire({
        title: '💖 Lời nhắn cuối cùng 💖',
        html: `
            <div style="font-size: 1.2rem; line-height: 2; color: #2d3436;">
                <p><strong>Gửi ${CONFIG.herName} yêu dấu,</strong></p>
                <p>Anh biết lời chúc này có thể không hoàn hảo,</p>
                <p>Nhưng nó xuất phát từ trái tim của anh!</p>
                <p>🎂 Chúc em tuổi mới thật nhiều niềm vui,</p>
                <p>💪 Luôn khỏe mạnh và thành công,</p>
                <p>😊 Và quan trọng nhất là luôn hạnh phúc!</p>
                <br>
                <p style="font-size: 1.5rem; color: #ff6b9d;">
                    <strong>Anh yêu em rất nhiều! ❤️</strong>
                </p>
                <p style="font-size: 1rem; font-style: italic; margin-top: 20px;">
                    - ${CONFIG.yourName} -
                </p>
            </div>
        `,
        width: 600,
        confirmButtonText: '💕 Cảm ơn anh! 💕',
        confirmButtonColor: '#ff6b9d',
        backdrop: `
            rgba(0,0,0,0.4)
            url("https://media.giphy.com/media/26tP4gFBQewkLnMv6/giphy.gif")
            center top
            no-repeat
        `,
        showClass: {
            popup: 'animate__animated animate__jackInTheBox'
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
        }
    }).then(() => {
        // Final celebration
        celebrateFinal();
    });
}

function celebrateFinal() {
    // Heart confetti
    confetti({
        particleCount: 100,
        spread: 160,
        origin: { y: 0.6 },
        shapes: ['circle'],
        colors: ['#ff6b9d', '#c44569', '#ffa502']
    });
    
    // Show floating hearts
    createFloatingHearts();
}

// ============================
// Floating Hearts Effect
// ============================
function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.fontSize = '30px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.zIndex = '9999';
            heart.style.pointerEvents = 'none';
            document.body.appendChild(heart);
            
            gsap.to(heart, {
                bottom: '120%',
                x: Math.random() * 200 - 100,
                rotation: Math.random() * 360,
                duration: 3 + Math.random() * 2,
                ease: 'power1.out',
                onComplete: () => {
                    heart.remove();
                }
            });
        }, i * 200);
    }
}

// ============================
// Scroll Animations
// ============================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-content');
    
    if (parallax) {
        const offset = scrolled * 0.5;
        parallax.style.transform = `translateY(${offset}px)`;
    }
});

// ============================
// Easter Eggs
// ============================
let clickCount = 0;
document.addEventListener('click', () => {
    clickCount++;
    if (clickCount % 50 === 0) {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        Swal.fire({
            icon: 'success',
            title: 'Wow!',
            text: 'Em đã click ' + clickCount + ' lần rồi! 🎉',
            timer: 2000,
            showConfirmButton: false
        });
    }
});

// ============================
// Lightbox Functionality
// ============================
let currentImageIndex = 0;
let scrollPosition = 0;
const images = [];
const captions = [];

// Initialize lightbox when main content loads
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    
    // Collect all images and captions from slideshow
    const photoCards = document.querySelectorAll('.photo-card');
    photoCards.forEach((card, index) => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.photo-caption');
        
        images.push(img.src);
        captions.push(caption.textContent);
        
        // Add click event to each image
        img.addEventListener('click', () => {
            openLightbox(index);
        });
    });
    
    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Navigation
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showPreviousImage();
    });
    
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPreviousImage();
        if (e.key === 'ArrowRight') showNextImage();
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    // Save current scroll position
    scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    
    lightboxImg.src = images[index];
    lightboxCaption.textContent = captions[index];
    lightbox.classList.add('active');
    
    // Prevent body scroll using class and save position
    document.body.classList.add('no-scroll');
    document.body.style.top = `-${scrollPosition}px`;
    
    // Confetti effect when opening
    confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 }
    });
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    
    // Remove no-scroll class and restore scroll position
    document.body.classList.remove('no-scroll');
    document.body.style.top = '';
    window.scrollTo(0, scrollPosition);
}

function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    gsap.fromTo(lightboxImg, 
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3 }
    );
    
    lightboxImg.src = images[currentImageIndex];
    lightboxCaption.textContent = captions[currentImageIndex];
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    gsap.fromTo(lightboxImg,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3 }
    );
    
    lightboxImg.src = images[currentImageIndex];
    lightboxCaption.textContent = captions[currentImageIndex];
}

// ============================
// Prevent right-click (optional)
// ============================
// Uncomment if you want to prevent right-click
// document.addEventListener('contextmenu', (e) => {
//     e.preventDefault();
// });

// ============================
// Console Message
// ============================
console.log('%c💖 Made with love 💖', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cHappy Birthday! 🎂', 'font-size: 16px; color: #c44569;');
