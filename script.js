/* ==========================
      PARTICLE BACKGROUND
========================== */

const canvas = document.createElement("canvas");
canvas.id = "particleCanvas";
document.getElementById("particles").appendChild(canvas);

const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = [];

for (let i = 0; i < 120; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.7,
        dy: (Math.random() - 0.5) * 0.7
    });
}

function animateParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#00ffa2";
        ctx.shadowBlur = 18;
        ctx.shadowColor = "#00ffa2";
        ctx.fill();

    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

/* ==========================
      MOUSE GLOW
========================== */

const glow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});

/* ==========================
      PARALLAX
========================== */

window.addEventListener("mousemove", (e) => {

    const hero = document.querySelector(".hero-circle");

    let x = (window.innerWidth / 2 - e.pageX) / 40;
    let y = (window.innerHeight / 2 - e.pageY) / 40;

    hero.style.transform =
        `translate(${x}px,${y}px)`;

});

/* ==========================
      NAVBAR SHADOW
========================== */

window.addEventListener("scroll", () => {

    const nav = document.querySelector(".navbar");

    if (window.scrollY > 40) {

        nav.style.background = "rgba(0,0,0,.75)";
        nav.style.boxShadow =
            "0 0 30px rgba(0,255,162,.25)";

    }

    else {

        nav.style.background =
            "rgba(255,255,255,.04)";

        nav.style.boxShadow = "none";

    }

});

/* ==========================
      BUTTON RIPPLE
========================== */

const buttons = document.querySelectorAll(".primary");

buttons.forEach(button => {

button.addEventListener("click", function(e){

const circle=document.createElement("span");

const diameter=Math.max(
button.clientWidth,
button.clientHeight
);

circle.style.width=diameter+"px";
circle.style.height=diameter+"px";

circle.style.left=
e.offsetX-diameter/2+"px";

circle.style.top=
e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});

/* ==========================
      HERO FADE
========================== */

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});
/*=====================================
      POST BEARERS ANIMATIONS
=====================================*/

const cards = document.querySelectorAll(".team-card");
function showTeam(id, button){

    document.querySelectorAll(".team-wrapper")
    .forEach(section=>{
        section.classList.remove("active");
    });

    document.getElementById(id)
    .classList.add("active");

    document.querySelectorAll(".tab-btn")
    .forEach(btn=>{
        btn.classList.remove("active");
    });

    button.classList.add("active");

    document.getElementById("teamTitle").innerHTML =
        id === "post" ? "Post Bearers" : "Coordinators";
}
/* ---------- 3D TILT EFFECT ---------- */

cards.forEach((card)=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

const rotateY=((x-rect.width/2)/18);
const rotateX=((rect.height/2-y)/18);

card.style.transform=
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-12px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=
"perspective(1000px) rotateX(0) rotateY(0) translateY(0)";

});

});

/* ---------- SCROLL REVEAL ---------- */

const observer=new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show-card");

}

});

},{
threshold:.2
});

cards.forEach(card=>{

observer.observe(card);

});

/* ---------- AUTO SLIDER ---------- */

const track=document.querySelector(".team-track");

let scrollAmount=0;

function autoSlide(){

scrollAmount++;

track.style.transform=
`translateX(-${scrollAmount}px)`;

track.style.transition="1s linear";

if(scrollAmount>=320){

track.appendChild(track.firstElementChild);

track.style.transition="none";

scrollAmount=0;

track.style.transform="translateX(0)";

}

}

setInterval(autoSlide,2500);

/* ---------- HOVER GLOW ---------- */

cards.forEach((card)=>{

card.addEventListener("mouseenter",()=>{

card.style.boxShadow=
"0 0 45px rgba(0,255,162,.45)";

});

card.addEventListener("mouseleave",()=>{

card.style.boxShadow=
"0 0 0 transparent";

});

});

/* ---------- FLOATING ANIMATION ---------- */

cards.forEach((card,index)=>{

card.style.animation=
`floatCard 4s ease-in-out ${index*.4}s infinite`;

});