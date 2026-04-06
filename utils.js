function getAverage(students) {
  const total = students.reduce((sum, s) => sum + s.score, 0);
  return (total / students.length).toFixed(2);
}

function getHighest(students) {
  return students.reduce((max, s) => s.score > max.score ? s : max);
}

function getLowest(students) {
  return students.reduce((min, s) => s.score < min.score ? s : min);
}

function filterByStatus(students, status) {
  return students.filter(s => s.getStatus() === status);
}

module.exports = { getAverage, getHighest, getLowest, filterByStatus };
