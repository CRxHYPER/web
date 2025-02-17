let items = document.querySelectorAll('.slider .item');
let prevbtn = document.getElementById('prev');
let nextbtn = document.getElementById('next');
let lastpos = items.length - 1;
let firstpos = 0;
let active = 1;
const audioN = new Audio('21/wooshN.mp3');
const audioP = new Audio('21/wooshp.mp3');
audioN.playbackRate = 1.5;
audioP.playbackRate = 1.5;

nextbtn.onclick = () =>{
    active++;
    setSlider();
    audioN.play();
}
prevbtn.onclick = () => {
    active--;
    setSlider();
    audioP.play();
}

const setSlider =  () =>{
    let oldActive = document.querySelector('.slider .item.active');
    if(oldActive) oldActive.classList.remove('active');
    items[active].classList.add('active');

    nextbtn.classList.remove('d-none');
    prevbtn.classList.remove('d-none');
    if(active == lastpos) nextbtn.classList.add('d-none');
    if(active == firstpos) prevbtn.classList.add('d-none');
}


const setDiameter = () => {
let slider = document.querySelector('.slider');
let widthSlider = slider.offsetWidth;
let heightSlider= slider.offsetHeight;
let diameter = Math.sqrt(Math.pow(widthSlider, 2) + Math.pow(heightSlider, 2));
document.documentElement.style.setProperty('--diameter', diameter + 'px');
}
setDiameter();
window.addEventListener('resize', setDiameter);

/*const card = document.querySelector('.slider .list');

card.addEventListener("mousemove", handleHover);
card.addEventListener("mouseleave", resetStyle);
const motionMatchMedia = window.matchMedia("(prefers-reduced-motion)");
const THRESHOLD = 12;

function handleHover(e) {
    const { clientX, clientY, currentTarget } = e;
    const { clientWidth, clientHeight } = currentTarget;
    const offsetLeft = currentTarget.getBoundingClientRect().left;
    const offsetTop = currentTarget.getBoundingClientRect().top;
    const horizontal = (clientX - offsetLeft) / clientWidth;
    const vertical = (clientY - offsetTop) / clientHeight;
    const rotateX = (THRESHOLD / 2 - horizontal * THRESHOLD).toFixed(2);
    const rotateY = (vertical * THRESHOLD - THRESHOLD / 2).toFixed(2);
    card.style.transform = `perspective(${currentTarget.clientWidth}px) rotateX(${rotateY}deg) rotateY(${rotateX}deg)`;
}

function resetStyle(e) {
    card.style.transform =
    `perspective(${e.currentTarget.clientWidth}px) rotateX(0deg) rotateY(0deg)`;
}

if (!motionMatchMedia.matches) {
    card.addEventListener("mousemove", handleHover);
    card.addEventListener("mouseleave", resetStyle);
}*/