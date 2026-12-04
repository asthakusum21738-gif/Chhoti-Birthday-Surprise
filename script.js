
/* =================================
   1. START BUTTON & MUSIC
================================= */



const startBtn = document.getElementById("startBtn");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicText = document.getElementById("musicText");

// OPEN YOUR SURPRISE BUTTON
if (startBtn) {
    startBtn.addEventListener("click", () => {

        document.getElementById("birthday").scrollIntoView({
            behavior: "smooth"
        });

        // Start music when surprise opens
        music.play()
            .then(() => {
                musicBtn.classList.add("playing");
                musicText.textContent = "Now Playing";
            })
            .catch((error) => {
                console.log("Music could not play:", error);
            });

    });
}

// MUSIC PLAY / PAUSE BUTTON
if (musicBtn) {
    musicBtn.addEventListener("click", () => {

        if (music.paused) {
            music.play()
                .then(() => {
                    musicBtn.classList.add("playing");
                    musicText.textContent = "Now Playing";
                })
                .catch((error) => {
                    console.log("Music could not play:", error);
                });
        } else {
            music.pause();
            musicBtn.classList.remove("playing");
            musicText.textContent = "Play Our Music";
        }

    });
}



/* =================================
   2. MEMORY SCROLL ANIMATION
================================= */

const memories = document.querySelectorAll(".memory");

function revealMemories() {
    memories.forEach((memory) => {
        const position = memory.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 80) {
            memory.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealMemories);
window.addEventListener("load", revealMemories);


/* =================================
   3. 18 REASONS
================================= */

const reasons = [
    "Your beautiful smile",
    "Your cute little expressions",
    "The way you make me laugh",
    "Your caring nature",
    "Your silly jokes",
    "Your innocent face",
    "Your endless talks",
    "Your little tantrums",
    "Your honesty",
    "Your sweet voice",
    "Your crazy ideas",
    "The way you understand me",
    "Our little fights",
    "Our endless memories",
    "Your adorable habits",
    "Your confidence",
    "The happiness you bring",
    "Simply because you are YOU"
];

const reasonsContainer = document.getElementById("reasonsContainer");

if (reasonsContainer) {
    reasons.forEach((reason, index) => {
        const card = document.createElement("div");

        card.className = "reason-card";

        card.innerHTML = `
            <span>♡</span>
            <h3>Reason ${index + 1}</h3>
            <p>${reason}</p>
        `;

        reasonsContainer.appendChild(card);
    });
}


/* =================================
   4. PHOTO GALLERY / LIGHTBOX
================================= */

const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");
const prevImage = document.getElementById("prevImage");
const nextImage = document.getElementById("nextImage");
const imageCounter = document.getElementById("imageCounter");

let currentImageIndex = 0;

function showImage(index) {

    if (!galleryImages.length) return;

    currentImageIndex =
        (index + galleryImages.length) % galleryImages.length;

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    imageCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;
}

galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {

        currentImageIndex = index;

        showImage(currentImageIndex);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";
    });

});

if (closeLightbox) {
    closeLightbox.addEventListener("click", closeGallery);
}

function closeGallery() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";
}

if (nextImage) {
    nextImage.addEventListener("click", () => {
        showImage(currentImageIndex + 1);
    });
}

if (prevImage) {
    prevImage.addEventListener("click", () => {
        showImage(currentImageIndex - 1);
    });
}

// Close gallery by clicking outside the image

if (lightbox) {
    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeGallery();
        }

    });
}

// Keyboard controls

document.addEventListener("keydown", (event) => {

    if (!lightbox || !lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeGallery();
    }

    if (event.key === "ArrowRight") {
        showImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showImage(currentImageIndex - 1);
    }

});



/* =================================
   5. SCRAPBOOK ENVELOPE OPENING
================================= */

const openEnvelope = document.getElementById("openEnvelope");
const envelopeWrapper = document.getElementById("envelopeWrapper");
const personalLetter = document.getElementById("personalLetter");

if (openEnvelope && envelopeWrapper && personalLetter) {

    openEnvelope.addEventListener("click", () => {

        // Prevent opening multiple times
        if (envelopeWrapper.classList.contains("opened")) {
            return;
        }

        // Start envelope animation
        envelopeWrapper.classList.add("opened");

        // Reveal personal letter after animation
        setTimeout(() => {

            personalLetter.classList.add("show");

            personalLetter.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 1000);

    });

}




/* =================================
   6. BLOW OUT BIRTHDAY CANDLES
================================= */

const blowCandlesBtn = document.getElementById("blowCandlesBtn");
const flames = document.querySelectorAll(".flame");
const wishMessage = document.getElementById("wishMessage");

if (blowCandlesBtn) {

    blowCandlesBtn.addEventListener("click", () => {

        flames.forEach((flame) => {

            // Create smoke above each candle
            const smoke = document.createElement("span");

            smoke.className = "smoke";

            flame.parentElement.appendChild(smoke);

            // Extinguish the flame
            flame.style.display = "none";

        });

        // Show birthday wish
        wishMessage.textContent =
            "May all your wishes come true! ♡";

        wishMessage.classList.add("show-wish");

        // Disable button after clicking
        blowCandlesBtn.textContent = "Wish Made! ✨";

        blowCandlesBtn.disabled = true;

        // Celebrate with confetti
        launchConfetti();

    });

}



/* =================================
   7. CONFETTI ANIMATION
================================= */

const canvas = document.getElementById("confetti");
const ctx = canvas ? canvas.getContext("2d") : null;

let confettiPieces = [];
let animationFrame;
let confettiTimeout;

function resizeCanvas() {

    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function launchConfetti() {

    if (!canvas || !ctx) return;

    cancelAnimationFrame(animationFrame);

    clearTimeout(confettiTimeout);

    confettiPieces = [];

    const colors = [
        "#ff8fab",
        "#ffc2d1",
        "#cdb4db",
        "#a2d2ff",
        "#ffd6a5",
        "#fdffb6"
    ];

    for (let i = 0; i < 180; i++) {

        confettiPieces.push({

            x: Math.random() * canvas.width,

            y: -Math.random() * canvas.height,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 4 + 2,

            rotation: Math.random() * 360,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

    animateConfetti();

    confettiTimeout = setTimeout(() => {

        cancelAnimationFrame(animationFrame);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

    }, 8000);

}


function animateConfetti() {

    if (!ctx || !canvas) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach((piece) => {

        ctx.save();

        ctx.translate(piece.x, piece.y);

        ctx.rotate(piece.rotation * Math.PI / 180);

        ctx.fillStyle = piece.color;

        ctx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size
        );

        ctx.restore();

        piece.y += piece.speed;

        piece.x += Math.sin(piece.y * 0.02) * 1.5;

        piece.rotation += 3;

    });

    animationFrame = requestAnimationFrame(animateConfetti);

}


/* =================================
   8. CONFETTI BUTTON
================================= */

const confettiBtn = document.getElementById("confettiBtn");

if (confettiBtn) {

    confettiBtn.addEventListener("click", () => {

        launchConfetti();

    });

}
