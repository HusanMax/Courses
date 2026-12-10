// Task 1

let t1 = 1

while(t1 <= 10){
    console.log(t1)
    t1++
}
// Task 2

let sayHello = false;

do {
  console.log("Salom");
} while (sayHello);

// Task 3

let ismlar = ['Ali', 'Vali', 'Soli'];

for (const isim of ismlar) {
  console.log(isim); 
}

// Task 4

let sonlar = [1, 2, 3, 4, 5, 6];

console.log(sonlar.length);

// Task 5

let foydalanuvchi = {ism: 'Ali', yosh: 25};

for(let user in foydalanuvchi){
    console.log(foydalanuvchi[user]);
    
}


// Task 6 

for(let n = 1; n <= 10; n++){
    console.log(n);
    if(n === 7){
        break
    }
}

// Task 7

for(let b = 1; b <= 10; b++){
    if(b === 5){
        console.log("continue " + b)
        continue
    }
    console.log(b);
}

// Task 8

for (let i = 0; i < 3; i++) {
  let qator = [];

  for (let j = 0; j < 3; j++) {
    qator.push(`${i},${j}`);
  }

  console.log(qator.join(" "));
}