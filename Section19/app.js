//Repeating Stuff with Loops
//For Loops
// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);
// console.log(6);
// console.log(7);
// console.log(8);
// console.log(9);
// console.log(10);
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }
// // //More examples - even numbers
// for (let i = 0; i <= 20; i += 2) {
// console.log('This is even loop ' + i);
// }
// // //More examples - odd numbers
// for (let i = 1; i <= 20; i += 2) {
//   console.log('This is odd loop ' + i);   
// }
// // //More examples - counting backwards
// for (let i = 100; i >= 0; i -= 10) {
//   console.log('This is counting backwards ' + i);
// }   

//Infinite Loops - not recommended
// for (let i = 0; i < 10; i--) {
//   console.log('This is an infinite loop ' + i);
// }

//Looping over Arrays
// const names = ['John', 'Jane', 'Jim', 'Jack'];
// for (let i = 0; i < names.length; i++) {
//   console.log('This is name ' + names[i]);
// }
// //Adjusting output
// const people = ["Scooby", "Velma", "Daphne", "Shaggy", "Fred"];
// for (let i = 0; i < people.length; i++) {
//     console.log(people[i].toUpperCase());
// }

//Nested Loops
// const outer = [1, 2, 3];
// const inner = ['a', 'b', 'c'];
// for (let i = 0; i < outer.length; i++) {
//     console.log(`Outer: ${outer[i]}`);
//     for (let j = 0; j < inner.length; j++) {
//         console.log(`   Inner: ${inner[j]}`);
//     }
// }
// //another example
// const seatingChart = [
//     ['Kristen', 'Erik', 'Namita'],
//     ['Geoffrey', 'Juanita', 'Antonio'],
//     ['Ariana', 'Maya', 'Liam']
// ];
// for (let i = 0; i < seatingChart.length; i++) {
//     const row = seatingChart[i];
//     console.log(`Row ${i + 1}:`);
//     for (let j = 0; j < row.length; j++) {
//         console.log(`   Seat ${j + 1}: ${row[j]}`);
//     }
// }
//The While Loop
// let i = 0;
// while (i <= 10) {
//     console.log('This is a while loop ' + i);
//     i++;
// }
// //generally use for loop for this, while loop is used when you don't know how many times you want to loop
// //Example of a while loop that runs until a condition is met
// let count = 0;
// while (count < 5) {
//     console.log('Count is: ' + count);
//     count++;
// }
// //waiting for correct input
// let SECRET = 'banana';
// let guess = prompt('Enter the secret word:');
// while (guess !== SECRET) {
//     guess = prompt('Wrong! Try again:');
// }
// console.log('Correct! The secret word is: ' + SECRET);
//break 
//Using break to exit a loop
// let input = prompt('Enter a number (or type "exit" to quit):');
// while (true) {
//     if (input.toLowerCase() === 'exit') {
//         console.log('Exiting the loop.');
//         break; // Exit the loop if user types "exit"
//     }
//     console.log('You entered: ' + input);
//     input = prompt('Enter another number (or type "exit" to quit):');
// }
//Making a guessing game
let maximum = parseInt(prompt('Enter the max number'));
// Validate input for number
while (!maximum) {
    maximum = parseInt(prompt('Please enter a valid number'));
}

const targetNum = Math.floor(Math.random() * maximum) + 1;

let guess = prompt('Enter your guess or q to quit');
let attempts = 1;

while (parseInt(guess) !== targetNum) {
    if (guess === 'q') break;
    guess = parseInt(guess);
    if (guess > targetNum) {
        guess = prompt('Too highlow! Try again.');
        attempts++;
    } else if (guess < targetNum) {
        guess = prompt('Too low! Try again.');
        attempts++;
    } else {
        guess = prompt('Invalid input! Please enter a number or q to quit.');
    }
}
if (guess === 'q') {
    console.log('You quit the game.');
} else {
    console.log(`You guessed it in ${attempts} attempts!`);
}
//End of guessing game
