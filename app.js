/* Fix mobile height */
function setVH(){
  document.documentElement.style
    .setProperty('--vh', window.innerHeight * 0.01 + "px");
}
setVH();
window.addEventListener('resize', setVH);


/* LETTER ANIMATION (intro page only) */
const titleSpans = document.querySelectorAll(".title span");
if (titleSpans.length) {
  gsap.to(".title span", {
    y: 0,
    opacity: 1,
    stagger: 0.05,
    delay: 1
  });
}

/* PHOTO STAGGER (proposal page) */
const photos = document.querySelectorAll(".photo");
if (photos.length && typeof gsap !== "undefined") {
  gsap.from(".photo", {
    opacity: 0,
    y: 50,
    scale: 0.95,
    duration: 0.85,
    stagger: 0.25,
    delay: 0.2,
    ease: "back.out(1.2)"
  });
}


/* SCROLL TO PHOTOS (only on index / intro page) */
const enterBtn = document.getElementById("enter");
if (enterBtn) {
  enterBtn.onclick = () => {
    const photos = document.querySelector(".photos");
    if (photos) photos.scrollIntoView({ behavior: "smooth" });
  };
}


/* YES BUTTON — open official dating page */
const yesBtn = document.getElementById("yesBtn");
if (yesBtn) {
  yesBtn.onclick = () => {
    window.location.href = "dating.html";
  };
}