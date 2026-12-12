let brand = "Zara"

let brands = ["Zara","Nike","Polo","Adidas","Puma"]

let [brand1,brand2,brand3,brand4,brand5] = brands

console.log(brand1);


let person = ["Husan", 22, false, 175, 65494,98798798,797,9,797,9,7,797,9,7979,7]

let [ism, yosh, uylangan, uzunligi, ...momo] = person

console.log(...momo);


const numbers = [1, 2, 3];

const [x, z, , y = 123123] = numbers;

console.log(z);

let user = [
  {
    id: 6,
    address: "Tashkent City",
    weight: 70,
    number: +998929299292,
    gender: "male",
  },
  {
    id: 5,
    address: "Tashkent City",
    weight: 70,
    number: +998929299292,
    gender: "male",
  },
  {
    id: 4,
    address: "Tashkent City",
    weight: 70,
    number: +998929299292,
    gender: "male",
  },
];

let { id, address, weight } = user;

let [birinchi, ikkinchi,uchinchi] = user

console.log(ikkinchi);


