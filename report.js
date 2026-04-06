const { getAverage, getHighest, getLowest, filterByStatus } = require('./utils');

function printReport(students) {
  console.log('========================================');
  console.log('       LAPORAN DATA SISWA               ');
  console.log('========================================');
  students.forEach(s => console.log(s.toString()));
  console.log('----------------------------------------');
  console.log(`Rata-rata Nilai  : ${getAverage(students)}`);
  console.log(`Nilai Tertinggi  : ${getHighest(students).name} (${getHighest(students).score})`);
  console.log(`Nilai Terendah   : ${getLowest(students).name} (${getLowest(students).score})`);
  console.log('----------------------------------------');
  console.log(`Excellent        : ${filterByStatus(students, 'Excellent').length} siswa`);
  console.log(`Good             : ${filterByStatus(students, 'Good').length} siswa`);
  console.log(`Pass             : ${filterByStatus(students, 'Pass').length} siswa`);
  console.log(`Fail             : ${filterByStatus(students, 'Fail').length} siswa`);
  console.log('========================================');
}

module.exports = { printReport };
