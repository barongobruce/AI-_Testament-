document.addEventListener("DOMContentLoaded", () => {

document.body.style.opacity = 0;

setTimeout(()=>{
document.body.style.transition = "1.5s ease";
document.body.style.opacity = 1;
},100);

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;

const subject = encodeURIComponent("Message from " + name);
const body = encodeURIComponent(
"Sender Email: " + email + "\n\nMessage:\n" + message
);

window.location.href =
`mailto:placeholder@email.com?subject=${subject}&body=${body}`;
});

});

document.addEventListener("DOMContentLoaded", () => {

const video = document.querySelector(".hero-video");

if(video){

setInterval(()=>{
video.currentTime = 0;
video.play();
},10000);

}

});