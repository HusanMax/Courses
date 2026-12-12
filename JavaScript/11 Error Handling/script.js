let ism = "Sardor";
console.log(ism);

console.log(ism);

console.log("Alibek");

try {
  let yosh = 9;
  console.log(age);
} catch (error) {
  console.log(error.message);
}

try {
  let user = "";
  user.getDate();
} catch (error) {
  console.log(error);
}

try {
  eval("let weight = 24");
} catch (error) {
  console.log(error);
} finally {
  console.log("Xayr");
}


function tekshirish(password) {
  if (password.length < 6) {
    throw new Error("Backend apida muammo bor!");
  }

  return true;
}

console.log(tekshirish("2007"));

console.log("Hello");