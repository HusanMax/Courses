const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    nomi: { type: String, required: true, trim: true },
    muallif: { type: String, required: true, trim: true },
    sahifasi: { type: Number, required: true, min: 1 },
    janr: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);