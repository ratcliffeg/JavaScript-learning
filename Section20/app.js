//Intro into Functions
//Reduce duplicated code
//Functions are reusable blocks of code that can be called with different inputs

// function grumpus() {
//     console.log("DO");
//     console.log("REY");
//     console.log("ME");
// }
// grumpus();  

///Functions that accept INPUTS or arguments
// function grumpus2(person) {
//     console.log(`GO AWAY ${person.toUpperCase()}!`);
//     console.log("I'M GRUMPY");
//     console.log("LEAVE ME ALONE");
// }

//Calling the function with different arguments
// grumpus2("Luna");
// grumpus2("Lily");

//Mutliple arguments
// function greet(firstName, lastName) {
//     console.log(`GO AWAY ${firstName} ${lastName}!`);
// }

// greet('Luna', 'Lovegood');
// greet('Lily', 'Potter');


// function repeat(str, numTimes) {
//     let result = '';
//     for (let i = 0; i < numTimes; i++) {
//         result += str;
//     }
//     console.log(result);
// }

// function isSnakeEyes(die1, die2) {
//     if (die1 === 1 && die2 === 1) {
//         console.log("Snake Eyes!")
//     }
//     else {
//         console.log("Not Snake Eyes!")
//     }
    
// }

//**Coding Excercise 38**
// ///The Retrun Keyword
// ///Built in methods return values when we call them. We can store those values in variables 
// ///Return values can be used to pass data back from a function to the place where it was called
// function add(x, y) {
//     if(typeof x !== 'number' || typeof y !== 'number') {
//         return false; // Return false if inputs are not numbers
//     }
//     let sum = x + y;
//     return sum; // Return the sum of x and y
// }

///It's time to practice returning values from a function! Write a simple function multiply which accepts two numerical arguments and returns their product (multiply them together).  Make sure to return the value instead of printing it!
///multiply(2,3) // 6
///multiply(9,9) // 81
///multiply(5,4) // 20

// function multiply(prod1, prod2) {
//     if(typeof prod1 !== 'number' || typeof prod2 !== 'number') {
//         return false;
//     }
//     let sum = prod1 * prod2;
//     return sum;   
// }

//**Coding Excercise 39**
///isShortsWeather Function
// I often struggle to know whether I should wear shorts or pants on a given day. (this is a complete lie.  It's really not that hard to decide.) Please help me decide by writing me a function called isShortsWeather. 
// It should accept a single number argument, which we will call temperature(but you can name it whatever you want, of course). 
// If temperature is greater than or equal to 75, return true. 
// Otherwise, return false.   
// This exercise assumes temperature is in Fahrenheit.  I apologize to all my Celsius-using students!
// isShortsWeather(80) //true
// isShortsWeather(48) //false
// isShortsWeather(75) //true

// function isShortsWeather(temperature) {
//     if(temperature >= 75) {
//         return true;
//     }    
//     return false;
// }

//**Coding Excercise 40**
// Last Element Exercise
// Please write a function called lastElement which accepts a single array argument.  The function should return the last element of the array (without removing the element).  If the array is empty, the function should return null.
// lastElement([3,5,7]) //7
// lastElement([1]) //1
// lastElement([]) //null
// function lastElement(arr) {
//     if(arr.length === 0) {
//         return null;
//     }
//     return arr[arr.length - 1];
// }

//**Coding Excercise 41**
// // Capitalize Exercise
// // Define a function called capitalize that accepts a string argument and returns a new string with the first letter capitalized (but the rest of the string unchanged).  For example:

// // capitalize('eggplant') // "Eggplant"
// // capitalize('pamplemousse') // "Pamplemousse"
// // capitalize('squid') //"Squid"
// // Hints:

// // Remember that strings are immutable, meaning that you cannot simply change the first letter in the original string.  You will need to make a new string that you return.
// // Single out the first letter and capitalize it. (use a string method to help!)
// // Add that first letter to the rest of the original string, sliced to omit the original first letter (use a string method to help!)
// // For example: 'eggplant' becomes 'E' + 'ggplant'

// function capitalize(aWord) {
//     let firstLetter = aWord[0].toUpperCase();
//     let last = aWord.slice(1);
//     return (firstLetter+last)
// }

//**Coding Excercise 42**
// Sum Array Exercise
// Write a function called sumArray which accepts a single argument: an array of numbers.  It should return the sum of all the numbers in the array.
// sumArray([1,2,3]) // 6
// sumArray([2,2,2,2]) // 8
// sumArray([50,50,1]) // 101
// Hints:
// // You'll need a variable to keep track of the total.  It should start out as zero.
// // Loop over the array and for each element, add it to the total variable.
// // After you have added every number to total, return total.
// function sumArray(numbers) {
//     let total = 0;
//     let scores = Object.values(numbers);
//     for (let score of scores) {
//         total += score;
//     }
// return total;
// }

//**Coding Excercise 43**

// Days Of The Week Exercise
// Write a function called returnDay. This function takes in one parameter (an integer from 1-7) and returns the day of the week (1 is Monday, 2 is Tuesday, etc.).
// If the input is not an integer, not a number, less than 1, or greater than 7, the function should return null.
// In some countries Sunday is treated as the first day of the week, but for this exercise we will use Monday as the first day.

// Hint: store the days of the week in an array, or use an object with numerical keys. When the function is called, plug the number into the array/object you've created to retrieve the corresponding day name and then return that value.

// returnDay(1) // "Monday"
// returnDay(7) // "Sunday"
// returnDay(4) // "Thursday"
// returnDay(0) // null

// function returnDay(num) {
// 	const days = [
// 		"Monday",
// 		"Tuesday",
// 		"Wednesday",
// 		"Thursday",
// 		"Friday",
// 		"Saturday",
// 		"Sunday"
// 	];
// 	if (
// 		typeof num !== 'number' ||
// 		!Number.isInteger(num) ||
// 		num < 1 ||
// 		num > 7
// 	) {
// 		return null;
// 	}
// 	return days[num - 1];
// }

// DEFINE YOUR FUNCTION BELOW:
function returnDay(day){
    const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    if (day <= 0 || day > 7)
        return null;
    return daysOfWeek[day -1];    
}
