let nextbutton = document.getElementById('next');
let prevbutton = document.getElementById('prev');
let backbutton = document.getElementById('back');
let seeMorebutton = document.querySelectorAll('.seeMore');
let carousel = document.querySelector('.carousel');
let listHTML = document.querySelector('.carousel .list');

nextbutton.onclick = function() {
    showSlider('next');
}
prevbutton.onclick = function() {
    showSlider('prev');
}
let unAccepetclick;
const showSlider = (type) => {
    nextbutton.style.pointerEvents = 'none';
    prevbutton.style.pointerEvents = 'none';
    carousel.classList.remove('next' , 'prev'); //remove animate 
    let item = document.querySelectorAll('.carousel .list .item');
    if(type === 'next'){
        listHTML.appendChild(item[0]);
        carousel.classList.add('next'); //animate
    } else if(type === 'prev'){
        let positionlast  = item.length - 1;
        listHTML.prepend(item[positionlast]);
    // listHTML.insertBefore(item[item.length - 1], item[0]);
    carousel.classList.add('prev'); //animate
}
    clearTimeout(unAccepetclick);
    unAccepetclick = setTimeout(() => {
        nextbutton.style.pointerEvents = 'auto';
        prevbutton.style.pointerEvents = 'auto';
    }, 2000);
}

seeMorebutton.forEach(button =>{
    button.onclick = function(){
        carousel.classList.add('showDetail');
        carousel.classList.remove('backanimate');
    }
})
backbutton.onclick = function(){
    carousel.classList.remove('showDetail');
    carousel.classList.add('backanimate');
}

