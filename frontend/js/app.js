document
  .getElementById("signupForm")
  .addEventListener("submit", async (event) => {
    event.preventDefault(); //Prevent form submitting the default way

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
      alert("All fields are required.");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }

    window.location.href = "profile.html";
  });

const hostGameBtn = document.getElementById("hostGameBtn");
const joinGameBtn = document.getElementById("joinGameBtn");
const gameIdDisplay = document.getElementById("gameIdDisplay");
const joinSection = document.getElementById("joinSection");
const gameIdInput = document.getElementById("gameIdInput");
const joinSubmitBtn = document.getElementById("joinSubmitBtn");

function generateGameID() {
  return Math.floor(1000 + Math.random() * 9000); // Generates a random 4-digit number
}

if (hostGameBtn) {
  hostGameBtn.addEventListener("click", () => {
    const gameId = generateGameID();
    gameIdDisplay.textContent = "Your Game ID: " + gameId;
    joinSection.classList.add("hidden");
  });
}
if (joinGameBtn) {
  joinGameBtn.addEventListener("click", () => {
    joinSection.classList.remove("hidden");
  });
}

if (joinSubmitBtn) {
  joinSubmitBtn.addEventListener("click", () => {
    alert("Joining game with ID: " + gameIdInput.value);
  });
}
