import { db } from "./firebase.js";
import { ref, get } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const progressBar = document.getElementById("progressBar");

let width = 0;

const loading = setInterval(async () => {

width++;

progressBar.style.width = width + "%";

if(width >= 100){

clearInterval(loading);

try{

// Last verified payment check

const snapshot = await get(ref(db,"payments"));

let verified = false;

if(snapshot.exists()){

snapshot.forEach((item)=>{

const payment = item.val();

if(payment.status === "Verified"){

verified = true;

}

});

}

if(verified){

window.location.replace("index.html");

}else{

window.location.replace("payment.html");

}

}catch(e){

window.location.replace("payment.html");

}

}

},30);
