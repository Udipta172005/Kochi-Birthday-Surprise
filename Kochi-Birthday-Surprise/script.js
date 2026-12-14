
// SLIDE NAVIGATION


function nextSlide(number) {
    document.querySelectorAll(".slide").forEach(slide => {
        slide.classList.remove("active");
    });

    const targetSlide = document.getElementById("slide" + number);

    if (!targetSlide) {
        console.error("Slide not found:", number);
        return;
    }

    targetSlide.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (number === 2) {
    createConfetti();
    playBirthdayMusic();
}

    if (number === 4) {
        currentMemory = 0;

        document.getElementById("memoryButton").style.display = "inline-block";
        document.getElementById("memoryFinal").style.display = "none";
        document.getElementById("togetherButton").style.display = "none";
        document.getElementById("replayButton").style.display = "none";

        showMemory(0);
    }
}


// SLIDE 1: OPEN GIFT BOX

function openGift() {

    const gift = document.getElementById("gift");

    gift.classList.add("open");

    document.getElementById("startText").innerText =
        "Your magical twenties begin, Kochi! 💜";
}


// SLIDE 2: CONFETTI ANIMATION

function createConfetti() {

    const container = document.getElementById("confetti");

    container.innerHTML = "";

    const decorations = ["🎉", "✨", "💜", "🌸", "💕", "🎊"];

    for (let i = 0; i < 65; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.innerText =
            decorations[Math.floor(Math.random() * decorations.length)];

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(piece);
    }

    // FALLING CHERRY BLOSSOMS

    for (let i = 0; i < 18; i++) {

        const petal = document.createElement("span");

        petal.className = "confetti-piece";
        petal.innerText = "🌸";

        petal.style.left = Math.random() * 100 + "%";
        petal.style.fontSize = "25px";

        petal.style.animationDuration =
            (5 + Math.random() * 4) + "s";

        petal.style.animationDelay =
            Math.random() * 5 + "s";

        container.appendChild(petal);
    }
}


// SLIDE 3: OPEN LETTER

function openLetter() {

    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");
    const nextButton = document.querySelector(".letter-next");

    envelope.classList.add("open");

    setTimeout(() => {

        envelope.style.display = "none";

        letter.classList.add("show");

        nextButton.classList.add("show");

    }, 600);
}


// SLIDE 4: PHOTO MEMORIES


const memories = [
    {
        image: "images/p1.jpeg",
        title: "Little Baby 👶🏻",
        caption: "The little princess was born..."
    },
    {
        image: "images/p2.jpeg",
        title: "Little Explorer 🌷",
        caption: "Tiny steps, endless mischief..."
    },
    {
        image: "images/p3.jpeg",
        title: "Little Sunshine ☀️",
        caption: "The happiest little moments..."
    },
    {
        image: "images/p4.jpeg",
        title: "Little Memories 🎀",
        caption: "Every little moment was precious..."
    },
    {
        image: "images/p5.jpeg",
        title: "Growing Up 🦋",
        caption: "Becoming stronger and brighter..."
    },
    {
        image: "images/p6.jpeg",
        title: "Beautiful Soul 💗",
        caption: "A heart full of dreams..."
    },
    {
        image: "images/p7.jpeg",
        title: "Our Beautiful Queen 👑",
        caption: "Your beautiful twenties begin!"
    }
];

let currentMemory = 0;




function showMemory(index) {

    const card = document.getElementById("memoryCard");
    const image = document.getElementById("memoryImage");

    card.classList.remove("photo-enter");
    card.classList.add("photo-exit");

    setTimeout(() => {

        image.src = memories[index].image;

        document.getElementById("memoryTitle").innerText =
            memories[index].title;

        document.getElementById("memoryCaption").innerText =
            memories[index].caption;

        document.getElementById("memoryCounter").innerText =
            (index + 1) + " / " + memories.length;

        card.classList.remove("photo-exit");

        void card.offsetWidth;

        card.classList.add("photo-enter");

    }, 450);
}


// NEXT PHOTO


