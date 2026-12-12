// Task 1
const fruits = ["olma", "banan", "gilos", "shaftoli"];
for (const fruit of fruits) {
  console.log(fruit);
}

// Task 2
const tasks = ["HTML", "CSS"];
tasks.push("JavaScript");
console.log(tasks);

// Task 3
const numbers = [10, 20, 30, 40];
const removed = numbers.pop();
console.log("O'chirilgan element:", removed);
console.log("Qolgan array:", numbers);

// Task 4
const nums = [1, 2, 3, 4, 5];
const doubled = nums.map(num => num * 2);
console.log(doubled);

// Task 5
const values = [-10, 5, 0, 18, -3, 42];
const positiveValues = values.filter(val => val > 0);
console.log(positiveValues);

// Task 6
const users = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Vali" },
  { id: 3, name: "Sardor" }
];
const foundUser = users.find(user => user.id === 2);
console.log(foundUser);

// Task 7
const languages = ["JS", "TS", "Node.js", "React"];
languages.forEach((lang, index) => {
  console.log(`${index + 1}. ${lang}`);
});

// Task 8
const roles = ["admin", "user", "moderator"];
console.log(roles.includes("admin"));
console.log(roles.includes("guest"));

// Task 9
const items = ["item1", "item2", "item3", "item4", "item5"];
const preview = items.slice(0, 3);
console.log("Preview:", preview);
console.log("Original:", items);

// Task 10
const cart = [
  { title: "Klaviatura", price: 120 },
  { title: "Sichqoncha", price: 45 },
  { title: "Monitor", price: 300 }
];
const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
console.log("Umumiy summa:", totalPrice);