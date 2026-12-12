// Task 1
const numbersSet = new Set();
numbersSet.add(10);
numbersSet.add(20);
numbersSet.add(10);
numbersSet.add(30);
numbersSet.add(20);
console.log(numbersSet);

// Task 2
console.log(numbersSet.has(20));
console.log(numbersSet.has(50));

// Task 3
numbersSet.delete(10);
console.log(numbersSet);

// Task 4
for (const item of numbersSet) {
  console.log(item);
}

// Task 5
const userObjKey = { id: 1 };
const customMap = new Map();
customMap.set("name", "Husan");
customMap.set(100, "ball");
customMap.set(userObjKey, "Admin");
console.log(customMap);

// Task 6
console.log(customMap.get("name"));
console.log(customMap.get(userObjKey));
console.log(customMap.get({ id: 1 }));

// Task 7
for (const [key, value] of customMap) {
  console.log(key, value);
}

// Task 8
const infoMap = new Map([
  ["title", "JS"],
  [1, "one"],
]);

const infoObj = {
  title: "JS",
  1: "one",
};

console.log(infoMap.size);
console.log(Object.keys(infoObj).length);

console.log([...infoMap.keys()]);
console.log(Object.keys(infoObj));

for (const [k, v] of infoMap) {
  console.log(k, v);
}

for (const [k, v] of Object.entries(infoObj)) {
  console.log(k, v);
}

// Task 9
const uniqueList = new Set(["olma", "banan", "olma"]);
const fastLookup = new Map([
  ["user_1", "Husan"],
  ["user_2", "Ali"],
]);
console.log(uniqueList);
console.log(fastLookup.get("user_1"));