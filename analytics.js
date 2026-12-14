export function calculateClassAverage(students, courseId) {
  const grades = students.flatMap((student) => student.courses
    .filter((course) => course.courseId === courseId)
    .map((course) => course.grade));
  return grades.length ? grades.reduce((sum, grade) => sum + grade, 0) / grades.length : 0;
}

export function findTopStudent(students) {
  return students.reduce((best, student) =>
    !best || student.getAverage() > best.getAverage() ? student : best, null);
}

export function filterStudents(students, criteriaFn) {
  return students.filter(criteriaFn);
}
