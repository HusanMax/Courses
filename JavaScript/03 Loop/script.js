// console.log(0)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log(6)

// let x = 0

// while(x <= 5){
//     console.log(x)
//     x = x + 1
// }

// let y = 11

// do{
//     console.log(y);
//     y = y + 1
// }while(y <= 10)


// for(let u = 8; u < 13; u = u + 1){
//     console.log(u)
// }

// for(let a = 100; a >= 84; a = a - 1){
//     console.log(a);
// }

// array

let isimlar = ["Behruz", "Husan", "Husniya", "Mustafo"]

let nomerlar = [1,2,3,4,5]

let oylar = ["Yanvar", "Fevral", "Mart"]

let programmingLanguage = ["JavaScript", "Python", "C++", "Java", "Ruby", "AZURE"]

// console.log(isimlar[1])
// console.log(nomerlar[2])
// console.log(oylar[0])
// console.log(programmingLanguage[3])
// console.log(programmingLanguage.length)

for(let i = 0; i < programmingLanguage.length; i++){
    console.log(programmingLanguage[i])
}

// object

let foydalanuvchi = {
    ismi: "Husan",
    age: 23,
    year: 2004,
    gender: "Male",
    email: "husannnax@gmail.com",
    isMeried: false
}

console.log(foydalanuvchi.ismi);
console.log(foydalanuvchi, foydalanuvchi.email);
console.log(...isimlar);
console.log(...oylar);


for(let key in foydalanuvchi){
    console.log(foydalanuvchi[key])
}
