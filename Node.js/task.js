const path = require("path");
const fs = require("fs");
const http = require("http");

// Task 1: Path modulidan foydalanish
const usersPath = path.join(__dirname, "data", "users.json");
console.log("Users fayl yo'li:", usersPath);

// Task 2 & Task 3: Fayl yaratish va faylni o'qish
fs.writeFile("log.txt", "Server started", (err) => {
  if (err) throw err;
  console.log("log.txt fayli yaratildi!");

  fs.readFile("log.txt", "utf8", (readErr, data) => {
    if (readErr) throw readErr;
    console.log("log.txt mazmuni:", data);
  });
});

// Task 4 & Task 5: HTTP server yaratish va Routing qo'shish
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bosh sahifa (Home)");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Biz haqimizda (About)");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 - Sahifa topilmadi");
  }
});

server.listen(3000, () => {
  console.log("Server running");
});