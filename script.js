
const magicSymbols = ["✦", "♡", "✧", "⋆", "🌸"];
const petals = ["🌸", "🌷", "✿", "♡", "✨"];

// Click magic effect
document.addEventListener("click", function(event) {
    const magic = document.createElement("span");

    magic.innerText =
        magicSymbols[Math.floor(Math.random() * magicSymbols.length)];

    magic.style.position = "fixed";
    magic.style.left = event.clientX + "px";
    magic.style.top = event.clientY + "px";
    magic.style.color = "#e77fa2";
    magic.style.fontSize = "24px";
    magic.style.pointerEvents = "none";
    magic.style.zIndex = "99999";

    document.body.appendChild(magic);

    magic.animate([
        { transform: "translateY(0) scale(1)", opacity: 1 },
        { transform: "translateY(-65px) scale(1.5)", opacity: 0 }
    ], {
        duration: 900,
        easing: "ease-out"
    });

    setTimeout(() => magic.remove(), 900);
});

// Enter button
function enterWorld() {
    const welcome = document.getElementById("welcomeScreen");
    const sky = document.getElementById("magicSky");

    if (welcome) {
        welcome.style.display = "none";
    }


}

// Falling flowers and butterflies
const sky = document.getElementById("magicSky");

if (sky) {
    for (let i = 0; i < 18; i++) {
        const petal = document.createElement("span");

        petal.className = "falling-petal";
        petal.innerText =
            petals[Math.floor(Math.random() * petals.length)];

        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDuration = (6 + Math.random() * 8) + "s";
        petal.style.animationDelay = Math.random() * 10 + "s";
        petal.style.fontSize = (15 + Math.random() * 18) + "px";

        sky.appendChild(petal);
    }

    for (let i = 0; i < 3; i++) {
        const butterfly = document.createElement("span");

        butterfly.className = "butterfly";
        butterfly.innerText = "🦋";
        butterfly.style.left = (10 + i * 30) + "%";
        butterfly.style.top = (15 + i * 20) + "%";

        sky.appendChild(butterfly);
    }
}
// Typing Animation

const typingText = document.getElementById("typing-text");

const words = [
    "Python Developer",
    "Django Developer",
    "Creative Coder"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
// Sparkle Cursor Effect

document.addEventListener("mousemove", function(event) {

    const sparkle = document.createElement("span");

    sparkle.innerText = ["✦", "✧", "♡", "✨"][
        Math.floor(Math.random() * 4)
    ];

    sparkle.style.position = "fixed";
    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";
    sparkle.style.color = "#e77fa2";
    sparkle.style.fontSize = "16px";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "99999";

    document.body.appendChild(sparkle);

    sparkle.animate([
        { transform: "translateY(0) scale(1)", opacity: 1 },
        { transform: "translateY(-25px) scale(0)", opacity: 0 }
    ], {
        duration: 700,
        easing: "ease-out"
    });

    setTimeout(() => sparkle.remove(), 700);
});
// Scroll Reveal Animation

const revealSections = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealSections.forEach(function(section) {

        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();