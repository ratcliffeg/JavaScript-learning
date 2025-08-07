const planets = ['The Moon','Venus', 'Earth', 'Mars', 'Jupiter']; //DO NOT TOUCH THIS LINE!

// YOUR CODE GOES BELOW THIS LINE:
planets.shift();
planets.push('Saturn');
planets.unshift('Mercury');

planets.splice(2, 0, 'Pluto');

let otherPlanets = planets.slice(2, 4);

//planets.indexOf('Earth');
//planets.splice(3, 1, 'Uranus');
//planets.sort();
console.log(planets);
console.log(otherPlanets);

const GameBoard = [['X', 'O', 'X'],
                   ['O', 'X', 'O'], 
                   ['O', 'X', 'O']];

console.log(GameBoard[1][1]); // 'X'

const airplaneSeats = [
    ['Ruth', 'Anthony', 'Stevie'],
    ['Amelia', 'Pedro', 'Maya'],
    ['Xavier', 'Ananya', 'Luis'],
    ['Luke', null, 'Deniz'],
    ['Rin', 'Sakura', 'Francisco']
];

airplaneSeats[3][1] = 'Hugo'; // Assign 'John' to the empty seat
console.log(airplaneSeats[3][1]); // Output: 'Hugo'
console.log(airplaneSeats)

