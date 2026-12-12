const shaxs = {
  ism: "Vali",
  age: "26",
  address: "Toshkent",
  salomBerish: function () {
    console.log("Salom " + this.ism);
  },
};

shaxs.salomBerish();

const mashina = {
  brend: "BMW",
  country: "Germany",
  year: 2024,
  model: "m5",
  fuel: "8l",
  consumeFuel: function () {
    console.log(
      this.brend + " " + this.model + " 100km ga " + this.fuel + " sarflaydi"
    );
  },
  calculateFuel: function () {
    return (parseInt(this.fuel) * 450) / 100;
  },
};


mashina.consumeFuel();
console.log(mashina.calculateFuel());

class Car {
  constructor(brend, country, year, model, fuel) {
    this.brend = brend;
    this.country = country;
    this.year = year;
    this.model = model;
    this.fuel = fuel;
    this.distance = 0;
  }

  viewModel() {
    return this.model;
  }

  viewFuel() {
    return this.fuel;
  }
}

const car1 = new Car("Daewoo", "Uzbekistan", "2005", "Damas Best", "3l");
const car2 = new Car("Kia", "Korea", "2026", "K3", "3l ");

console.log(car1.viewFuel());
console.log(car2.viewModel());
console.log(car2.distance);

const car3 = new Car("GM", "USA", "2024", "Cobalt", "7.5l");

console.log(car3.viewModel(), car3.viewFuel());

