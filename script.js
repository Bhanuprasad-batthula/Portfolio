/* ===========================================
   Batthula Bhanu Prasad Portfolio
   script.js
=========================================== */

// ============================
// Loader
// ============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1500);

});

// ============================
// Typing Effect
// ============================

const typingElement = document.getElementById("typing");

const words = [
    "Full Stack Developer",
    "AI Trainer",
    "Problem Solver",
    "Tech Explorer",
    "Stock Market Enthusiast"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typingAnimation() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {

            deleting = true;

            setTimeout(typingAnimation, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typingAnimation, deleting ? 50 : 100);

}

typingAnimation();

// ============================
// Cursor
// ============================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

// ============================
// Theme Toggle
// ============================

const themeBtn = document.getElementById("themeBtn");

let dark = true;

themeBtn.addEventListener("click", () => {

    if (dark) {

        document.body.style.background = "#ffffff";

        document.body.style.color = "#111";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        document.body.style.background = "#050816";

        document.body.style.color = "#ffffff";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

    dark = !dark;

});

// ============================
// Back To Top
// ============================

const backTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.style.display = "block";

    } else {

        backTop.style.display = "none";

    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ============================
// Scroll Progress
// ============================

const progress = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scroll =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percentage = (scroll / height) * 100;

    progress.style.width = percentage + "%";

});

// ============================
// Achievement Counter
// ============================

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target =
            +counter.getAttribute("data-target");

        let count = 0;

        const increment = target / 100;

        const update = () => {

            count += increment;

            if (count < target) {

                counter.innerText =
                    Math.ceil(count);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target;

            }

        };

        update();

    });

};

const achievementSection =
    document.getElementById("achievements");

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter();

            observer.disconnect();

        }

    });

});

observer.observe(achievementSection);

// ============================
// Reveal Animation
// ============================

const revealItems =
document.querySelectorAll(
"section, .project-card, .glass-card, .skill-card, .timeline-item"
);

const revealObserver =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},
{
threshold:.15
});

revealItems.forEach(item=>{

item.classList.add("hidden");

revealObserver.observe(item);

});

// ============================
// Active Navbar
// ============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=
section.offsetTop-200;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});

// ============================
// Smooth Anchor Links
// ============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});

});

});

console.log("Portfolio Loaded Successfully 🚀");


// ============================
// Contact Form
// ============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const formData = new FormData(contactForm);

    try {

        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

           showToast("Mail sent successfully ✅");
            contactForm.reset();

        } else {

            alert("Something went wrong. Please try again.");

        }

    } catch (error) {

        alert("Unable to send message. Please try again.");

    }

});


// popup msg styling function

function showToast(message) {
    const toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.right = "30px";
    toast.style.background = "#111827";
    toast.style.color = "#ffffff";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "10px";
    toast.style.fontSize = "15px";
    toast.style.fontFamily = "Poppins, sans-serif";
    toast.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
    toast.style.zIndex = "9999";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    toast.style.transition = "0.3s ease";

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    }, 50);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
    }, 2500);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}