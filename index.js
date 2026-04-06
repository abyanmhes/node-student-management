const students = require('./database');
const { printReport } = require('./report');

console.log('Sistem Manajemen Siswa - Node.js\n');
printReport(students);
