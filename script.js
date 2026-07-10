const button = document.getElementById("enterBtn");
const input = document.getElementById("nameInput");
const message = document.getElementById("message");

const entryScreen = document.querySelector(".entry-screen");
const introScreen = document.querySelector(".intro-screen");
const hero = document.querySelector(".hero");

const introTexts = document.querySelectorAll(".intro-text");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
button.addEventListener("click", () => {

    const name = input.value.trim().toLowerCase();

    if (name === "khushi") {

       if (bgMusic) {

    bgMusic.volume = 0.15;

    bgMusic.play().catch(() => {});

    musicBtn.textContent = "🔊";

}
        message.style.color = "#2e7d32";
        message.textContent = "Welcome, Khushi 🌸";

        setTimeout(() => {

            entryScreen.style.display = "none";
            introScreen.style.display = "flex";

            let current = 0;

            introTexts[current].classList.add("active");

            const interval = setInterval(() => {

                introTexts[current].classList.remove("active");

                current++;

                if (current < introTexts.length) {

                    introTexts[current].classList.add("active");

                } else {

                    clearInterval(interval);

                    setTimeout(() => {

                        introScreen.style.display = "none";
                        hero.style.display = "flex";

                    }, 1200);

                }

            }, 2200);

        }, 1000);

    } else {

        message.style.color = "#c2185b";
        message.textContent = "This little universe is waiting for Khushi ❤️";

    }

});

const openLetterBtn = document.getElementById("openLetterBtn");

openLetterBtn.addEventListener("click", () => {

    document.querySelector(".letter-one").scrollIntoView({

        behavior: "smooth"

    });

});

const letterCard = document.querySelector(".letter-card");

window.addEventListener("scroll", () => {

    const rect = letterCard.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
        letterCard.classList.add("show");
    }

});

const memoryCards = document.querySelectorAll(".memory-card");

window.addEventListener("scroll", () => {

    memoryCards.forEach((card) => {

        const rect = card.getBoundingClientRect();

        if (rect.top < window.innerHeight - 80) {
            card.classList.add("show");
        }

    });

});

const specialCards = document.querySelectorAll(".special-card");

window.addEventListener("scroll", () => {

    specialCards.forEach((card) => {

        const rect = card.getBoundingClientRect();

        if(rect.top < window.innerHeight - 80){

            card.classList.add("show");

        }

    });

});

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / docHeight) * 100;

    progressBar.style.width = progress + "%";

});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        topBtn.style.display = "flex";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

const revealSections = document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealSections.forEach((section)=>{

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 120){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

const dots = document.querySelectorAll(".dot");

const sections = [
    document.querySelector(".hero"),
    document.querySelector(".letter-one"),
    document.querySelector(".memories"),
    document.querySelector(".gallery"),
    document.querySelector(".special"),
    document.querySelector(".final-wish")
];

window.addEventListener("scroll", () => {

    let current = 0;

    sections.forEach((section, index) => {

        const top = section.offsetTop - 200;

        if (window.scrollY >= top) {

            current = index;

        }

    });

    dots.forEach(dot => dot.classList.remove("active"));

    dots[current].classList.add("active");

});

// ================= FINAL SURPRISE =================

const surpriseBtn = document.getElementById("surpriseBtn");
const hiddenWish = document.getElementById("hiddenWish");

if (surpriseBtn && hiddenWish) {

    surpriseBtn.addEventListener("click", () => {

        hiddenWish.style.display = "block";

        surpriseBtn.style.display = "none";

        for(let i=0;i<20;i++){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=(4+Math.random()*4)+"s";

    petal.style.fontSize=(18+Math.random()*18)+"px";

    document.getElementById("petals").appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },8000);

}
    });

}

// ================= MUSIC BUTTON =================


if (musicBtn && bgMusic) {

    musicBtn.addEventListener("click", () => {

        if (bgMusic.paused) {

            bgMusic.play().catch(() => {});
            musicBtn.textContent = "🔊";

        } else {

            bgMusic.pause();
            musicBtn.textContent = "🔇";

        }

    });

}