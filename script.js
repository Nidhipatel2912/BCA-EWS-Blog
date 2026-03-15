/* NAVBAR SCROLL */

window.addEventListener("scroll",function(){

document.querySelector(".navbar")

.classList.toggle("scrolled",window.scrollY>50)

})



/* SCROLL REVEAL ANIMATION */

function reveal(){

var reveals=document.querySelectorAll(".reveal")

for(var i=0;i<reveals.length;i++){

var windowHeight=window.innerHeight

var elementTop=reveals[i].getBoundingClientRect().top

var elementVisible=150

if(elementTop<windowHeight-elementVisible){

reveals[i].classList.add("active")

}

}

}

window.addEventListener("scroll",reveal)