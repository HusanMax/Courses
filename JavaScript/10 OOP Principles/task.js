// Task 1
class Product {
  #description;

  constructor(name, price, description = "") {
    this.name = name;
    this.price = price;
    this.#description = description;
  }

  showInfo() {
    console.log(`${this.name} - ${this.price} (${this.#description})`);
  }
}

const product1 = new Product("Keyboard", 120, "Mechanical RGB keyboard");
product1.showInfo();

// Task 2
class User {
  constructor(name) {
    this.name = name;
  }

  login() {
    console.log(`${this.name} logged in`);
  }
}

class Admin extends User {
  deleteUser(userName) {
    console.log(`Admin ${this.name} deleted user: ${userName}`);
  }
}

const admin = new Admin("Sardor");
admin.login();
admin.deleteUser("Ali");

// Task 3
class PriceHelper {
  static calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
  }
}

console.log(PriceHelper.calculateDiscount(200, 20));

// Task 4
console.log(product1 instanceof Product);
console.log(admin instanceof Product);

// Task 5
const LoggerMixin = {
  log(message) {
    console.log(`[LOG] ${message}`);
  },
};

class UserService {
  createUser(name) {
    this.log(`User created: ${name}`);
  }
}

Object.assign(UserService.prototype, LoggerMixin);

const userService = new UserService();
userService.createUser("Vali");