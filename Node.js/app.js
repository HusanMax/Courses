const fs = require("fs");
const http = require("http");

function add(a, b) {
  return a + b;
}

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

      javob.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
      });
      javob.end(data);
    });
  } else if (sorov.method === "POST" && sorov.url === "/users") {
    let body = "";

    sorov.on("data", (bolak) => {
      body += bolak;
    });

    sorov.on("end", () => {
      try {
        const newUser = JSON.parse(body);

        fs.readFile("users.json", "utf8", (err, data) => {
          if (err) {
            javob.writeHead(500, {
              "Content-Type": "text/plain; charset=utf-8",
            });
            return javob.end("Faylni o'qishda xatolik: " + err.message);
          }

          const users = data ? JSON.parse(data) : [];
          users.push(newUser);

          fs.writeFile(
            "users.json",
            JSON.stringify(users, null, 2),
            (writeErr) => {
              if (writeErr) {
                javob.writeHead(500, {
                  "Content-Type": "text/plain; charset=utf-8",
                });
                return javob.end(
                  "Faylga yozishda xatolik: " + writeErr.message,
                );
              }

              javob.writeHead(201, {
                "Content-Type": "application/json; charset=utf-8",
              });
              javob.end(
                JSON.stringify({
                  message: "User muvaffaqiyatli yaratildi",
                  user: newUser,
                }),
              );
            },
          );
        });
      } catch (parseErr) {
        javob.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        javob.end("Noto'g'ri JSON yuborildi");
      }
    });
  } else if (sorov.method === "PUT" && sorov.url === "/users") {
    let body = "";

    sorov.on("data", (bolak) => {
      body += bolak;
    });

    sorov.on("end", () => {
      try {
        const updatedUser = JSON.parse(body);

        fs.readFile("users.json", "utf8", (err, data) => {
          if (err) {
            javob.writeHead(500, {
              "Content-Type": "text/plain; charset=utf-8",
            });
            return javob.end("Xatolik: " + err.message);
          }

          let users = data ? JSON.parse(data) : [];
          const exists = users.some((user) => user.id === updatedUser.id);

          if (!exists) {
            javob.writeHead(404, {
              "Content-Type": "text/plain; charset=utf-8",
            });
            return javob.end("User topilmadi!");
          }

          users = users.map((user) =>
            user.id === updatedUser.id ? { ...user, ...updatedUser } : user,
          );

          fs.writeFile(
            "users.json",
            JSON.stringify(users, null, 2),
            (writeErr) => {
              if (writeErr) {
                javob.writeHead(500, {
                  "Content-Type": "text/plain; charset=utf-8",
                });
                return javob.end("Yozishda xatolik: " + writeErr.message);
              }

              javob.writeHead(200, {
                "Content-Type": "text/plain; charset=utf-8",
              });
              javob.end("User muvaffaqiyatli yangilandi!");
            },
          );
        });
      } catch (parseErr) {
        javob.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        javob.end("Noto'g'ri JSON yuborildi");
      }
    });
  } else {
    javob.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    javob.end("404 - Topilmadi!");
  }
});

if (require.main === module) {
  server.listen(3000, () => console.log("Server 3000 Portda ishlayapti!"));
}

module.exports = add;