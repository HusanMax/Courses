const { error } = require("console")
const express = require("express")
const fs = require("fs")
const app = express()
app.use(express.json())

const PORT = 8000

app.get("/", (req, res) => {
    res.send("Bu Home Page")
})

app.get("/books", (req, res) => {
    fs.readFile("books.json", "utf-8", (err, data) => {
        if (err) {
            return res.send("File o'qishda xatolik")
        }
        res.send(data)
    })
})

app.post("/books", (req, res) => {
    const newBook = req.body
    fs.readFile("books.json", "utf-8", (err, data) => {
        if (err) {
            return res.send("File o'qishda xatolik")
        }
        const books = JSON.parse(data)
        books.push(newBook)

        fs.writeFile("books.json", JSON.stringify(books), () => {
            res.send("Kitob qoshildi")
        })
    })
})

app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id)
    const updateBook = req.body

    fs.readFile("books.json", "utf-8", (err, data) => {
        if (err) {
            return res.send("File o'qishda xatolik")
        }

        let books = JSON.parse(data)
        books = books.map(book => book.id === id ? { ...book, ...updateBook, id } : book)

        fs.writeFile("books.json", JSON.stringify(books), () => {
            res.send("Kitob yangilandi")
        })
    })
})

app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id)

    fs.readFile("books.json", "utf-8", (err, data) => {
        if (err) {
            return res.send("File o'qishda xatolik")
        }

        let books = JSON.parse(data)
        books = books.filter(book => book.id !== id)

        fs.writeFile("books.json", JSON.stringify(books), () => {
            res.send("Kitob ochirildi")
        })
    })
})

app.listen(PORT, () => {
    console.log(`Server ${PORT} da ishlayapti`)
})