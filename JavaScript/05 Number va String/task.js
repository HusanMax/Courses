// Task 1

let raqam = 6.979879879

console.log(Number(raqam.toFixed(2))); // 6.98 


// Task 2

raqam = 4.6;
let natija = Math.round(raqam);

console.log(natija); // 5

// Task 3

const tasodifiySon = Math.floor(Math.random() * 10) + 1;
console.log(tasodifiySon); // 1 dan 10 gacha butun son (1 va 10 ham kiradi)


// Task 4

const input = "42"; 

const num = Number(input.trim());
const intNum = parseInt(input.trim(), 10);

if (Number.isNaN(num)) {
  console.log("Bu to‘g‘ri son emas (NaN)");
} else {
  console.log("To‘g‘ri son:", num);
}

console.log("Butun son (parseInt):", intNum);


// Task 5

const parol = "12345";

if (parol.length < 8) {
  console.log("Xatolik: parol kamida 8 ta belgidan iborat bo‘lishi kerak!");
} else {
  console.log("Parol qabul qilindi.");
}

// Task 6

const submittedName = "husan";
const upperName = submittedName.trim().toUpperCase();

console.log(upperName); // "HUSAN"


// Task 7

const matn = "   Salom JavaScript!   ";
const tozalanganMatn = matn.trim();

console.log("Asl matn:", `"${matn}"`, "| Uzunligi:", matn.length);
console.log("Tozalangan:", `"${tozalanganMatn}"`, "| Uzunligi:", tozalanganMatn.length);
console.log("Olib tashlangan belgilar soni:", matn.length - tozalanganMatn.length);



// Task 8

const qidiruvSatri = "NestJS va PostgreSQL backend darslari";
const kalitSoz = "PostgreSQL";

const topildi = qidiruvSatri.toLowerCase().includes(kalitSoz.toLowerCase());

console.log(topildi ? "Kalit so‘z topildi" : "Kalit so‘z topilmadi");


// Task 9

function hisobla(a, b, callback) {
  const natija = a + b;
  callback(natija);
}

function natijaniKorsat(qiymat) {
  console.log("Hisoblangan natija:", qiymat);
}

hisobla(10, 15, natijaniKorsat); // Hisoblangan natija: 25


// Task 10

setTimeout(() => {
  console.log("Salom");
}, 2000); // 2000 ms = 2 soniya
