const readline = require('readline-sync');

let name = readline.question("Hello! What is your name? ");
console.log("Nice to meet you, " + name);

let ques1 = readline.question("What are strings surrounded by? ")
console.log("Correct, strings are surrounded by " + ques1);

let ques2 = readline.question("What is the difference between an integer and a float? ");
console.log("If you responded with " + ques2 + ", you are correct!");

let ques3 = readline.question("What is the command for making a new directory in your terminal? ")
console.log("You responded with " + ques3 + " and that is correct!");

const input = require('readline-sync');

let ques4 = input.question("Enter your age: ");
console.log("Hello, " + name + " you are " + ques4 + " years old!");
console.log("Thank you for taking this quiz!");