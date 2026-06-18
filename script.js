let currentPerson = "";
let photoIndex = 0;
let currentPhotos = [];

const pinkyLetter = `
Hey Pinky Bhattacharya,

Three years ago, I never thought a stranger would become someone so special to me.

Thank you for all the conversations, support, and memories along the way. Having you in my life is something I genuinely appreciate.

No matter where life takes us, you'll always have a special place in my heart. ❤️
`;

const suchetanaLetter = `
Hey Suchetana,

If there's one thing college gave me that I'll always be grateful for, it's our friendship.

We started with differences, disagreements, and a few moments of not talking at all. Yet somehow, those very moments made our bond stronger.

You've helped me understand things about life that no classroom ever could. Your perspective, patience, and the way you carry yourself have left a bigger impact on me than you probably realize.

Some people become part of your memories. A few become part of your growth.

Thank you for being one of those rare people. ❤️
`;

function hideAllScreens(){
document.querySelectorAll(".screen").forEach(screen=>{
screen.classList.remove("active");
});
}

function checkPassword(){

const password =
document.getElementById("passwordInput").value;

if(password==="2910"){

currentPerson="pinky";

document.getElementById("welcomeName").innerText =
"Hey Pinky ❤️";

document.getElementById("welcomeText").innerText =
"Someone made this little corner just for you.";

currentPhotos=[
"pinky1.jpg",
"pinky2.jpg"
];

document.getElementById("musicPlayer").src =
"perfectsongforpb.mp3";

document.getElementById("letterName").innerText =
"Pinky Bhattacharya ❤️";

document.getElementById("letterText").innerText =
pinkyLetter;

hideAllScreens();
document.getElementById("welcomeScreen")
.classList.add("active");

}

else if(password==="1408"){

currentPerson="suchetana";

document.getElementById("welcomeName").innerText =
"Hey Suchetana ❤️";

document.getElementById("welcomeText").innerText =
"A few memories and a little surprise are waiting for you.";

currentPhotos=[
"suchetana1.jpg",
"suchetana2.jpg"
];

document.getElementById("musicPlayer").src =
"nightchangesforsb.mp3";

document.getElementById("letterName").innerText =
"Suchetana Basu ❤️";

document.getElementById("letterText").innerText =
suchetanaLetter;

hideAllScreens();
document.getElementById("welcomeScreen")
.classList.add("active");

}

else{

document.getElementById("errorText")
.innerText="Wrong Password ❌";

}
}

function showStickers(){

hideAllScreens();

document.getElementById("stickerScreen")
.classList.add("active");

}

function showCamera(){

hideAllScreens();

document.getElementById("cameraScreen")
.classList.add("active");

}

function showPhoto(){

const photo =
document.getElementById("photoDisplay");

photo.style.display="block";

photo.src=currentPhotos[photoIndex];

photoIndex++;

if(photoIndex>1){

document.getElementById("photoContinue")
.style.display="inline-block";

}
}

function showFlower(){

hideAllScreens();

document.getElementById("flowerScreen")
.classList.add("active");

}

function flowerExplosion(){

alert("🌸 Surprise! A flower blooms for you ❤️");

document.getElementById("flowerContinue")
.style.display="inline-block";

}

function showMusic(){

hideAllScreens();

document.getElementById("musicScreen")
.classList.add("active");

}

function showLetter(){

hideAllScreens();

document.getElementById("letterScreen")
.classList.add("active");

createHearts();

}

function createHearts(){

setInterval(()=>{

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=
Math.random()*100+"vw";

heart.style.fontSize=
(12+Math.random()*18)+"px";

heart.style.animationDuration=
(5+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},10000);

},500);

}