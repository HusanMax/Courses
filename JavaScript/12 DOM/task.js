// Task 1: textContent va innerHTML farqi
const infoBox = document.createElement("div");
infoBox.innerHTML = "<b>Qalin matn</b>";
document.body.append(infoBox);

const rawTextBox = document.createElement("p");
rawTextBox.textContent = "<b>Qalin matn</b>";
document.body.append(rawTextBox);

// Task 2: Massivdan dinamik ro'yxat yaratish
const users = ["Ali", "Sara", "John"];
const userList = document.createElement("ul");

users.forEach((user) => {
  const li = document.createElement("li");
  li.textContent = user;
  userList.append(li);
});

document.body.append(userList);

// Task 3: element.style va ko'rsatish / yashirish
const toggleVisibilityBtn = document.createElement("button");
toggleVisibilityBtn.textContent = "Yashirish / Ko'rsatish";
document.body.append(toggleVisibilityBtn);

userList.style.backgroundColor = "#1f2937";
userList.style.padding = "12px";
userList.style.borderRadius = "8px";

toggleVisibilityBtn.addEventListener("click", () => {
  if (userList.style.display === "none") {
    userList.style.display = "block";
  } else {
    userList.style.display = "none";
  }
});

// Task 4: classList (add, remove, toggle, contains)
const classBtn = document.createElement("button");
classBtn.textContent = "Class almashtirish";
document.body.append(classBtn);

classBtn.addEventListener("click", () => {
  classBtn.classList.toggle("active");
  classBtn.classList.remove("disabled");
  console.log("active bormi:", classBtn.classList.contains("active"));
});

// Task 5: Eventlar, Event Object, preventDefault() va this
const form = document.createElement("form");
const input = document.createElement("input");
input.type = "text";
input.placeholder = "Matn yozing...";

const submitBtn = document.createElement("button");
submitBtn.type = "submit";
submitBtn.textContent = "Yuborish";

form.append(input, submitBtn);
document.body.append(form);

input.addEventListener("input", (event) => {
  console.log("Event:", event.type, "| Qiymat:", event.target.value);
});

input.addEventListener("keydown", (event) => {
  console.log("Bosilgan tugma:", event.key);
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Forma sahifani yangilamasdan yuborildi:", input.value);
  this.reset();
});

// Task 6: Event Delegation
userList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    console.log("Bosilgan element:", event.target.textContent);
    this.style.border = "1px solid #22c55e";
  }
});