// =====================================
// AUTO EMPIRE - CUSTOMER PAYMENT
// =====================================

import { db } from "./firebase.js";

import {
    ref,
    get,
    push,
    set,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// =====================================
// ELEMENTS
// =====================================

const carNumberInput =
    document.getElementById("carNumberInput");

const findCar =
    document.getElementById("findCar");

const carName =
    document.getElementById("carName");

const carNumber =
    document.getElementById("carNumber");

const bookingAmount =
    document.getElementById("bookingAmount");

const payableAmount =
    document.getElementById("payableAmount");

const customerName =
    document.getElementById("customerName");

const customerMobile =
    document.getElementById("customerMobile");

const upiId =
    document.getElementById("upiId");

const payNow =
    document.getElementById("payNow");

const payMessage =
    document.getElementById("payMessage");

const paymentDetails =
    document.getElementById("paymentDetails");

const paymentMethod =
    document.getElementById("paymentMethod");

const transactionId =
    document.getElementById("transactionId");

const paymentScreenshot =
    document.getElementById("paymentScreenshot");

const submitPayment =
    document.getElementById("submitPayment");

const paymentMessage =
    document.getElementById("paymentMessage");

const paymentStatus =
    document.getElementById("paymentStatus");

const statusTransaction =
    document.getElementById("statusTransaction");

const verificationTime =
    document.getElementById("verificationTime");

const carMessage =
    document.getElementById("carMessage");


// =====================================
// VARIABLES
// =====================================

let selectedCarData = null;
let paymentStarted = false;
let paymentSubmitted = false;
let statusListenerStarted = false;


// =====================================
// MESSAGE
// =====================================

function showMessage(element, text, color) {

    if (!element) return;

    element.innerText = text;
    element.style.color = color;

}


// =====================================
// FIND CAR
// =====================================

if (findCar) {

    findCar.addEventListener("click", async () => {

        const number =
            carNumberInput?.value
                .trim()
                .toUpperCase()
                .replace(/\s+/g, "");

        if (!number) {

            showMessage(
                carMessage,
                "Please enter Car Number.",
                "#dc2626"
            );

            return;
        }


        try {

            const snapshot =
                await get(ref(db, "cars"));


            if (!snapshot.exists()) {

                showMessage(
                    carMessage,
                    "No cars available.",
                    "#dc2626"
                );

                return;
            }


            let found = false;


            snapshot.forEach((item) => {

                const data =
                    item.val() || {};


                const firebaseNumber =
                    String(
                        data.carNumber || ""
                    )
                    .trim()
                    .toUpperCase()
                    .replace(/\s+/g, "");


                if (
                    firebaseNumber === number
                ) {

                    found = true;


                    selectedCarData = {
                        key: item.key,
                        ...data
                    };


                    // CAR NAME

                    if (carName) {

                        carName.innerText =
                            data.carName ||
                            "-";

                    }


                    // CAR NUMBER

                    if (carNumber) {

                        carNumber.innerText =
                            data.carNumber ||
                            "-";

                    }


                    // BOOKING CHARGE

                    const charge =
                        Number(
                            data.bookingCharge ??
                            data.bookingAmount ??
                            data.bookingCharges ??
                            0
                        );


                    if (bookingAmount) {

                        bookingAmount.innerText =
                            "₹" +
                            charge.toLocaleString(
                                "en-IN"
                            );

                    }


                    if (payableAmount) {

                        payableAmount.innerText =
                            "₹" +
                            charge.toLocaleString(
                                "en-IN"
                            );

                    }


                    // CAR STATUS

                    const status =
                        String(
                            data.status ||
                            "Available"
                        )
                        .trim()
                        .toLowerCase();


                    if (
                        status === "locked" ||
                        status === "sold" ||
                        status === "booked"
                    ) {

                        if (payNow) {
                            payNow.disabled = true;
                        }

                        showMessage(
                            carMessage,
                            "This car is unavailable.",
                            "#dc2626"
                        );

                    } else {

                        if (payNow) {
                            payNow.disabled = false;
                        }

                        showMessage(
                            carMessage,
                            "Car found successfully.",
                            "#16a34a"
                        );

                    }

                }

            });


            if (!found) {

                selectedCarData = null;

                if (carName)
                    carName.innerText = "-";

                if (carNumber)
                    carNumber.innerText = "-";

                if (bookingAmount)
                    bookingAmount.innerText = "₹0";

                if (payableAmount)
                    payableAmount.innerText = "₹0";


                showMessage(
                    carMessage,
                    "Car Number not found.",
                    "#dc2626"
                );

            }

        } catch (error) {

            console.error(
                "Car search error:",
                error
            );

            showMessage(
                carMessage,
                "Unable to load cars.",
                "#dc2626"
            );

        }

    });

}


// =====================================
// LOAD ADMIN UPI
// =====================================

async function loadUPI() {

    try {

        const snapshot =
            await get(
                ref(db, "upiSettings")
            );


        if (
            snapshot.exists() &&
            upiId
        ) {

            const data =
                snapshot.val();

            upiId.innerText =
                data.upiId ||
                "UPI Not Available";

        }

    } catch (error) {

        console.error(
            "UPI error:",
            error
        );

        if (upiId) {

            upiId.innerText =
                "UPI Not Available";

        }

    }

}

loadUPI();


// =====================================
// PAY NOW
// =====================================

// =====================================
// PAY NOW
// =====================================

if (payNow) {

    payNow.addEventListener("click", () => {

        if (!selectedCarData) {

            showMessage(
                payMessage,
                "First search your car.",
                "#dc2626"
            );

            return;
        }

        const amount =
            Number(
                selectedCarData.bookingCharge ??
                selectedCarData.bookingAmount ??
                selectedCarData.bookingCharges ??
                0
            );

        const upi =
            upiId?.innerText.trim() || "";

        if (
            !upi ||
            upi === "Loading..." ||
            upi === "UPI Not Available"
        ) {

            showMessage(
                payMessage,
                "UPI payment is currently unavailable.",
                "#dc2626"
            );

            return;
        }

        if (amount <= 0) {

            showMessage(
                payMessage,
                "Booking amount is not available.",
                "#dc2626"
            );

            return;
        }


        // Payment process started
        paymentStarted = true;


        // Show payment details
        if (paymentDetails) {
            paymentDetails.style.display = "block";
        }


        // Create UPI payment link
        const upiLink =
            "upi://pay" +
            "?pa=" +
            encodeURIComponent(upi) +
            "&pn=" +
            encodeURIComponent("Auto Empire") +
            "&am=" +
            encodeURIComponent(amount) +
            "&cu=INR";


        // Try opening UPI app
        window.location.href = upiLink;


        // Show UTR section
        setTimeout(() => {

            if (paymentDetails) {
                paymentDetails.style.display = "block";
            }

        }, 1500);

    });

}

// =====================================
// SUBMIT PAYMENT
// =====================================

if (submitPayment) {

    submitPayment.addEventListener(
        "click",
        async () => {

            if (!selectedCarData) {

                showMessage(
                    paymentMessage,
                    "First search your car.",
                    "#dc2626"
                );

                return;
            }


            if (
                !customerName?.value.trim()
            ) {

                showMessage(
                    paymentMessage,
                    "Enter customer name.",
                    "#dc2626"
                );

                return;
            }


            if (
                !customerMobile?.value.trim()
            ) {

                showMessage(
                    paymentMessage,
                    "Enter mobile number.",
                    "#dc2626"
                );

                return;
            }


            if (!paymentStarted) {

                showMessage(
                    paymentMessage,
                    "Please complete payment first.",
                    "#dc2626"
                );

                return;
            }


            if (
                !paymentMethod?.value
            ) {

                showMessage(
                    paymentMessage,
                    "Select payment method.",
                    "#dc2626"
                );

                return;
            }


            if (
                !transactionId?.value.trim()
            ) {

                showMessage(
                    paymentMessage,
                    "Enter UTR / Transaction ID.",
                    "#dc2626"
                );

                return;
            }


            if (
                !paymentScreenshot?.files?.[0]
            ) {

                showMessage(
                    paymentMessage,
                    "Upload payment screenshot.",
                    "#dc2626"
                );

                return;
            }


            try {

                submitPayment.disabled = true;

                submitPayment.innerText =
                    "Submitting...";


                const file =
                    paymentScreenshot.files[0];


                const screenshot =
                    await fileToBase64(file);


                const amount =
                    Number(
                        selectedCarData.bookingCharge ??
                        selectedCarData.bookingAmount ??
                        selectedCarData.bookingCharges ??
                        0
                    );


                const paymentRef =
                    push(
                        ref(db, "payments")
                    );


                await set(
                    paymentRef,
                    {

                        customerName:
                            customerName.value.trim(),

                        customerMobile:
                            customerMobile.value.trim(),

                        carName:
                            selectedCarData.carName ||
                            "",

                        carNumber:
                            selectedCarData.carNumber ||
                            "",

                        bookingAmount:
                            amount,

                        paymentMethod:
                            paymentMethod.value,

                        transactionId:
                            transactionId.value.trim(),

                        paymentScreenshot:
                            screenshot,

                        status:
                            "Pending",

                        paymentDate:
                            Date.now(),

                        verificationTime:
                            null,

                        adminRemark:
                            ""

                    }
                );


                paymentSubmitted = true;


                showMessage(
                    paymentMessage,
                    "Payment submitted. Waiting for Admin verification.",
                    "#16a34a"
                );


                if (paymentStatus) {

                    paymentStatus.innerText =
                        "Pending Verification";

                    paymentStatus.style.background =
                        "#f59e0b";

                }


                if (statusTransaction) {

                    statusTransaction.innerText =
                        transactionId.value.trim();

                }


                if (verificationTime) {

                    verificationTime.innerText =
                        "Waiting for Admin";

                }


                submitPayment.innerText =
                    "Submitted";


                listenPaymentStatus();

            } catch (error) {

                console.error(
                    "Payment error:",
                    error
                );

                showMessage(
                    paymentMessage,
                    "Payment submission failed.",
                    "#dc2626"
                );

                submitPayment.disabled =
                    false;

                submitPayment.innerText =
                    "Submit For Verification";

            }

        }
    );

}


// =====================================
// LIVE VERIFICATION
// =====================================

function listenPaymentStatus() {

    if (
        !paymentSubmitted ||
        statusListenerStarted
    ) {
        return;
    }


    const utr =
        transactionId?.value.trim();


    if (!utr) return;


    statusListenerStarted = true;


    onValue(
        ref(db, "payments"),
        (snapshot) => {

            if (!snapshot.exists()) {
                return;
            }


            snapshot.forEach((item) => {

                const payment =
                    item.val() || {};


                const savedUTR =
                    String(
                        payment.transactionId || ""
                    )
                    .trim()
                    .toLowerCase();


                if (
                    savedUTR !==
                    utr.toLowerCase()
                ) {
                    return;
                }


                const status =
                    payment.status ||
                    "Pending";


                if (
                    status === "Verified"
                ) {

                    if (paymentStatus) {

                        paymentStatus.innerText =
                            "Verified";

                        paymentStatus.style.background =
                            "#16a34a";

                    }


                    if (verificationTime) {

                        verificationTime.innerText =
                            payment.verificationTime
                                ? formatDate(
                                    payment.verificationTime
                                )
                                : "Verified by Admin";

                    }


                } else if (
                    status === "Rejected"
                ) {

                    if (paymentStatus) {

                        paymentStatus.innerText =
                            "Rejected";

                        paymentStatus.style.background =
                            "#dc2626";

                    }


                    if (verificationTime) {

                        verificationTime.innerText =
                            "Payment rejected by Admin";

                    }

                }

            });

        }
    );

}


// =====================================
// FILE → BASE64
// =====================================

function fileToBase64(file) {

    return new Promise(
        (resolve, reject) => {

            const reader =
                new FileReader();


            reader.onload =
                () => resolve(
                    reader.result
                );


            reader.onerror =
                () => reject(
                    new Error(
                        "File read failed"
                    )
                );


            reader.readAsDataURL(file);

        }
    );

}


// =====================================
// DATE
// =====================================

function formatDate(value) {

    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "Verified by Admin";

    }


    return date.toLocaleString(
        "en-IN",
        {
            dateStyle: "medium",
            timeStyle: "short"
        }
    );

}

