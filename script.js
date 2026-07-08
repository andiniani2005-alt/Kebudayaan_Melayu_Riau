const menu = document.querySelectorAll("nav a");

menu.forEach(link => {

link.addEventListener("click", function(e){

e.preventDefault();

const tujuan = document.querySelector(this.getAttribute("href"));

window.scrollTo({

top: tujuan.offsetTop-60,

behavior:"smooth"

});

});

});

window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.background="#004d40";

}else{

header.style.background="#00695c";

}

});