const card = document.getElementById("authCard");
const toast = document.getElementById("toast");

function setMode(mode) {
  const isRegister = mode === "register";
  card.classList.toggle("register-mode", isRegister);
  toast.textContent = "";
  document.getElementById(isRegister ? "reg-name" : "login-email").focus({ preventScroll: true });
}

document.getElementById("showRegister").addEventListener("click", () => setMode("register"));
document.getElementById("showLogin").addEventListener("click", () => setMode("login"));
document.querySelectorAll("[data-show]").forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.show));
});

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  toast.textContent = "Demo login form submitted. Connect your authentication API to sign in.";
});
document.getElementById("registerForm").addEventListener("submit", (event) => {
  event.preventDefault();
  toast.textContent = "Demo registration form submitted. Connect your backend to create an account.";
});
