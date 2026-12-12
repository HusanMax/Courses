let usernames = ["ali", "vali","husan","samandar","shahboz"]

console.log(usernames);
console.log(usernames.length);

let username2 = new Set(["ali", "vali","husan","samandar","shahboz", "ali"])

console.log(username2);
console.log(username2.size);
console.log(username2.add("Abdullo"));


console.log(username2.has("husan"));


username2.delete("vali") // valini ozini ochradi

console.log(username2);

username2.clear("vali")

console.log(username2);

let user = {
    name: "Javohir",
    age: 45
}

const ageKey = { age: 2 };

const usernameMap = new Map([
  ["ism", "Husan"],
  [ageKey, 6],
  [[2, 3, 4], 2],
  [true, 5],
]);

console.log(usernameMap);

for (let [key, value] of usernameMap) {
  console.log(key, value);
}

usernameMap.set(123, "hello");

console.log(usernameMap);


console.log(usernameMap.get(ageKey));