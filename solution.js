/*
Time Complexity:

Finding the average = O(n)
Finding students below average = O(n)
Sorting students = O(n²)

Overall complexity = O(n²)
because sorting takes the most time.
*/

/**
 * Sort students from highest to lowest score.
 *
 * @param {Array} students
 * @returns {Array}
 */
function sortStudentsDescending(students) {
    const sortedStudents = [...students];

    for (let i = 0; i < sortedStudents.length - 1; i++) {
        let highestIndex = i;

        for (let j = i + 1; j < sortedStudents.length; j++) {
            if (sortedStudents[j].score > sortedStudents[highestIndex].score) {
                highestIndex = j;
            }
        }

        const temp = sortedStudents[i];
        sortedStudents[i] = sortedStudents[highestIndex];
        sortedStudents[highestIndex] = temp;
    }

    return sortedStudents;
}

/**
 * Calculate the class average score.
 *
 * @param {Array} students
 * @returns {number}
 */
function calculateAverage(students) {
    let total = 0;

    for (const student of students) {
        total += student.score;
    }

    return total / students.length;
}

/**
 * Analyze student scores.
 * Returns the top 3 scorers, class average,
 * and students below average.
 *
 * @param {Array} students
 * @returns {Object}
 */
function analyzeStudents(students) {
    const average = calculateAverage(students);

    const sortedStudents = sortStudentsDescending(students);

    const top3 = sortedStudents.slice(0, 3);

    const belowAverage = students.filter(
        student => student.score < average
    );

    return {
        top3,
        average,
        belowAverage
    };
}

// Test Data

const students = [
    { name: "Alice", score: 90 },
    { name: "Bob", score: 75 },
    { name: "Charlie", score: 85 },
    { name: "David", score: 60 },
    { name: "Eva", score: 95 }
];

const results = analyzeStudents(students);

console.log(results);

// Test Cases

console.assert(
    results.top3[0].name === "Eva",
    "Test 1 Failed"
);

console.assert(
    results.top3.length === 3,
    "Test 2 Failed"
);

console.assert(
    results.average === 81,
    "Test 3 Failed"
);

console.assert(
    results.belowAverage.length === 2,
    "Test 4 Failed"
);

const secondTest = analyzeStudents([
    { name: "John", score: 50 },
    { name: "Jane", score: 50 }
]);

console.assert(
    secondTest.average === 50,
    "Test 5 Failed"
);

console.log("All tests passed!");
`` 
