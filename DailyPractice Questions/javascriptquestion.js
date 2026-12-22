//Question A classic programming interview question that involves using 
// array methods (filter, map, reduce), and JavaScript objects.

//Filter out students who passed in the exam with score more than 36.
//2. Update Passed students names to uppercase.
//3. total score of all passing students
//So after


const students = [
    { name: "Alice", score: 45 },
    { name: "Bob", score: 30 },
    { name: "Charlie", score: 50 }
];

// 1. Filter passing students
const passedStudents = students.filter(student => student.score > 36);

// 2. Convert names to uppercase
const uppercaseStudents = passedStudents.map(student => ({
    ...student,
    name: student.name.toUpperCase()
}));

// 3. Calculate total score
// accumulator is the total score, currentValue is the current student object

const totalScore = uppercaseStudents.reduce(
    (total, student) => total + student.score, 0
);

console.log(uppercaseStudents);
console.log("Total score:", totalScore);