const prompt = require("prompt-sync")({ sigint: false });

const options = ["tosh", "qaychi", "qog'oz"];
const beats = {
  tosh: "qaychi",
  qaychi: "qog'oz",
  "qog'oz": "tosh",
};

function normalizeInput(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['‘’ʻʼ`´]/g, "'");
}

function normalizeChoice(input) {
  if (input === null || input === undefined) return null;

  const tanlov = normalizeInput(String(input));
  if (tanlov === "chiqish") return "chiqish";
  if (tanlov === "qogoz") return "qog'oz";
  if (options.includes(tanlov)) return tanlov;

  return null;
}

function askPlayer(promptFn = prompt, log = console.log) {
  while (true) {
    const input = promptFn(
      "Variantlardan birini tanlang (tosh, qaychi, qog'oz) yoki 'chiqish': "
    );
    if (input === null) return null;

    const choice = normalizeChoice(input);
    if (choice === "chiqish") return null;
    if (choice) return choice;

    log("Bunday variant mavjud emas! Qaytadan urinib ko'ring.");
  }
}

function askBot() {
  return options[Math.floor(Math.random() * options.length)];
}

function getWinner(player, bot) {
  if (!options.includes(player) || !options.includes(bot)) {
    throw new Error(`Noto'g'ri tanlov: player=${player}, bot=${bot}`);
  }
  if (player === bot) return "draw";
  return beats[player] === bot ? "player" : "bot";
}

function askPlayAgain(promptFn = prompt, log = console.log) {
  while (true) {
    const input = promptFn("Yana o'ynaysizmi? (ha/yo'q): ");
    if (input === null) return false;

    const answer = normalizeInput(input);
    if (answer === "ha") return true;
    if (answer === "yo'q" || answer === "yoq") return false;

    log("Iltimos, 'ha' yoki 'yo'q' deb javob bering.");
  }
}

function playGame({ promptFn = prompt, botFn = askBot, log = console.log } = {}) {
  const score = { player: 0, bot: 0, draw: 0 };

  log("=== Tosh, Qaychi, Qog'oz o'yini ===");

  while (true) {
    const playerChoice = askPlayer(promptFn, log);
    if (!playerChoice) break;

    const botChoice = botFn();
    log(`Siz: ${playerChoice} | Bot: ${botChoice}`);

    const winner = getWinner(playerChoice, botChoice);
    score[winner] += 1;

    if (winner === "draw") {
      log("Natija: Durang!");
    } else if (winner === "player") {
      log("Natija: Siz yutdingiz!");
    } else {
      log("Natija: Bot yutdi!");
    }

    log(
      `Hisob -> Siz: ${score.player} | Bot: ${score.bot} | Durang: ${score.draw}\n`
    );

    if (!askPlayAgain(promptFn, log)) break;
  }

  const totalRounds = score.player + score.bot + score.draw;
  log("\n=== O'yin yakunlandi ===");
  log(`Jami o'yinlar: ${totalRounds}`);
  log(
    `Yakuniy hisob -> Siz: ${score.player} | Bot: ${score.bot} | Durang: ${score.draw}`
  );

  if (totalRounds > 0) {
    if (score.player > score.bot) {
      log("Umumiy natija: Siz g'olib bo'ldingiz!");
    } else if (score.bot > score.player) {
      log("Umumiy natija: Bot g'olib bo'ldi!");
    } else {
      log("Umumiy natija: Durang!");
    }
  }

  return score;
}

if (require.main === module) {
  playGame();
}

module.exports = {
  options,
  beats,
  normalizeInput,
  normalizeChoice,
  askPlayer,
  askBot,
  getWinner,
  askPlayAgain,
  playGame,
};
