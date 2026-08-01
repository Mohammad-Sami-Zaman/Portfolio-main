const roles=[

"Backend Developer",

"Django Developer",

"Python Developer",

"Machine Learning Enthusiast"

];


let roleIndex=0;
let charIndex=0;


const typing=
document.querySelector(".typing");



function type(){

if(charIndex<roles[roleIndex].length){

typing.innerHTML+=
roles[roleIndex].charAt(charIndex);

charIndex++;

setTimeout(type,80);

}

else{

setTimeout(erase,1500);

}

}


function erase(){

if(charIndex>0){

typing.innerHTML=
roles[roleIndex]
.substring(0,charIndex-1);

charIndex--;

setTimeout(erase,50);

}

else{

roleIndex++;

if(roleIndex>=roles.length){

roleIndex=0;

}

setTimeout(type,300);

}

}


type();




const observer =
new IntersectionObserver((entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});


const hiddenElements=
document.querySelectorAll("section");


hiddenElements.forEach((el)=>{

el.classList.add("hidden");

observer.observe(el);

});


// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

