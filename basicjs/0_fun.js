// Function in javascript: In javascript, functions are blocks of code that can be defined and executed to perfrom a specific task 
// or set of tasks. they are a fundamental part of the language and allow you to write resuable and modular code.
// type of function:
// user define function: ()
// in-built/predefined functions:prompt(),array methods (push(),pop(),alert())

//we can create function using 'function' keyword before ES6
// type of user defined function:
//1. function declaration: function functionName(){..... block of code to be excuted/ resuable} functionName()
//2. anonymous function: function without name, function() {..... block of code be executed/resuable}
//3. Function Expression: assign/express that anonyomous function to a variable, and call that function
//with the varible Name... this variable wiil behave like a function
// 4. immedetaly invoked function: One time execution, perfrom a specific task - DOM events - called by parenthesis only ()
// 5. closeure: outer function, inner function
//6. Arrow function: ES6
// function greet() {
//     console.log("Hello world!!!!!")
// }

// greet()
// // another logic.....

// greet()


// sum of two numbers using function

// function sum(num1, num2){ // parameters
//     console.log(num1+num2)
// }
// sum(10,30)
// sum(100)// Nan (not a number)- we can use default parameter
// sum(10,20,30) // 50 - (we use  rest parameter (ES6))

// function greet(name = "alok"){
//     console.log("Hello " + name)
// }

// greet("Trilok");// Hello john - if you are passing argument value, then it'll take that arugment value

// greet(); // hello, alok - but if you are not passing any arugument then only it,ll take default parameter value.
// //it will avoid undefined/Nan error

// Function Expression/ Annonyomous function:
//  var greet = function(){
//     console.log("Hello world!!")
//  }
//  greet()

// **** Hoisting in javascript: - before ES6 concept work with only (var), to pull function and function decalration

// greet()

// function greet(){
//     console.log("Hello Alok!!!")
// }

// greet(); // greet() is not a function
// var greet = function(){
//     console.log("Hello There!!")
// }

// greet(); // Reference Error: Cannot access 'greet' before intialization
// let greet = function(){
//     console.log("Hello There!!")
// }

// important note is  let and constant me hoisting nhi hota hai

// console.log(number)// undefined
// var number;// declaration
// num = 50; // expression / assignment

// console.log(num); // undefined
// var num = 50;

// Q1. Multiplication of a table(5,15,19)

// function multiplication(num){
//     for(let i = 1; i <= 10; i++){
//         console.log(num +"x" + i +" = " + num*i)
//     }
// }
// console.log("table of 5")
// multiplication(5)
// console.log("table of 15")
// multiplication(15)
// console.log("table of 19")
// multiplication(19)

// 2. reverse a string using function
//write a Javascript function to calculate discount an total amount. if discount rate is not passed, apply 10% discount.

//-------------------------------------------------------------------------------------------------------------

//immediately invoked function:

// (function(){
//     console.log("This function is immediately invoke function!!!")
// }) ();

// closure: outer function, inner function .... to access outer function,'s variable

// function outerfunction(){
//     let outerfunction = "I am the Variable of outer function";

//     function innerFunction(){
//         console.log(outervariable);

//     }
//     innerFunction();
// }
// outerfunction();// "I AM  THE VARIABLE OF OUTER FUNCTION"

// function outerfunction(){
//     let outerVariable = "I am the Variable of outer function";

//     return function innerfunction(){
//         console.log(outerVariable)
//     }
// }

// let closure = outerfunction()

// closure()

// function outer(){
//     let count = 0;
//     function inner(){
//         count++;
//         console.log(count)
//     }
//     return inner()/// 1
//     //inner()//2
// }

// outer()
// outer()

// generate new value

// function counter(){
//     let count = 0;

//     return function(){
//         count++
//         console.log(count);//1
//     }
// }
// let increment = counter()
// increment()
// increment()
// increment()
// increment()

// function addFive(){
//     return function(num){
//         return num + 5;
//     }
// }
// const add = addFive()
// console.log(add(10))
// console.log(add(2))

//Create a function createCounter()that uses a closure to keep track of a private count variable
// the function should return only one inner function, which accepts a string parameter
// if the parameter is "inc", it should increase the count
// if the parameter is "dec" it should decrease the count
// it should return the current value of count after opreation

// function createCounter(){
//     let count = 0;

//     return function(action){
//         if(action === "inc"){
//             count++;
//         } else if (action === "dec"){
//             count--;
//         } return count;
//     }

// }
// let Count = createCounter();

// console.log(Count("inc"))
// console.log(Count("inc"))
// console.log(Count("dec"))
// console.log(Count("inc"))
// console.log(Count("dec"))

// create a closure to store bank balance privately and allow deposit and withdrawl.

// function bankAccount(){
//     let balance = 1000;


//     return function(type,amount){
//         if(type === "deposite"){
//             balance+= amount;
//             console.log("Balance: " + balance)
//         }else if ( type === "withdraw"){
//             if(amount <= balance){
//                 balance -= amount;
//                 console.log("Blanace: " + balance)
//             }else{
//                 console.log("insufficient amount")
//             }
//         }
//     }
// }

// let account = bankAccount();
// account("deposite", 500); // 1500
// account("withdraw", 300); // 1500
// account("withdraw", 2000);// insufficient amount

