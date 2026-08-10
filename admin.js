// =====================================
// AUTO EMPIRE - ADMIN DASHBOARD
// =====================================

import { db } from "./firebase.js";

import {
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// =====================================
// ELEMENTS
// =====================================

const totalCars =
    document.getElementById("totalCars");

const availableCars =
    document.getElementById("availableCars");


// =====================================
// CAR COUNT
// =====================================

onValue(ref(db, "cars"), (snapshot) => {

    let total = 0;
    let available = 0;

    if (snapshot.exists()) {

        snapshot.forEach((item) => {

            const car =
                item.val() || {};

            total++;


            const status =
                String(
                    car.status || "Available"
                )
                .trim()
                .toLowerCase();


            if (
                status === "available" ||
                status === "active" ||
                status === ""
            ) {

                available++;

            }

        });

    }


    if (totalCars) {
        totalCars.innerText = total;
    }

    if (availableCars) {
        availableCars.innerText = available;
    }

});


// =====================================
// PAGE NAVIGATION
// =====================================

function openPage(page) {

    window.location.href = page;

}


// =====================================
// CAR MANAGEMENT
// =====================================

document
    .getElementById("carManagementBtn")
    ?.addEventListener("click", () => {

        openPage("car.html");

    });


document
    .getElementById("addCarBtn")
    ?.addEventListener("click", () => {

        openPage("car.html");

    });


// =====================================
// BOOKINGS
// =====================================

document
    .getElementById("bookingsBtn")
    ?.addEventListener("click", () => {

        openPage("booking.html");

    });


// =====================================
// PAYMENTS
// =====================================

document
    .getElementById("paymentBtn")
    ?.addEventListener("click", () => {

        openPage("admin-payment.html");

    });


// =====================================
// UPI SETTINGS
// =====================================

document
    .getElementById("upiBtn")
    ?.addEventListener("click", () => {

        openPage("upi.html");

    });


// =====================================
// LOCKED CARS
// =====================================

document
    .getElementById("lockedCarsBtn")
    ?.addEventListener("click", () => {

        openPage("locked-cars.html");

    });


// =====================================
// CUSTOMER
// =====================================

document
    .getElementById("customersBtn")
    ?.addEventListener("click", () => {

        openPage("customers.html");

    });


// =====================================
// TICKETS
// =====================================

document
    .getElementById("ticketsBtn")
    ?.addEventListener("click", () => {

        openPage("tickets.html");

    });


// =====================================
// REQUESTS
// =====================================

document
    .getElementById("requestsBtn")
    ?.addEventListener("click", () => {

        openPage("requests.html");

    });


// =====================================
// NOTIFICATIONS
// =====================================

document
    .getElementById("notificationsBtn")
    ?.addEventListener("click", () => {

        openPage("notifications.html");

    });


// =====================================
// REPORTS
// =====================================

document
    .getElementById("reportsBtn")
    ?.addEventListener("click", () => {

        openPage("reports.html");

    });


// =====================================
// SETTINGS
// =====================================

document
    .getElementById("settingsBtn")
    ?.addEventListener("click", () => {

        openPage("settings.html");

    });


// =====================================
// REFRESH
// =====================================

document
    .getElementById("refreshBtn")
    ?.addEventListener("click", () => {

        window.location.reload();

    });


// =====================================
// LOGOUT
// =====================================

document
    .getElementById("logoutBtn")
    ?.addEventListener("click", () => {

        window.location.href = "index.html";

    });


// =====================================
// DASHBOARD SEARCH
// =====================================

const dashboardSearch =
    document.getElementById(
        "dashboardSearch"
    );

if (dashboardSearch) {

    dashboardSearch.addEventListener(
        "input",
        () => {

            const value =
                dashboardSearch.value
                .trim()
                .toLowerCase();


            document
                .querySelectorAll(".menuCard")
                .forEach((card) => {

                    const text =
                        card.innerText
                        .toLowerCase();


                    card.style.display =
                        !value ||
                        text.includes(value)
                            ? ""
                            : "none";

                });

        }
    );

}
