const login = document.getElementById("login");
const register = document.getElementById("register");
const forgot = document.getElementById("forgot");

function showLogin() {
  login.classList.remove("hidden");
  register.classList.add("hidden");
  forgot.classList.add("hidden");
}

function showRegister() {
  login.classList.add("hidden");
  register.classList.remove("hidden");
  forgot.classList.add("hidden");
}

function showForgot() {
  login.classList.add("hidden");
  register.classList.add("hidden");
  forgot.classList.remove("hidden");
}
