let array = [1,2,3]

console.log(array[1]);

for(const number of array){
    console.log(number);
}

for(let i = 0; i < array.length; i++){
    console.log(array[i]);
}

let mevalar = ["olma", "Nok", "Olcha", "Banan"]

console.log(mevalar);

mevalar.push("uzum")

console.log(mevalar);

mevalar.pop()

console.log(mevalar);

mevalar.unshift("ananas")

console.log(mevalar);

mevalar.shift()

console.log(mevalar);

const narxlar = [100,200,300,400]

console.log(narxlar.map(narxlar => narxlar + "$"));

const sonlar = [1,2,3,4,5,6,7,8,9,10]

console.log(sonlar.filter(number => number % 2 === 0));

console.log(sonlar.filter(number => number % 2 !== 0));


let users = [
    { id: 1, name: "Husan" },
    { id: 2, name: "Raxmatillo" },
    { id: 1, name: "Boshqa Husan" }
];

const topilgan = users.find(user => user.id === 1);
console.log(topilgan);

const filtrlangan = users.filter(user => user.id === 1);
console.log(filtrlangan);


const raqamlar = [10, 20, 30]

raqamlar.forEach(raqam => console.log(raqam * 30))

const letters = ["a", "b", "c", "d", "e"]

console.log(letters.slice(0, 3))

console.log(letters.splice(0, 2))

const prices = [10, 20, 30]

console.log(prices.reduce((yiguvchi, price) => yiguvchi * price, 1))
