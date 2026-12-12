class BankAccount {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const myBankAccount = new BankAccount();

myBankAccount.deposit(200);
console.log(myBankAccount.getBalance());

class Car {
  start() {
    this.#checkEngine();
    console.log("Car started");
  }

  #checkEngine() {
    console.log("Engine checked");
  }
}

const car = new Car();
car.start();

class User {
  constructor(name) {
    this.name = name;
  }

  login() {
    console.log("User logged in");
  }
}

class Admin extends User {
  login() {
    console.log("Admin logged in");
  }
}

class SuperAdmin extends User {
  login() {
    console.log("SuperAdmin logged in");
  }
}

const admin1 = new Admin("Asilbek");

console.log(admin1.login());


class NarxHisob {
  static chegirma(narx, foiz) {
    return narx - (narx * foiz) / 100;
  }
}

const skidka = NarxHisob.chegirma(100, 30);

console.log(skidka);

