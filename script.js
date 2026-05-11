// script.js

const form = document.getElementById("myForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  // Input values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const messageError = document.getElementById("messageError");

  // Clear old errors
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  messageError.textContent = "";

  let isValid = true;

  // Name Validation
  if(name === ""){
    nameError.textContent = "Name is required";
    isValid = false;
  }

  // Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(email === ""){
    emailError.textContent = "Email is required";
    isValid = false;
  }
  else if(!email.match(emailPattern)){
    emailError.textContent = "Enter valid email";
    isValid = false;
  }

  // Phone Validation
  const phonePattern = /^[0-9]{10}$/;

  if(phone === ""){
    phoneError.textContent = "Phone number is required";
    isValid = false;
  }
  else if(!phone.match(phonePattern)){
    phoneError.textContent = "Enter valid 10-digit number";
    isValid = false;
  }

  // Message Validation
  if(message === ""){
    messageError.textContent = "Message is required";
    isValid = false;
  }

  // Success
  if(isValid){
    alert("Form submitted successfully!");
    form.reset();
  }

});