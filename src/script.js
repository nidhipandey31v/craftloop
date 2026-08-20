const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");


// ==========================
// ROLE SELECTION
// ==========================

const roleButtons = document.querySelectorAll(".role-btn");
const selectedRole = document.getElementById("selectedRole");

roleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        roleButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedRole.value = button.textContent.trim().toLowerCase();

    });

});


// ==========================
// LOGIN
// ==========================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    // Empty fields
    if (email === "" || password === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "#ff6b6b";

        return;
    }


    // Wrong password
  if (password !== "123456") {

    document.getElementById("loginErrorPopup").classList.add("show");

    return;
}


    // Successful login
    message.textContent = "Login successful!";
    message.style.color = "#7cff9b";


    setTimeout(function() {

        window.location.href = "welcome.html";

    }, 1000);

});


// ==========================
// GET STARTED
// ==========================

function getStarted() {

    alert("Please login first to get started.");

    window.location.href = "login.html";
}
function closeLoginError() {
    document.getElementById("loginErrorPopup").classList.remove("show");
}