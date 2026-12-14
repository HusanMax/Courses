const test = require("node:test");
const assert = require("node:assert/strict");

const add = require("./app");
const {
  options,
  normalizeInput,
  normalizeChoice,
  askPlayer,
  askBot,
  getWinner,
  askPlayAgain,
  playGame,
} = require("./game");

function makePrompt(answers) {
  let index = 0;
  return () => (index < answers.length ? answers[index++] : null);
}

test("app.js exports working add function", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-4, 10), 6);
});

test("normalizeInput normalizes case, spaces, and apostrophes", () => {
  assert.equal(normalizeInput("  QoGʻoZ "), "qog'oz");
  assert.equal(normalizeInput("Yo’Q"), "yo'q");
});

test("normalizeChoice accepts valid variants and aliases", () => {
  assert.equal(normalizeChoice("Tosh"), "tosh");
  assert.equal(normalizeChoice("  qaychi "), "qaychi");
  assert.equal(normalizeChoice("qog'oz"), "qog'oz");
  assert.equal(normalizeChoice("qogʻoz"), "qog'oz");
  assert.equal(normalizeChoice("qogoz"), "qog'oz");
  assert.equal(normalizeChoice("CHIQISH"), "chiqish");
  assert.equal(normalizeChoice("noma'lum"), null);
  assert.equal(normalizeChoice(null), null);
});

test("askBot always returns one of valid options", () => {
  for (let i = 0; i < 50; i += 1) {
    assert.ok(options.includes(askBot()));
  }
});

test("getWinner evaluates all combinations correctly", () => {
  assert.equal(getWinner("tosh", "tosh"), "draw");
  assert.equal(getWinner("qaychi", "qaychi"), "draw");
  assert.equal(getWinner("qog'oz", "qog'oz"), "draw");

  assert.equal(getWinner("tosh", "qaychi"), "player");
  assert.equal(getWinner("qaychi", "qog'oz"), "player");
  assert.equal(getWinner("qog'oz", "tosh"), "player");

  assert.equal(getWinner("tosh", "qog'oz"), "bot");
  assert.equal(getWinner("qaychi", "tosh"), "bot");
  assert.equal(getWinner("qog'oz", "qaychi"), "bot");

  assert.throws(() => getWinner("invalid", "tosh"), /Noto'g'ri tanlov/);
});

test("askPlayer retries on invalid input and handles exit", () => {
  const logs = [];
  const choice = askPlayer(makePrompt(["xato", "  QogOz "]), (m) => logs.push(m));
  assert.equal(choice, "qog'oz");
  assert.equal(logs.length, 1);

  assert.equal(askPlayer(makePrompt(["chiqish"]), () => {}), null);
  assert.equal(askPlayer(makePrompt([null]), () => {}), null);
});

test("askPlayAgain retries on invalid input and accepts ha/yo'q", () => {
  const logs = [];
  assert.equal(
    askPlayAgain(makePrompt(["bilmayman", "HA"]), (m) => logs.push(m)),
    true
  );
  assert.equal(logs.length, 1);

  assert.equal(askPlayAgain(makePrompt(["yoq"]), () => {}), false);
  assert.equal(askPlayAgain(makePrompt(["yoʻq"]), () => {}), false);
  assert.equal(askPlayAgain(makePrompt([null]), () => {}), false);
});

test("playGame tracks score across rounds and prints final winner", () => {
  const logs = [];
  const botMoves = ["qaychi", "tosh", "tosh"];
  let botIdx = 0;

  const score = playGame({
    promptFn: makePrompt(["tosh", "ha", "qaychi", "ha", "tosh", "yo'q"]),
    botFn: () => botMoves[botIdx++],
    log: (m) => logs.push(m),
  });

  assert.deepEqual(score, { player: 1, bot: 1, draw: 1 });
  assert.ok(logs.some((line) => line.includes("Jami o'yinlar: 3")));
  assert.ok(logs.some((line) => line.includes("Umumiy natija: Durang!")));
});

test("playGame exits cleanly on immediate chiqish", () => {
  const logs = [];
  const score = playGame({
    promptFn: makePrompt(["chiqish"]),
    botFn: () => "tosh",
    log: (m) => logs.push(m),
  });

  assert.deepEqual(score, { player: 0, bot: 0, draw: 0 });
  assert.ok(logs.some((line) => line.includes("Jami o'yinlar: 0")));
});
