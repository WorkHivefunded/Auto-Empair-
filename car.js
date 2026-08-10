import { db } from "./firebase.js";

import {
ref,
push,
set,
onValue,
update,
remove
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// =====================
// ELEMENTS
// =====================

const addCarBtn = document.getElementById("addCarBtn");
const addCarForm = document.getElementById("addCarForm");
const saveCar = document.getElementById("saveCar");

const carList = document.getElementById("carList");
const searchCar = document.getElementById("searchCar");

const carNumber = document.getElementById("carNumber");
const carName = document.getElementById("carName");
const ownerName = document.getElementById("ownerName");
const ownerMobile = document.getElementById("ownerMobile");
const ownerLocation = document.getElementById("ownerLocation");

const carPrice = document.getElementById("carPrice");
const bookingCharge = document.getElementById("bookingCharge");
const fuelType = document.getElementById("fuelType");
const modelYear = document.getElementById("modelYear");
const carStatus = document.getElementById("carStatus");
const carDescription = document.getElementById("carDescription");

// =====================
// OPEN / CLOSE FORM
// =====================

addCarForm.style.display = "none";

addCarBtn.onclick = function(){

if(addCarForm.style.display=="none"){

addCarForm.style.display="block";

}else{

addCarForm.style.display="none";

}

};

// =====================
// SAVE CAR
// =====================

saveCar.onclick = function(){

if(
carNumber.value==""||
carName.value==""||
ownerName.value==""||
ownerMobile.value.length!=10
){

alert("Fill Correct Details");

return;

}

const newCar = push(ref(db,"cars"));

set(newCar,{

carNumber:carNumber.value,

carName:carName.value,

ownerName:ownerName.value,

ownerMobile:ownerMobile.value,

ownerLocation:ownerLocation.value,

carPrice:carPrice.value,

bookingCharge:bookingCharge.value,

fuelType:fuelType.value,

modelYear:modelYear.value,

status:carStatus.value,

description:carDescription.value

});

alert("Car Added");

};
// =====================
// LOAD CAR LIST
// =====================

onValue(ref(db,"cars"),(snapshot)=>{

carList.innerHTML="";

if(!snapshot.exists()){

carList.innerHTML=`
<div class="emptyBox">
<i class="ri-car-line"></i>
<h3>No Cars Added</h3>
<p>Add your first car.</p>
</div>
`;

return;

}

snapshot.forEach((item)=>{

const key=item.key;
const car=item.val();

const div=document.createElement("div");

div.className="carCard";

div.innerHTML=`

<h3>${car.carName}</h3>

<p><b>Car No:</b> ${car.carNumber}</p>

<p><b>Owner:</b> ${car.ownerName}</p>

<p><b>Mobile:</b> ${car.ownerMobile}</p>

<p><b>Location:</b> ${car.ownerLocation}</p>

<p><b>Price:</b> ₹${car.carPrice}</p>

<p><b>Booking:</b> ₹${car.bookingCharge}</p>

<p><b>Fuel:</b> ${car.fuelType}</p>

<p><b>Year:</b> ${car.modelYear}</p>

<p><b>Status:</b> ${car.status}</p>

<div class="carButtons">

<button class="editBtn" data-id="${key}">
Edit
</button>

<button class="deleteBtn" data-id="${key}">
Delete
</button>

<button class="lockBtn"
data-id="${key}"
data-status="${car.status}">
${car.status==="Available"?"Lock":"Unlock"}
</button>

</div>

`;

carList.appendChild(div);

});

});

// =====================
// SEARCH
// =====================

searchCar.addEventListener("keyup",()=>{

const value=searchCar.value.toLowerCase();

document.querySelectorAll(".carCard").forEach(card=>{

card.style.display=

card.innerText.toLowerCase().includes(value)

?

"block"

:

"none";

});

});
// =====================
// EDIT / DELETE / LOCK
// =====================

document.addEventListener("click", async (e) => {

    // DELETE
    if (e.target.classList.contains("deleteBtn")) {

        const id = e.target.dataset.id;

        if (!confirm("Delete this car?")) return;

        try {

            await remove(ref(db, "cars/" + id));

            alert("Car Deleted");

        } catch (error) {

            alert(error.message);

        }

    }

    // EDIT
    if (e.target.classList.contains("editBtn")) {

        const id = e.target.dataset.id;

        const newBooking = prompt("Enter New Booking Amount");

        if (newBooking === null || newBooking.trim() === "") return;

        try {

            await update(ref(db, "cars/" + id), {

                bookingCharge: newBooking

            });

            alert("Booking Updated");

        } catch (error) {

            alert(error.message);

        }

    }

    // LOCK / UNLOCK
    if (e.target.classList.contains("lockBtn")) {

        const id = e.target.dataset.id;

        const currentStatus = e.target.dataset.status;

        const newStatus =
            currentStatus === "Available"
            ? "Locked"
            : "Available";

        try {

            await update(ref(db, "cars/" + id), {

                status: newStatus

            });

            alert("Status Updated");

        } catch (error) {

            alert(error.message);

        }

    }

});
// =====================
// BACK BUTTON
// =====================

const backBtn = document.getElementById("backBtn");

if(backBtn){

backBtn.addEventListener("click",()=>{

window.location.href="index.html";

});

}

// =====================
// REFRESH BUTTON
// =====================

const refreshBtn=document.getElementById("refreshBtn");

if(refreshBtn){

refreshBtn.addEventListener("click",()=>{

location.reload();

});

}

// =====================
// CLEAR FORM
// =====================

function clearForm(){

carNumber.value="";
carName.value="";
ownerName.value="";
ownerMobile.value="";
ownerLocation.value="";
carPrice.value="";
bookingCharge.value="";
fuelType.value="";
modelYear.value="";
carStatus.value="Available";
carDescription.value="";

}

// =====================
// SAVE SUCCESS
// =====================

saveCar.addEventListener("click",()=>{

setTimeout(()=>{

clearForm();

addCarForm.style.display="none";

},500);

});

// =====================
// PAGE READY
// =====================

console.log("Auto Empire Car Management Ready");
