let items = document.querySelectorAll('.slider .item');
let prevbtn = document.getElementById('prev');
let nextbtn = document.getElementById('next');
let lastpos = items.length - 1;
let firstpos = 0;
let active = 1;
const audio = new Audio('21/woos2.mp3');

nextbtn.onclick = () => {
    audio.play();
    active++;
    setSlider();
}

prevbtn.onclick = () => {
    audio.play();
    active--;
    setSlider();
}

const setSlider = () => {
    let oldActive = document.querySelector('.slider .item.active');
    if (oldActive) oldActive.classList.remove('active');
    items[active].classList.add('active');

    nextbtn.classList.remove('d-none');
    prevbtn.classList.remove('d-none');
    if (active == lastpos) nextbtn.classList.add('d-none');
    if (active == firstpos) prevbtn.classList.add('d-none');
}

const setDiameter = () => {
    let slider = document.querySelector('.slider');
    let widthSlider = slider.offsetWidth;
    let heightSlider = slider.offsetHeight;
    let diameter = Math.sqrt(Math.pow(widthSlider, 2) + Math.pow(heightSlider, 2));
    document.documentElement.style.setProperty('--diameter', diameter + 'px');
}
setDiameter();
window.addEventListener('resize', setDiameter);
