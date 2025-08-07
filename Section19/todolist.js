

let input = prompt("What would you like to do? (n: new, l: show list, d: remove item, q: quit)");
const myTodoList = ["Buy groceries", "Walk the dog", "Read a book"];

while (input !== "q" && input !== "quit") {
    if (input === "n") {
        // Add a new item to the todo list
        let newItem = prompt("Enter new todo?");
        myTodoList.push(newItem);
        console.log(`Adding ${newItem} to the list`);
        console.log("Here is your updated list:");
        for (let i = 0; i < myTodoList.length; i++) {
            console.log(`${i + 1}: ${myTodoList[i]}`);
        }
    } else if (input === "l") {
        console.log("Here is your list:");
        // Display the list items here
        for (let i = 0; i < myTodoList.length; i++) {
            console.log(`${i + 1}: ${myTodoList[i]}`);
        }
    } else if (input === "d") {
        const item = prompt("Enter index to delete");
        //let item = prompt("Enter item to delete");
        //const index = myTodoList.indexOf(item);
        myTodoList.splice(item - 1, 1); // Adjusting for zero-based index
        // Assuming item is an index, we can directly use it to remove the item
        console.log(`Deleting ${item} from the list`);
        // if (index !== -1) {
        //     myTodoList.splice(index, 1);
        //     console.log(`Deleted ${item} from the list`);
        // } else {
        //     console.log(`${item} not found in the list`);
        // }
    } else {
        console.log("Unknown command");
    }
    input = prompt("What would you like to do?");

}
console.log("You quit the app");
// End of the todo list app
    


