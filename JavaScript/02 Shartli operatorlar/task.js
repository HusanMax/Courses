// Task 1

let yosh = Number(prompt("Yoshingizni kirting"))

if(yosh >= 18){
    alert("kirishing mumkin")
}else if(yosh < 18){
    alert("kirsh mumkin emas")
}else{
    alert("Son kirting")
}

// Task 2

let baho = Number(prompt("Bahoni kirting"))

if(baho >= 90){
    alert(`${baho} baho turi: A`)
}else if(baho >= 60){
    alert(`${baho} baho turi: B`)
}else if(baho < 60){
    alert(`${baho} baho turi: F (yiqilding)`)
}else{
    alert("Yiqilding")
}

// Task 3

const isLogin = true
const isActive = true

if(isLogin && isActive){
    alert("true")
}

// Task 4

console.log(Boolean(0));         // false
console.log(Boolean("0"));       // true
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean([]));        // true
console.log(Boolean({}));        // true
console.log(Boolean(false));     // false
console.log(Boolean(true));      // true

// Task 5

let weekDay = "Dushanba";

switch (weekDay) {
  case "Dushanba":
  case "Seshanba":
  case "Chorshanba":
  case "Payshanba":
  case "Juma":
    console.log("Ish kuni");
    break;

  case "Shanba":
  case "Yakshanba":
    console.log("Dam olish kuni");
    break;

  default:
    console.log("Hafta kuni noto‘g‘ri kiritildi");
}

// task 6 
let score = 44;
console.log(score >= 50 ? "O'tdi" : "O'tmadi");