function nextMemory() {
    if (currentMemory < memories.length - 1) {
        currentMemory++;
        showMemory(currentMemory);
    }

    if (currentMemory === memories.length - 1) {
        document.getElementById("memoryButton").style.display = "none";
        document.getElementById("memoryFinal").style.display = "block";
        document.getElementById("replayButton").style.display = "none";

        // Show the button to move to Slide 5
        document.getElementById("togetherButton").style.display = "inline-block";
    }
}


// RESTART WEBSITE


function restartWebsite() {

    document.getElementById("gift").classList.remove("open");

    document.getElementById("startText").innerText =
        "Click here to start your 20's journey, Kochi 💜";

    document.getElementById("envelope").classList.remove("open");
    document.getElementById("envelope").style.display = "flex";

    document.getElementById("letter").classList.remove("show");

    document.querySelector(".letter-next").classList.remove("show");

    currentMemory = 0;

    document.getElementById("memoryButton").style.display = "inline-block";
    document.getElementById("memoryFinal").style.display = "none";
    document.getElementById("togetherButton").style.display = "none";
    document.getElementById("replayButton").style.display = "none";

    document.getElementById("confetti").innerHTML = "";

    const card = document.getElementById("memoryCard");
    card.classList.remove("photo-exit", "photo-enter");

    document.getElementById("memoryImage").src = memories[0].image;
    document.getElementById("memoryTitle").innerText = memories[0].title;
    document.getElementById("memoryCaption").innerText = memories[0].caption;
    document.getElementById("memoryCounter").innerText = "1 / 7";

    nextSlide(1);
}


/* ==================================
   GOLDEN FAIRY LIGHTS ON ALL SLIDES
================================== */

function createGoldenStars() {

    document.querySelectorAll(".slide").forEach(slide => {

        if (slide.querySelector(".star-background")) return;

        const container = document.createElement("div");
        container.className = "star-background";

        // Tiny glowing particles
        for (let i = 0; i < 100; i++) {

            const star = document.createElement("span");
            star.className = "golden-star";

            const size = 2 + Math.random() * 5;

            star.style.width = size + "px";
            star.style.height = size + "px";

            star.style.left = Math.random() * 100 + "%";

            // More particles near the bottom
            const y = Math.random();
            star.style.top = (y * y * 100) + "%";

            star.style.animationDelay =
                Math.random() * 5 + "s";

            star.style.animationDuration =
                (3 + Math.random() * 5) + "s";

            container.appendChild(star);
        }

        // Large dreamy golden bokeh lights
        for (let i = 0; i < 18; i++) {

            const glow = document.createElement("span");
            glow.className = "golden-bokeh";

            const size = 35 + Math.random() * 75;

            glow.style.width = size + "px";
            glow.style.height = size + "px";

            glow.style.left = Math.random() * 100 + "%";

            // Concentrate glow towards the bottom
            glow.style.top =
                (55 + Math.random() * 45) + "%";

            glow.style.animationDelay =
                Math.random() * 4 + "s";

            glow.style.animationDuration =
                (3 + Math.random() * 4) + "s";

            container.appendChild(glow);
        }

        slide.prepend(container);
    });
}

// Create the effect after the page loads
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        createGoldenStars
    );
} else {
    createGoldenStars();
}


// ==========================================
// ONE CONTINUOUS BACKGROUND MUSIC FOR KOCHI 💜
// ==========================================

let soundcloudWidget1 = null;
let song1Ready = false;

function initializeMusic() {

    const player = document.getElementById("soundcloudPlayer1");

    if (!player || typeof SC === "undefined") {
        console.error("SoundCloud player or API not found.");
        return;
    }

    soundcloudWidget1 = SC.Widget(player);

    soundcloudWidget1.bind(SC.Widget.Events.READY, function () {

        song1Ready = true;

        soundcloudWidget1.setVolume(50);

    });
}

function playBirthdayMusic() {

    if (song1Ready && soundcloudWidget1) {

        soundcloudWidget1.setVolume(50);

        soundcloudWidget1.play();

    }

}

// Initialize the music player
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeMusic);

} else {

    initializeMusic();

}