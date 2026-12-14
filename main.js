import { Student } from './models.js';
import { fetchStudents } from './database.js';
import { calculateClassAverage, findTopStudent, filterStudents } from './analytics.js';

console.log('Fetching data from database...');
fetchStudents((rawStudents) => {
  const students = rawStudents.map(({ id, name, courses }) => new Student(id, name, courses));
  console.log('Data received!\n');

  const originalId = students[0].id;
  // ES modules run in strict mode: writing to a read-only property throws.
  try { students[0].id = 999; } catch { /* expected */ }
  console.log('Testing Immutability:');
  console.log(`Original ID: ${originalId}`);
  console.log('Attempting to change ID to 999...');
  console.log(`Final ID: ${students[0].id} (${students[0].id === originalId ? 'Success: ID did not change' : 'Failure'})\n`);

  const top = findTopStudent(students);
  const course102 = filterStudents(students, (student) =>
    student.courses.some((course) => course.courseId === 102));
  console.log('--- Analytics Report ---');
  console.log(`Class Average for Course 101: ${calculateClassAverage(students, 101).toFixed(2)}`);
  console.log(`Top Student: ${top.name} (Average: ${top.getAverage()})`);
  console.log(`Students in Course 102: ${course102.map((student) => student.name).join(', ')}`);
});
