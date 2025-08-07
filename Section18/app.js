//Section 18
//Object Literals
//Object is a collection of properties
//property is a key value pair
const fitBitData = {
    totalSteps: 30894,
//This is a key value pair, totalSteps is the key and 30894 is the value
    totalMiles: 12.4,
    totalCalories: 1800,
    avgHeartRate: 75,
    activeMinutes: 120,
    sleepHours: 7.5
};
//Example of a person object
const person = {
    firstName: 'John',
    lastName: 'Doe',
}
console.log(person.firstName);

//example of a comment object, with examples of different types of values in an object
//string, number, boolean, array
const comment = {
    username: 'john_doe',
    downVotes: 2,
    upVotes: 5,
    netscore: 195,
    commentText: 'This is a great post!',
    tags: ['funny', 'informative', 'interesting'],
    //array
    isGilded: true,
};

//Example of a product object, with different types of values in an object
const product = {
    name: 'Gummy Bears',
    inStock: true,
    price: 1.99,
    flavors: ['grape', 'apple', 'cherry'],
}
//Example of a restaurant object, with different types of values in an object
const restaurant = {
    name: 'Ichiran Ramen',
    address: `${Math.floor(Math.random() * 100) + 1} Johnson Ave`,
    city: 'Brooklyn',
    state: 'NY',
    zipcode: '11206',
}

//const fullAddress = `${restaurant.address}, ${restaurant.city}, ${restaurant.state} ${restaurant.zipcode}`;    
const fullAddress = restaurant.address + ", " + restaurant.city + ", " + restaurant.state + " " + restaurant.zipcode;
console.log(fullAddress);

//Modifying the restaurant object
restaurant.name = 'Ippudo Ramen';
//Adding a new property to the restaurant object
restaurant.phone = '718-555-1234';

//Nesting Arrays and Objects
const shoppingCart = {
    items: [
        {
            name: 'Apple',
            price: 0.5,
            quantity: 4
        },
        {
            name: 'Banana',
            price: 0.3,
            quantity: 6
        },
        {
            name: 'Orange',
            price: 0.8,
            quantity: 3
        }
    ],
    totalPrice: function() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
};
console.log(shoppingCart.items[0].name); // Output: 'Apple'