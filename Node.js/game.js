const prompt = require("prompt-sync")({ sigint: true });

const options = ["tosh", "qaychi", "qog'oz"];
const beats = {
  tosh: "qaychi",
  qaychi: "qog'oz",
  "qog'oz": "tosh",
};

function askPlayer() {
  while (true) {
    const input = prompt("Variantlardan birini tanlang (tosh, qaychi, qog'oz) yoki 'chiqish': ");
    if (input === null) return null;

    const tanlov = input.toLowerCase().trim();
    if (tanlov === "chiqish") return null;
    if (options.includes(tanlov)) return tanlov;

    console.log("Bunday variant mavjud emas! Qaytadan urinib ko'ring.");
  }
}

function askBot() {
  return options[Math.floor(Math.random() * options.length)];
}

function getWinner(player, bot) {
  if (player === bot) return "draw";
  return beats[player] === bot ? "player" : "bot";
}

function askPlayAgain() {
  while (true) {
    const input = prompt("Yana o'ynaysizmi? (ha/yo'q): ");
    if (input === null) return false;

    const answer = input.toLowerCase().trim();
    if (answer === "ha") return true;
    if (answer === "yo'q" || answer === "yoq") return false;

    console.log("Iltimos, 'ha' yoki 'yo'q' deb javob bering.");
  }
}

function playGame() {
  const score = { player: 0, bot: 0, draw: 0 };

  console.log("=== Tosh, Qaychi, Qog'oz o'yini ===");

  while (true) {
    const playerChoice = askPlayer();
    if (!playerChoice) break;

    const botChoice = askBot();
    console.log(`Siz: ${playerChoice} | Bot: ${botChoice}`);

    const winner = getWinner(playerChoice, botChoice);
    score[winner] += 1;

    if (winner === "draw") {
      console.log("Natija: Durang!");
    } else if (winner === "player") {
      console.log("Natija: Siz yutdingiz!");
    } else {
      console.log("Natija: Bot yutdi!");
    }

    console.log(`Hisob -> Siz: ${score.player} | Bot: ${score.bot} | Durang: ${score.draw}\n`);

    if (!askPlayAgain()) break;
  }

  console.log("\n=== O'yin yakunlandi ===");
  console.log(`Yakuniy hisob -> Siz: ${score.player} | Bot: ${score.bot} | Durang: ${score.draw}`);
}

playGame();
