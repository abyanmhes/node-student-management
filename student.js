class Student {
  constructor(id, name, grade, score) {
    this.id = id;
    this.name = name;
    this.grade = grade;
    this.score = score;
  }

  getStatus() {
    if (this.score >= 90) return 'Excellent';
    if (this.score >= 75) return 'Good';
    if (this.score >= 60) return 'Pass';
    return 'Fail';
  }

  toString() {
    return `[${this.id}] ${this.name} | Grade: ${this.grade} | Score: ${this.score} | Status: ${this.getStatus()}`;
  }
}

module.exports = Student;
