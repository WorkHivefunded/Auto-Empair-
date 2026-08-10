"use strict";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    auth
} from "./firebase.js";


document.addEventListener("DOMContentLoaded", function () {

    const loginForm =
        document.getElementById("loginForm");

    const employeeIdInput =
        document.getElementById("employeeId");

    const passwordInput =
        document.getElementById("password");

    const loginButton =
        document.getElementById("loginButton");

    const loginMessage =
        document.getElementById("loginMessage");


    /* =================================
       LOGIN FORM
    ================================= */

    if (!loginForm) {
        return;
    }


    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            const email =
                employeeIdInput.value.trim();

            const password =
                passwordInput.value;


            if (!email || !password) {

                showMessage(
                    "Please enter your login details.",
                    "error"
                );

                return;
            }


            loginButton.disabled = true;

            loginButton.textContent =
                "SIGNING IN...";


            try {

                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );


                sessionStorage.setItem(
                    "autoEmpireLoggedIn",
                    "true"
                );


                sessionStorage.setItem(
                    "autoEmpireEmployeeId",
                    email
                );


                showMessage(
                    "Login successful.",
                    "success"
                );


                setTimeout(function () {

                    window.location.replace(
                        "index.html"
                    );

                }, 500);


            } catch (error) {

                loginButton.disabled = false;

                loginButton.textContent =
                    "LOGIN";


                showMessage(
                    getErrorMessage(error.code),
                    "error"
                );

            }

        }
    );


    /* =================================
       ERROR MESSAGE
    ================================= */

    function getErrorMessage(code) {

        switch (code) {

            case "auth/invalid-credential":
                return "Invalid login ID or password.";

            case "auth/invalid-email":
                return "Invalid login ID.";

            case "auth/user-disabled":
                return "This account is disabled.";

            case "auth/too-many-requests":
                return "Too many login attempts. Try again later.";

            case "auth/network-request-failed":
                return "Network connection failed.";

            default:
                return "Login failed. Please try again.";

        }

    }


    /* =================================
       PAGE MESSAGE
    ================================= */

    function showMessage(text, type) {

        if (!loginMessage) {
            return;
        }

        loginMessage.textContent =
            text;

        loginMessage.className =
            "login-message " + type;

    }

});