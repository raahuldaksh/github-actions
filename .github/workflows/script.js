const loginForm = document.querySelector("#login-form");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#password-toggle");
const logoutForm = document.querySelector("#logout-form");
const pageEvent = window.location.hash;

if (pageEvent === "#login") {
  console.log("Login ho gaya hai");
} else if (pageEvent === "#logout") {
  console.log("Logout ho gaya hai");
}

if (pageEvent === "#login" || pageEvent === "#logout") {
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
}

if (passwordToggle && passwordInput) {
  passwordToggle.addEventListener("click", () => {
    const isPasswordHidden = passwordInput.type === "password";
    passwordInput.type = isPasswordHidden ? "text" : "password";
    passwordToggle.textContent = isPasswordHidden ? "Hide" : "Show";
    passwordToggle.setAttribute("aria-pressed", String(isPasswordHidden));
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!loginForm.reportValidity()) {
      return;
    }

    window.location.assign("./home.html#login");
  });
}

if (logoutForm) {
  logoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.assign("./index.html#logout");
  });
}