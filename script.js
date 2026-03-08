const music = document.getElementById("bgMusic");

function yesClick(){

music.play();

document.getElementById("page1").classList.add("hidden");
document.getElementById("page2").classList.remove("hidden");

}

function nextPage(){

document.getElementById("page2").classList.add("hidden");
document.getElementById("page3").classList.remove("hidden");

typeMessage();
startHearts();

}

let noBtn=document.getElementById("noBtn");

noBtn.addEventListener("mouseover",function(){

let x=Math.random()*300;
let y=Math.random()*300;

noBtn.style.position="absolute";
noBtn.style.left=x+"px";
noBtn.style.top=y+"px";

});

function typeMessage(){

let text="You are the best friend ever 💖 Thank you for all the memories!";
let i=0;

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);
i++;

setTimeout(typing,50);

}

}

typing();

}

function startHearts(){

let heartsContainer=document.querySelector(".hearts");

setInterval(function(){

let heart=document.createElement("div");

heart.classList.add("heart");
heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heartsContainer.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

},500);

}

window.addEventListener("beforeunload",function(){

music.pause();

});