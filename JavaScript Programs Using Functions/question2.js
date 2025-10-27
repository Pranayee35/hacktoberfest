// Function with Parameters
// program to print the text
// declaring a function
function greet(name) {
    if (!name) {
        console.log("You didn't enter your name!");
    } else {
        console.log(`Hello ${name} 😊`);
    }
}

// variable name can be different
let name = prompt("Enter your name:");

// calling function
greet(name);
