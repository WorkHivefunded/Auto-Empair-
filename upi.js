// =====================================
// AUTO EMPIRE - UPI SETTINGS
// =====================================

import { db } from "./firebase.js";

import {
    ref,
    get,
    set
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// =====================================
// ELEMENTS
// =====================================

const upiInput =
    document.getElementById("upiInput");

const saveUPI =
    document.getElementById("saveUPI");

const currentUPI =
    document.getElementById("currentUPI");

const message =
    document.getElementById("message");


// =====================================
// LOAD CURRENT UPI
// =====================================

async function loadUPI() {

    try {

        const snapshot =
            await get(
                ref(db, "upiSettings")
            );


        if (
            snapshot.exists() &&
            snapshot.val().upiId
        ) {

            const savedUPI =
                snapshot.val().upiId;

            currentUPI.innerText =
                savedUPI;

            upiInput.value =
                savedUPI;

        } else {

            currentUPI.innerText =
                "No UPI ID saved";

        }

    } catch (error) {

        console.error(error);

        currentUPI.innerText =
            "Unable to load";

    }

}

loadUPI();


// =====================================
// SAVE UPI
// =====================================

if (saveUPI) {

    saveUPI.addEventListener(
        "click",
        async () => {

            const upi =
                upiInput.value
                    .trim()
                    .toLowerCase();


            if (!upi) {

                message.innerText =
                    "Please enter UPI ID.";

                message.style.color =
                    "#dc2626";

                return;

            }


            try {

                saveUPI.disabled =
                    true;

                saveUPI.innerText =
                    "Saving...";


                await set(
                    ref(db, "upiSettings"),
                    {
                        upiId: upi
                    }
                );


                currentUPI.innerText =
                    upi;


                message.innerText =
                    "UPI ID saved successfully.";

                message.style.color =
                    "#16a34a";


                saveUPI.innerText =
                    "Saved";

            } catch (error) {

                console.error(error);

                message.innerText =
                    "Unable to save UPI ID.";

                message.style.color =
                    "#dc2626";


                saveUPI.disabled =
                    false;

                saveUPI.innerText =
                    "Save UPI ID";

            }

        }
    );

}
