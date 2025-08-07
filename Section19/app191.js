//For Of loops
// const subredits = ['books', 'chickens', 'funny', 'pics', 'football'];

// //normal, withot for of
// for (let i = 0; i < subredits.length; i++) {
//     console.log(`Visit Subredit/r/${subredits[i]}`);

// }
// //Using for of loop
// for (let sub of subredits) {
//     console.log(sub);
// }

//Lets try dseating chart 
// const seatingChart = [
//     ['Kristen', 'Erik', 'Namita'],
//     ['Geoffrey', 'Juanita', 'Antonio'],
//     ['Ariana', 'Maya', 'Liam']  
// ];

// for (let row of seatingChart) {
//     for (let student of row) {
//         console.log(student);
//     }
// }

//Other iterable objects
// for (let char of 'hello') {
//     console.log(char);
// }
//Not supported by Internet Explorer!!

///Another example
// const numbers = [1,2,3,4,5,6,7,8,9]; //DON'T CHANGE THIS LINE PLEASE!
// for (let num of numbers) {
//     console.log(num * num);
// }

//Iterating over Objects
const testScores = {
    "John": 85,
    "Jane": 92,
    "Jim": 78,
    "Jack": 88,
    "Mary": 95,
    "Bob": 80,
    "Alice": 90,
    "Charlie": 82
};

for (let student in testScores) {
    console.log(`${student} scored ${testScores[student]}`);
}
//Can use for of loop with Object.values() or Object.keys() to create an iterable array from the object
//Using Object.values() to get an array of scores
let total = 0;
let scores = Object.values(testScores);
for (let score of scores) {
    total += score;
}
console.log(total / scores.length); //Average score

