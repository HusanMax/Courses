// Task 1
const colors = ["red", "green", "blue", "yellow"];
const [firstColor, secondColor, thirdColor] = colors;
console.log(firstColor, secondColor, thirdColor);

// Task 2
const student = {
  name: "Alice",
  email: "alice@example.com",
  age: 20,
  grade: "A",
};
const { name, email, age } = student;
console.log(name, email, age);

// Task 3
const user = {
  name: "Bob",
  email: "bob@example.com",
  city: "Tashkent",
};
const { email: userEmail } = user;
console.log(userEmail);

// Task 4
function getUserInfo({ name, age }) {
  console.log(name, age);
}
getUserInfo({ name: "Charlie", age: 22, email: "charlie@example.com" });

// Task 5
const now = new Date();
console.log(now);

// Task 6
const specificDate = new Date("2024-01-01");
const year = specificDate.getFullYear();
const month = specificDate.getMonth() + 1;
const day = specificDate.getDate();
console.log(year, month, day);

// Task 7
const date1 = new Date("2024-01-15");
const date2 = new Date("2024-01-20");
console.log(date1.getTime() < date2.getTime() ? "date2 keyinroq" : "date1 keyinroq");

// Task 8
const product = {
  name: "Laptop",
  price: 1000,
  inStock: true,
  tags: ["electronics", "computer"],
};
const jsonProduct = JSON.stringify(product);
console.log(jsonProduct);

// Task 9
const jsonString = '{"name":"David","age":28,"city":"Bukhara"}';
const parsedUser = JSON.parse(jsonString);
console.log(parsedUser.name);