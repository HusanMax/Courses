console.log(("Hello World"));

let yosh = 15

if(yosh >= 18){
    alert("Kirishingiz mumkin");
}else{
    alert("kirish mumkin emas faqat 18 dan")
}

let baho = 86

if(baho >= 90){
    alert(`${baho} baho turi: A`)
}else if(baho >= 60){
    alert(`${baho} baho turi: B`)
}else if(baho < 60){
    alert(`${baho} baho turi: F (yiqilding)`)
}else{
    alert("Yiqilding")
}

let isLoggidin = true
if(isLoggidin){
    console.log("Salom");
    
}

let age = 19
let hasDriverLicence = false

if(age >= 18 && hasDriverLicence){
    alert("Mashina Hayday olasan")
}else{
    alert("Mashina Hayday olmaysan")
}

let hafta0xiri = false
let bayramkuni = false

if(hafta0xiri || bayramkuni){
    alert("Bugun dam")
}else{
    alert("Tur ishla")
}


let isLoggidino = true
if(!isLoggidino){
    console.log("Login qiling");
}

let data = false

if(!data){
    console.log("Keyinroq urinib koring")
}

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