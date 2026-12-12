// Task 1
const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
  localStorage.setItem("theme", "dark");
});

// Task 2
const usernameInput = document.querySelector("#usernameInput");
usernameInput.addEventListener("input", () => {
  sessionStorage.setItem("username", usernameInput.value);
});

// Task 3
document.cookie = "user=Vali; max-age=86400; path=/";

// Task 4
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
});

// Task 5
const logoutBtn = document.querySelector("#logoutBtn");
logoutBtn.addEventListener("click", () => {
  localStorage.clear();
  sessionStorage.clear();
});
