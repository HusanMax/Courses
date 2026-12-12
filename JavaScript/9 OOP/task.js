// Task 1
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }

  showInfo() {
    console.log(`${this.brand} - ${this.year}`);
  }
}

const car = new Car("Audi", 2022);
car.showInfo();

// Task 2
class Student {
  constructor(name, score) {
    this.name = name;
    this.score = score;
  }

  isPassed() {
    return this.score >= 60;
  }
}

const student = new Student("Ali", 85);
console.log(student.isPassed());

// Task 3
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  applyDiscount(percent) {
    return this.price - (this.price * percent) / 100;
  }
}

const product = new Product("Laptop", 1000);
console.log(product.applyDiscount(15));

// Task 4
const firstCar = new Car("BMW", 2024);
const secondCar = new Car("Mercedes", 2023);

firstCar.showInfo();
secondCar.showInfo();

// Task 5
Car.prototype.getAge = function () {
  const currentYear = new Date().getFullYear();
  return currentYear - this.year;
};

console.log(firstCar.getAge());
console.log(secondCar.getAge());
```[cite: 27]