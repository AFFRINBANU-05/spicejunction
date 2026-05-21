import { auth, db } from "./firebase-config.js";

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const loginSection = document.getElementById("loginSection");

const dashboardSection = document.getElementById("dashboardSection");

const loginBtn = document.getElementById("loginBtn");

const logoutBtn = document.getElementById("logoutBtn");

const loginError = document.getElementById("loginError");

const loadingText = document.getElementById("loadingText");

const emptyText = document.getElementById("emptyText");

const applicationsTable =
  document.getElementById("applicationsTable");

const tableBody = document.getElementById("tableBody");

loginBtn.addEventListener("click", async () => {

  const email = document.getElementById("adminEmail").value;

  const password =
    document.getElementById("adminPassword").value;

  loginError.textContent = "";

  try{

    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  }catch(error){

    loginError.textContent =
      "Invalid email or password";
  }
});

logoutBtn.addEventListener("click", async () => {

  await signOut(auth);
});

onAuthStateChanged(auth, (user) => {

  if(user){

    loginSection.style.display = "none";

    dashboardSection.style.display = "block";

    loadApplications();

  }else{

    loginSection.style.display = "block";

    dashboardSection.style.display = "none";
  }
});

async function loadApplications(){

  loadingText.style.display = "block";

  applicationsTable.style.display = "none";

  emptyText.style.display = "none";

  tableBody.innerHTML = "";

  try{

    const q = query(
      collection(db, "applications"),
      orderBy("submittedAt", "desc")
    );

    const snapshot = await getDocs(q);

    loadingText.style.display = "none";

    if(snapshot.empty){

      emptyText.style.display = "block";

      return;
    }

    applicationsTable.style.display = "table";

    let count = 1;

    snapshot.forEach((doc) => {

      const data = doc.data();

      const row = `
        <tr>
          <td>${count++}</td>
          <td>${data.name}</td>
          <td>${data.email}</td>
          <td>${data.phone}</td>
          <td>${data.position}</td>
          <td>${data.experience}</td>
          <td>${data.reason}</td>
          <td>
            ${
              data.submittedAt
              ? new Date(
                  data.submittedAt.seconds * 1000
                ).toLocaleString()
              : "N/A"
            }
          </td>
        </tr>
      `;

      tableBody.innerHTML += row;
    });

  }catch(error){

    loadingText.textContent =
      "Failed to load applications.";
  }
}