import { db } from "./firebase-config.js";

import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const form = document.getElementById("applicationForm");

const submitBtn = document.getElementById("submitBtn");

const successMessage = document.getElementById("successMessage");

const errorMessage = document.getElementById("errorMessage");

function clearErrors(){

  document.querySelectorAll(".error").forEach(error => {
    error.textContent = "";
  });
}

function validateForm(){

  clearErrors();

  let isValid = true;

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const phone = document.getElementById("phone").value.trim();

  const position = document.getElementById("position").value;

  const experience = document.getElementById("experience").value;

  const reason = document.getElementById("reason").value.trim();

  if(name === ""){
    document.getElementById("nameError").textContent =
      "Name is required";
    isValid = false;
  }

  if(email === "" || !email.includes("@")){
    document.getElementById("emailError").textContent =
      "Enter valid email";
    isValid = false;
  }

  if(phone.length < 10){
    document.getElementById("phoneError").textContent =
      "Enter valid phone number";
    isValid = false;
  }

  if(position === ""){
    document.getElementById("positionError").textContent =
      "Select a position";
    isValid = false;
  }

  if(reason.length < 20){
    document.getElementById("reasonError").textContent =
      "Minimum 20 characters required";
    isValid = false;
  }

  return isValid;
}

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  successMessage.style.display = "none";

  errorMessage.style.display = "none";

  if(!validateForm()){
    return;
  }

  submitBtn.disabled = true;

  submitBtn.textContent = "Submitting...";

  try{

    await addDoc(collection(db, "applications"), {

      name: document.getElementById("name").value,

      email: document.getElementById("email").value,

      phone: document.getElementById("phone").value,

      position: document.getElementById("position").value,

      experience: document.getElementById("experience").value,

      reason: document.getElementById("reason").value,

      submittedAt: serverTimestamp()
    });

    successMessage.style.display = "block";

    successMessage.textContent =
      "Application submitted successfully!";

    form.reset();

  }catch(error){

    errorMessage.style.display = "block";

    errorMessage.textContent =
      "Failed to submit application.";

  }

  submitBtn.disabled = false;

  submitBtn.textContent = "Submit Application";
});