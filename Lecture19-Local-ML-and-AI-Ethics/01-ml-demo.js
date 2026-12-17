// 01-ml-demo.js
// Machine learning that runs on OUR computer (no AI service, no internet, no API key), using ML.js packages.
// Setup (once): npm install
// Run: node 01-ml-demo.js

const { SimpleLinearRegression } = require("ml-regression-simple-linear");
const KNN = require("ml-knn");

// =========================================================
// PART 1 - Regression: predict a NUMBER (marks) from study hours
// =========================================================
const hours = [1, 2, 3, 4, 5, 6, 7];
const marks = [10, 20, 30, 40, 50, 60, 70];

const model = new SimpleLinearRegression(hours, marks); // "training" = finding the best straight line

console.log("PART 1 - Predict marks from study hours");
console.log(`Learned line: marks = ${model.slope.toFixed(2)} x hours + ${model.intercept.toFixed(2)}`);
console.log("Predicted marks for 6.5 hours :", model.predict(6.5).toFixed(1));
console.log("Predicted marks for 10 hours  :", model.predict(10).toFixed(1), "<- careful: we only trained on 1 to 7 hours");

// =========================================================
// PART 2 - Classification (kNN): RECOMMEND a course from a student's interests
// =========================================================
// Each student: interest score 0-10 in [web, data, design]. The label is the course they enjoyed most.
const courseNames = ["Web Development", "Data Science", "UI/UX Design"];

const interests = [
  [9, 3, 2], [8, 4, 3], [9, 2, 4], // enjoyed Web Development
  [3, 9, 2], [2, 8, 4], [4, 9, 3], // enjoyed Data Science
  [2, 3, 9], [3, 2, 8], [4, 4, 9], // enjoyed UI/UX Design
];
const labels = [0, 0, 0, 1, 1, 1, 2, 2, 2]; // index into courseNames

const knn = new KNN(interests, labels, { k: 3 }); // k = look at the 3 most similar students

const newStudents = [
  { name: "Ali", scores: [8, 3, 3] },
  { name: "Sara", scores: [2, 9, 3] },
  { name: "Hina", scores: [3, 4, 8] },
];

console.log("\nPART 2 - Recommend a course (k-Nearest Neighbours)");
for (const student of newStudents) {
  const label = knn.predict([student.scores]);
  console.log(`${student.name} (web ${student.scores[0]}, data ${student.scores[1]}, design ${student.scores[2]}) -> ${courseNames[label[0]]}`);
}

console.log("\nIdea: 'students similar to you enjoyed this course'. No rules were written by hand - the pattern came from data.");
