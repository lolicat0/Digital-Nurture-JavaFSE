console.log("Welcome to the Community Portal");

const events = [

{
name:"Music Festival",
category:"Music",
date:"25 June 2026",
seats:120
},

{
name:"Coding Workshop",
category:"Education",
date:"28 June 2026",
seats:50
},

{
name:"Sports Meet",
category:"Sports",
date:"30 June 2026",
seats:80
}

];

document.addEventListener("DOMContentLoaded", () => {

displayEvents();
loadPreference();

});

function displayEvents(){

const container =
document.getElementById("eventContainer");

events.forEach(event=>{

const card =
document.createElement("div");

card.className="eventCard";

card.innerHTML=`

<h3>${event.name}</h3>

<p><strong>Category:</strong>
${event.category}</p>

<p><strong>Date:</strong>
${event.date}</p>

<p><strong>Seats:</strong>
${event.seats}</p>

<button onclick="registerUser('${event.name}')">
Register
</button>

`;

container.appendChild(card);

});

}

function registerUser(name){

alert(`Registered for ${name}`);

}

function validatePhone(){

const phone =
document.getElementById("phone").value;

if(!/^[0-9]{10}$/.test(phone)){

alert("Enter a valid 10-digit phone number");

}

}

function showFee(){

document.getElementById(
"selectedEvent"
).innerHTML =
"Selected Event : " + event;

}

function loadPreference(){

const saved =
localStorage.getItem("preferredEvent");

if(saved){

document.getElementById("eventType").value =
saved;

showFee();

}

}

function clearPreferences(){

localStorage.clear();

sessionStorage.clear();

document.getElementById(
"eventType"
).value="";

document.getElementById(
"feeDisplay"
).innerHTML="";

alert(
"Saved preferences removed successfully."
);

}

function countCharacters(){

let count =
document.getElementById("feedback")
.value.length;

document.getElementById("charCount")
.innerHTML =
count + " Characters";

}

function showConfirmation(){

alert(
"Registration Submitted Successfully!"
);

}

document.getElementById(
"registrationForm"
).addEventListener("submit",
function(e){

e.preventDefault();

document.getElementById(
"outputMessage"
).innerHTML =
"Registration Successful";

});

function enlargeImage(img){

if(img.style.transform==="scale(1.4)"){

img.style.transform="scale(1)";

}
else{

img.style.transform="scale(1.4)";

}

}

function videoReady(){

document.getElementById(
"videoMessage"
).innerHTML =
"Video Ready To Play";

}

function findLocation(){

const output =
document.getElementById("locationOutput");

output.innerHTML =
"Finding nearby events...";

navigator.geolocation.getCurrentPosition(

(position)=>{

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

output.innerHTML=`

<div class="location-card">

<h3>Your Location Found</h3>

<p>Latitude: ${lat}</p>

<p>Longitude: ${lon}</p>

<hr>

<h4>Nearest Events</h4>

<ul>

<li>
Community Music Festival
(2.5 km away)
</li>

<li>
Coding Workshop
(4 km away)
</li>

<li>
Sports Meet
(5 km away)
</li>

</ul>

</div>

`;

},

(error)=>{

switch(error.code){

case error.PERMISSION_DENIED:

output.innerHTML=
"Location access denied.";

break;

case error.TIMEOUT:

output.innerHTML=
"Location request timed out.";

break;

default:

output.innerHTML=
"Unable to retrieve location.";

}

},

{
enableHighAccuracy:true,
timeout:5000,
maximumAge:0
}

);

}

window.onbeforeunload = function(){

return "Are you sure you want to leave?";

};