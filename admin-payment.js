// =====================================
// AUTO EMPIRE - ADMIN PAYMENT
// =====================================

import { db } from "./firebase.js";

import {
    ref,
    onValue,
    update
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// =====================================
// ELEMENTS
// =====================================

const paymentList =
    document.getElementById("paymentList");

const paymentSearch =
    document.getElementById("paymentSearch");


// =====================================
// STORE PAYMENTS
// =====================================

let allPayments = {};


// =====================================
// LOAD PAYMENTS
// =====================================

onValue(
    ref(db, "payments"),
    (snapshot) => {

        if (!snapshot.exists()) {

            allPayments = {};

            renderPayments();

            return;
        }

        allPayments = snapshot.val() || {};

        renderPayments();
    },
    (error) => {

        console.error(error);

        paymentList.innerHTML = `
            <div class="emptyPayment">
                <i class="ri-error-warning-line"></i>
                <p>Unable to load payments.</p>
            </div>
        `;
    }
);


// =====================================
// SEARCH
// =====================================

paymentSearch.addEventListener(
    "input",
    renderPayments
);


// =====================================
// RENDER
// =====================================

function renderPayments() {

    const search =
        paymentSearch.value
        .trim()
        .toLowerCase();


    let html = "";

    const entries =
        Object.entries(allPayments)
        .reverse();


    entries.forEach(([id, payment]) => {

        const customer =
            String(payment.customerName || "");

        const mobile =
            String(payment.customerMobile || "");

        const car =
            String(payment.carNumber || "");

        const utr =
            String(payment.transactionId || "");


        const searchable =
            (
                customer +
                " " +
                mobile +
                " " +
                car +
                " " +
                utr
            ).toLowerCase();


        if (
            search &&
            !searchable.includes(search)
        ) {
            return;
        }


        html += createPaymentCard(
            id,
            payment
        );

    });


    if (!html) {

        paymentList.innerHTML = `
            <div class="emptyPayment">
                <i class="ri-file-search-line"></i>
                <p>No payment found.</p>
            </div>
        `;

        return;
    }


    paymentList.innerHTML = html;


    // =================================
    // VERIFY BUTTONS
    // =================================

    document
        .querySelectorAll(".verifyBtn")
        .forEach((button) => {

            button.addEventListener(
                "click",
                () => {

                    verifyPayment(
                        button.dataset.id
                    );

                }
            );

        });


    // =================================
    // REJECT BUTTONS
    // =================================

    document
        .querySelectorAll(".rejectBtn")
        .forEach((button) => {

            button.addEventListener(
                "click",
                () => {

                    rejectPayment(
                        button.dataset.id
                    );

                }
            );

        });

}


// =====================================
// PAYMENT CARD
// =====================================

function createPaymentCard(id, payment) {

    const status =
        payment.status || "Pending";


    const statusText =
        status === "Verified"
            ? "Verified"
            : status === "Rejected"
                ? "Rejected"
                : "Pending Verification";


    let screenshotHTML = "";


    if (payment.paymentScreenshot) {

        screenshotHTML = `
            <div class="screenshotBox">

                <p>Payment Screenshot</p>

                <img
                    src="${payment.paymentScreenshot}"
                    alt="Payment Screenshot">

            </div>
        `;

    }


    const actions =
        status === "Pending"
            ? `
                <div class="paymentActions">

                    <button
                        class="verifyBtn"
                        data-id="${id}">

                        <i class="ri-checkbox-circle-line"></i>
                        Verify Payment

                    </button>

                    <button
                        class="rejectBtn"
                        data-id="${id}">

                        <i class="ri-close-circle-line"></i>
                        Reject

                    </button>

                </div>
            `
            : "";


    return `

        <div class="paymentItem">

            <div class="paymentTop">

                <h3>
                    ${escapeHTML(
                        payment.customerName ||
                        "Customer"
                    )}
                </h3>

                <span>
                    ${statusText}
                </span>

            </div>


            <div class="paymentDetails">

                <div class="paymentDetail">

                    <small>Mobile</small>

                    <strong>
                        ${escapeHTML(
                            payment.customerMobile || "-"
                        )}
                    </strong>

                </div>


                <div class="paymentDetail">

                    <small>Car</small>

                    <strong>
                        ${escapeHTML(
                            payment.carName || "-"
                        )}
                    </strong>

                </div>


                <div class="paymentDetail">

                    <small>Car Number</small>

                    <strong>
                        ${escapeHTML(
                            payment.carNumber || "-"
                        )}
                    </strong>

                </div>


                <div class="paymentDetail">

                    <small>Payment Method</small>

                    <strong>
                        ${escapeHTML(
                            payment.paymentMethod || "-"
                        )}
                    </strong>

                </div>


                <div class="paymentDetail">

                    <small>UTR / Transaction ID</small>

                    <strong>
                        ${escapeHTML(
                            payment.transactionId || "-"
                        )}
                    </strong>

                </div>


                <div class="paymentDetail">

                    <small>Payment Date</small>

                    <strong>
                        ${formatDate(
                            payment.paymentDate
                        )}
                    </strong>

                </div>

            </div>


            <div class="paymentAmount">

                <span>
                    Booking Charges
                </span>

                <strong>
                    ₹${Number(
                        payment.bookingAmount || 0
                    ).toLocaleString("en-IN")}
                </strong>

            </div>


            ${screenshotHTML}


            ${actions}

        </div>

    `;

}


// =====================================
// VERIFY PAYMENT
// =====================================

async function verifyPayment(id) {

    try {

        await update(
            ref(db, "payments/" + id),
            {
                status: "Verified",
                verificationTime: Date.now(),
                adminRemark: "Payment verified"
            }
        );

    } catch (error) {

        console.error(error);

    }

}


// =====================================
// REJECT PAYMENT
// =====================================

async function rejectPayment(id) {

    try {

        await update(
            ref(db, "payments/" + id),
            {
                status: "Rejected",
                verificationTime: Date.now(),
                adminRemark: "Payment rejected"
            }
        );

    } catch (error) {

        console.error(error);

    }

}


// =====================================
// DATE
// =====================================

function formatDate(value) {

    if (!value) {
        return "-";
    }


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "-";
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
// SECURITY
// =====================================

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}
