// ======= ЧАСЫ =======
function updateClock() {
    const now = new Date();

    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    const clock = document.getElementById("clock");

    if (clock) {
        clock.innerHTML = `${h}:${m}:${s}`;
    }
}

setInterval(updateClock, 1000);
updateClock();

// ======= ТЁМНАЯ ТЕМА =======
const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

themeBtn.onclick = () => {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

}else{

localStorage.setItem("theme","light");

}

};

}

if(localStorage.getItem("theme")==="dark"){

document.body.classList.add("dark");

}

// ======= КНОПКА НАВЕРХ =======

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ======= ПОЯВЛЕНИЕ КАРТОЧЕК =======

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition=".7s";

observer.observe(card);

});

// ======= ПОИСК =======

const input=document.querySelector(".search input");

const news=document.querySelectorAll(".card");

if(input){

input.addEventListener("keyup",()=>{

let value=input.value.toLowerCase();

news.forEach(card=>{

let text=card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

// ======= ЭКРАН ЗАГРУЗКИ =======

window.onload=function(){

const loading=document.getElementById("loading");

if(loading){

setTimeout(()=>{

loading.style.opacity="0";

loading.style.pointerEvents="none";

},1200);

}

};

// ======= СЛАЙДЕР =======

const hero=document.querySelector(".hero iframe");

const videos=[
"https://www.youtube.com/embed/QImNRwPY2l8"

];

let current=0;

setInterval(()=>{

if(hero){

current++;

if(current>=videos.length){

current=0;

}

hero.src=videos[current];

}

},15000);

console.log("TezXabar yuklandi.");