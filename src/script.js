const signupForm = document.getElementById("signupForm");
const apiMessage = document.getElementById("apiMessage");
const backToLogin = document.getElementById("backToLogin");


/* =========================================
   SIGNUP FORM
========================================= */

signupForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const fullName =
        document.getElementById("fullName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;


    /* Basic validation */

    if (!fullName || !email || !password) {

        apiMessage.textContent =
            "Please complete all the required fields.";

        return;
    }


    if (password.length < 8) {

        apiMessage.textContent =
            "Password must contain at least 8 characters.";

        return;
    }


    /* Temporary frontend behavior */

    apiMessage.textContent =
        "Creating your CraftLoop account...";


    /*
        BACKEND API WILL BE CONNECTED HERE.

        Example:

        const response = await fetch(
            "YOUR_BACKEND_API/signup",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    fullName,
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }
    */


    setTimeout(() => {

        apiMessage.textContent =
            "Your signup form is ready. Backend API can now be connected.";

    }, 800);

});


/* =========================================
   BACK TO LOGIN
========================================= */

backToLogin.addEventListener("click", function (event) {

    event.preventDefault();

    /*
        Change this path when your actual
        login page is created.
    */

    window.location.href = "index.html";

});