// =====================================
// UPI APP BUTTONS
// =====================================

const upiApps =
    document.getElementById("upiApps");

const phonePeBtn =
    document.getElementById("phonePeBtn");

const gpayBtn =
    document.getElementById("gpayBtn");

const paytmBtn =
    document.getElementById("paytmBtn");


// Show payment apps after Pay Now

if (payNow) {

    payNow.addEventListener("click", () => {

        if (
            selectedCarData &&
            upiApps
        ) {

            upiApps.style.display =
                "block";

        }

    });

}


// =====================================
// CREATE UPI LINK
// =====================================

function openUPIApp(app) {

    if (!selectedCarData) {

        showMessage(
            payMessage,
            "First search your car.",
            "#dc2626"
        );

        return;
    }


    const amount =
        Number(
            selectedCarData.bookingCharge ??
            selectedCarData.bookingAmount ??
            selectedCarData.bookingCharges ??
            0
        );


    const upi =
        upiId?.innerText.trim() || "";


    if (!upi || amount <= 0) {

        showMessage(
            payMessage,
            "Payment details are not available.",
            "#dc2626"
        );

        return;
    }


    paymentStarted = true;


    let link = "";


    if (app === "phonepe") {

        link =
            "phonepe://pay" +
            "?pa=" +
            encodeURIComponent(upi) +
            "&pn=" +
            encodeURIComponent("Auto Empire") +
            "&am=" +
            encodeURIComponent(amount) +
            "&cu=INR";

    }


    if (app === "gpay") {

        link =
            "tez://upi/pay" +
            "?pa=" +
            encodeURIComponent(upi) +
            "&pn=" +
            encodeURIComponent("Auto Empire") +
            "&am=" +
            encodeURIComponent(amount) +
            "&cu=INR";

    }


    if (app === "paytm") {

        link =
            "paytmmp://pay" +
            "?pa=" +
            encodeURIComponent(upi) +
            "&pn=" +
            encodeURIComponent("Auto Empire") +
            "&am=" +
            encodeURIComponent(amount) +
            "&cu=INR";

    }


    window.location.href = link;


    setTimeout(() => {

        if (paymentDetails) {

            paymentDetails.style.display =
                "block";

        }

    }, 1500);

}


// =====================================
// BUTTON EVENTS
// =====================================

phonePeBtn?.addEventListener(
    "click",
    () => openUPIApp("phonepe")
);

gpayBtn?.addEventListener(
    "click",
    () => openUPIApp("gpay")
);

paytmBtn?.addEventListener(
    "click",
    () => openUPIApp("paytm")
);