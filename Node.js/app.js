const fs = require("fs");
const http = require("http");

const server = http.createServer((sorov, javob) => {
  console.log(sorov.method, sorov.url);

  if (sorov.method === "GET" && sorov.url === "/") {
    javob.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    javob.end("Hello home page!");
  } else if (sorov.method === "GET" && sorov.url === "/users") {
    fs.readFile("users.json", "utf8", (error, data) => {
      if (error) {
        javob.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        return javob.end("Xatolik yuz berdi: " + error.message);
      }

      javob.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      javob.end(data);
    });
  } else {
    javob.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    javob.end("404 - Topilmadi!");
  }
});

server.listen(3000, () => console.log("Server 3000 Portda ishlayapti!"));