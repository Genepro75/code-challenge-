console.log("Running");

// Only use prompt in browser environment, not in tests
let marks;
if (typeof prompt !== 'undefined') {
    marks = prompt("Enter your marks");
    console.log("Marks:", marks);
    getGrade(marks);
}

function getGrade(marks) {
    if (marks >= 70) {
        console.log("A");
    } else if (marks >= 60 && marks < 70) {
        console.log("B");
    } else if (marks >= 50 && marks < 60) {
        console.log("C");
    } else if (marks >= 40 && marks < 50) {
        console.log("D");
    } else {
        console.log("E");
    }
}

// Export the function for testing
module.exports = { getGrade };