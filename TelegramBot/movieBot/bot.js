const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const TelegramBot = require("node-telegram-bot-api");
const movies = require("./movies");

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TOKEN) {
  throw new Error("TELEGRAM_BOT_TOKEN .env faylida ko'rsatilmagan");
}
const bot = new TelegramBot(TOKEN, { polling: true });

const GENRES = Object.keys(movies);

function getGenresKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "Action", callback_data: "genre:Action" },
        { text: "Comedy", callback_data: "genre:Comedy" }
      ],
      [
        { text: "Horror", callback_data: "genre:Horror" },
        { text: "Sci-Fi", callback_data: "genre:Sci-Fi" }
      ]
    ]
  };
}

function getMoviesKeyboard(genre) {
  const genreMovies = movies[genre] || [];
  const rows = genreMovies.map((movie) => [
    {
      text: `${movie.title} (${movie.year})`,
      callback_data: `movie:${genre}:${movie.id}`
    }
  ]);

  rows.push([{ text: "⬅️ Janrlarga qaytish", callback_data: "back:genres" }]);

  return { inline_keyboard: rows };
}

function getMovieDetailKeyboard(genre) {
  return {
    inline_keyboard: [
      [{ text: "⬅️ Filmlarga qaytish", callback_data: `back:genre:${genre}` }],
      [{ text: "🏠 Bosh menyu (Janrlar)", callback_data: "back:genres" }]
    ]
  };
}

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    "🎬 *Movie Finder Bot*ga xush kelibsiz!\nQuyidagi janrlardan birini tanlang:",
    {
      parse_mode: "Markdown",
      reply_markup: getGenresKeyboard()
    }
  );
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const messageId = query.message.message_id;
  const data = query.data;

  try {
    if (data === "back:genres") {
      await bot.editMessageText(
        "🎬 *Movie Finder Bot*\nQuyidagi janrlardan birini tanlang:",
        {
          chat_id: chatId,
          message_id: messageId,
          parse_mode: "Markdown",
          reply_markup: getGenresKeyboard()
        }
      );
    } else if (data.startsWith("genre:") || data.startsWith("back:genre:")) {
      const genre = data.split(":")[1];

      if (!GENRES.includes(genre)) {
        await bot.answerCallbackQuery(query.id, { text: "Janr topilmadi." });
        return;
      }

      await bot.editMessageText(
        `🎭 Janr: *${genre}*\nFilmni tanlang:`,
        {
          chat_id: chatId,
          message_id: messageId,
          parse_mode: "Markdown",
          reply_markup: getMoviesKeyboard(genre)
        }
      );
    } else if (data.startsWith("movie:")) {
      const [, genre, movieId] = data.split(":");
      const movie = (movies[genre] || []).find((m) => m.id === movieId);

      if (!movie) {
        await bot.answerCallbackQuery(query.id, { text: "Film topilmadi." });
        return;
      }

      const text =
        `🎥 *Nomi:* ${movie.title}\n` +
        `📅 *Yili:* ${movie.year}\n` +
        `⭐ *Reytingi:* ${movie.rating}/10\n` +
        `📝 *Tavsif:* ${movie.description}`;

      await bot.editMessageText(text, {
        chat_id: chatId,
        message_id: messageId,
        parse_mode: "Markdown",
        reply_markup: getMovieDetailKeyboard(genre)
      });
    }

    await bot.answerCallbackQuery(query.id);
  } catch (err) {
    console.error("Callback xatosi:", err.message);
    await bot.answerCallbackQuery(query.id, {
      text: "Xatolik yuz berdi, qaytadan urinib ko'ring."
    });
  }
});

console.log("🤖 Movie Finder Bot ishga tushdi link: @movie_finder975_bot  <...");