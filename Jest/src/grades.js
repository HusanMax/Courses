function getAverage(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return 0;
  }

  const sum = scores.reduce((acc, score) => acc + score, 0);
  return sum / scores.length;
}

function getGrade(score) {
  if (typeof score !== "number" || score < 0 || score > 100) {
    throw new Error("Invalid score");
  }

  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

module.exports = {
  getAverage,
  getGrade,
};