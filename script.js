// AOS Animation

AOS.init();


// Login Form

document
  .getElementById("loginForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Login Successful!");
});


// Register Form

document
  .getElementById("registerForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Registration Successful!");
});


// Dark Mode Toggle

const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", function() {

  document.body.classList.toggle("dark-mode");

});


// Welcome Console Message

window.onload = function() {

  console.log("Welcome to PSAU Scholarship Portal");

};