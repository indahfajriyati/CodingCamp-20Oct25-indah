// Typing animation for greeting
const userName = prompt("Masukkan nama Anda:");
const welcomeText = document.getElementById("welcomeText");
let message = "Hi, Welcome To Website";

if (userName) {
  message = `Hi ${userName}, Welcome To Website`;
}

let index = 0;
function typeEffect() {
  if (index < message.length) {
    welcomeText.textContent += message.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}
typeEffect();

// Live Time
function showTime() {
  document.getElementById("time").textContent = new Date().toLocaleString();
}
setInterval(showTime, 1000);

// Form validation + output
document.getElementById("messageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.querySelector("input[name='gender']:checked")?.value;
  const message = document.getElementById("messageText").value.trim();

  if (!name || !dob || !gender || !message) {
    alert("⚠️ Semua field wajib diisi!");
    return;
  }

  document.getElementById("outputName").textContent = name;
  document.getElementById("outputDob").textContent = dob;
  document.getElementById("outputGender").textContent = gender;
  document.getElementById("outputMessage").textContent = message;

  this.reset();
});
