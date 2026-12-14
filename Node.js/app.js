const fs = require("fs");
const path = require("path");

const add = (a, b) => a + b;

function runDemo() {
  console.log(__dirname);
  console.log(__filename);

  const faylPath = path.join(__dirname, "images", "car.png");
  console.log(faylPath);

  const faylPath2 = path.join(
    "Desktop/Chilonzor N5/NodeJS",
    "images",
    "car.png"
  );

  console.log(faylPath2);

  console.log(path.basename(faylPath2));
  console.log(path.extname(faylPath2));
  console.log(path.dirname(faylPath2));

  // fs.writeFile("123123", "Hello!", (err) => {
  //   if(err) throw err;
  //   console.log("Fayl successfully yaratilindi!")
  // })

  fs.readFile(path.join(__dirname, "data.txt"), "utf8", (err, data) => {
    if (err) {
      console.log("data.txt o'qilmadi:", err.message);
      return;
    }
    console.log(data);
  });

  fs.unlink(path.join(__dirname, "bir.txt"), (err) => {
    if (err) {
      console.log("bir.txt o'chirilmadi:", err.message);
      return;
    }
    console.log("Fayl o'chirildi!");
  });

  fs.writeFile(
    path.join(__dirname, "data.json"),
    JSON.stringify({ message: "O'chirish uchun" }, null, 2),
    (err) => {
      if (err) {
        console.error("Fayl yaratishda xatolik:", err.message);
        return;
      }
      console.log("Fayl yaratildi!");
    }
  );
}

if (require.main === module) {
  runDemo();
}

module.exports = add;
