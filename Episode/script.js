// -------------------------------
// SCROLL REVEAL
// -------------------------------

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".section,.hero").forEach((el) => {
    el.classList.add("hidden");
    observer.observe(el);
});

// -------------------------------
// MOUSE GLOW EFFECT
// -------------------------------

const glow = document.createElement("div");
glow.className = "cursor-glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

// -------------------------------
// FLOATING CONFUSION TAGS
// -------------------------------

document.querySelectorAll(".confusion-cloud span").forEach((tag) => {

    tag.style.animationDelay =
        (Math.random() * 2).toFixed(2) + "s";

});

// -------------------------------
// ROADMAP ACTIVE EFFECT
// -------------------------------

const roadmapItems = document.querySelectorAll(".roadmap-item");

const roadmapObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            roadmapItems.forEach(item => item.classList.remove("active"));

            entry.target.classList.add("active");

        }

    });

}, {
    threshold: .5
});

roadmapItems.forEach(item => roadmapObserver.observe(item));


// -------------------------------
// PROGRESS BAR
// -------------------------------

const progress = document.createElement("div");
progress.className = "progress-bar";
document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const percent =
        (window.scrollY / total) * 100;

    progress.style.width = percent + "%";

});

// -------------------------------
// PARALLAX HERO
// -------------------------------

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const offset = window.scrollY;

    hero.style.transform =
        `translateY(${offset * 0.15}px)`;

});

// -------------------------------
// HOVER TILT
// -------------------------------

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - .5) * 12;
        const rotateX = (y / rect.height - .5) * -12;

        card.style.transform =
            `perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(900px) rotateX(0) rotateY(0)";

    });

});

// -------------------------------
// TYPEWRITER HERO
// -------------------------------

const title = document.querySelector(".hero h1");

const original = title.innerHTML;

title.innerHTML = "";

let i = 0;

function typeWriter() {

    if (i < original.length) {

        title.innerHTML += original.charAt(i);

        i++;

        setTimeout(typeWriter, 25);

    }

}

setTimeout(typeWriter, 500);