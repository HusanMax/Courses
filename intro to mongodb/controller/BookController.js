const Book = require("../models/Book");

// GET /api/books — Barcha kitoblar
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

// GET /api/books/:id — Bitta kitobni ID bo'yicha olish
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid book ID" });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/books — Validation bilan yangi kitob qo'shish
exports.createBook = async (req, res) => {
  try {
    const { nomi, muallif, sahifasi, janr } = req.body;

    if (!nomi || !muallif || sahifasi === undefined || !janr) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (typeof sahifasi !== "number" || Number.isNaN(sahifasi)) {
      return res.status(400).json({ message: "Pages must be a number" });
    }

    if (sahifasi <= 0) {
      return res
        .status(400)
        .json({ message: "Pages must be a positive number" });
    }

    const book = await Book.create({ nomi, muallif, sahifasi, janr });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

// PUT /api/books/:id — Kitobni yangilash
exports.updateBook = async (req, res) => {
  try {
    const { sahifasi } = req.body;

    if (sahifasi !== undefined) {
      if (typeof sahifasi !== "number" || Number.isNaN(sahifasi)) {
        return res.status(400).json({ message: "Pages must be a number" });
      }
      if (sahifasi <= 0) {
        return res
          .status(400)
          .json({ message: "Pages must be a positive number" });
      }
    }

    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid book ID" });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE /api/books/:id — Kitobni o'chirish
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book deleted" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ message: "Invalid book ID" });
    }
    res.status(500).json({ message: "Server error" });
  }
};