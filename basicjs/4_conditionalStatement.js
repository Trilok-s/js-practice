//  conditional statements: conditional statements is javascript are use to execute code
//  base on certain condtitions.

//  there are two main of conditional statement in javascript: 
// 1. if else statements and 
// 2. switch case statements:

//  we have two number, which number one is large

// syntax
// step 1:  intitialization
//  step 2: if(condition){ // if True 
// // code to be executed}
//  else if (condition){ // mulitple condtion }
// else{
    // remaining part }

    // let num1 = 10;
    // let num2 = 10;

    // if (num1> num2) {
    //     console.log("num1 is large number")
    // }
    // else if (num2 > num1) {
    //     console.log("num2 is greater than num1")
    // }
    // else {
    //     console.log("Both numbers are equal")
    // }

//  write a js code to check whether a number is positive or negative

// let number = -4;
// if (number > 0) {
//     alert("number is postive")
// }
// else if (number< 0){
//     alert("number is negative!!")
// }

// else {
//     alert("Number is zero please enter another number")
// }
//  1.write a code to check wether a person is eligible for vote or not.
// 2.write a code to check whether a person is senior cizitzen or not.
// let age = parseInt(prompt("Enter your age: "));

// if (age>=60){
//     console.log("Senior citizen")
// }
// else {
//     console.log("invalid age")
// }
// 3. write a code to check wether  it is a square or rectangle.

// let b = parseInt(prompt("Enter a length: "));
// let l = parseInt(prompt("Enter a breath: "));

// if (l === b) {
//     console.log("it is a square")
// }
// else {
//     console.log("it is a rectangle!!")
// }

// let num = parseInt(prompt("Enter a number: "));

// if (num%3 === 0 && num%5 === 0) {
//     console.log("num is divisible by both 3 and 5")
// }
// else if (num%3 === 0){
//     console.log("num is divisble by only 3")
// }
// else if (num % 5 === 0) {
//     console.log("Num is divisble by 5 only!")
// }

// else {
//     console.log("Number  is invalid! ")
// }

// let age = prompt(parseInt("Enter your age to check your eligibilty: ")) ;

// if (age >= 18) {
//     console.log("You are eligible for vote!")
// }

// else {
// //     console.log(" you are not eligible for vote!!")
// }

// let age = prompt(parseInt("Enter your age: ")) ;

// if (age >=55){
//     console.log("you are senior citizen!")
// }
// else{
//     console.log("age is invalid!!")
// }

// write a code to check whether a number is odd or even:

// let num = parseInt(prompt("Enter a Number: "));

// if(num % 2 === 0){
//     console.log("Number is even")
// }
// else {
//     console.log("Number is odd! ")
// }

//  largest number  among 3 numbers:

// let num1 = parseInt(prompt("Enter a First number: "));
// let num2 = parseInt(prompt("Enter a Second number: "));
// let num3 = parseInt(prompt("Enter a Third number: "));

// if (num1 > num2 && num1 > num3){
//     console.log("Num1 is largest number: "+ num1)
// }
// else if (num2 > num1 && num2 > num3){
//     console.log("num2 is largest number: " + num2)
// }
// else {
//     console.log("num3 is largest number: " + num3)
// }

// Nested if

// if (num1 > num2){
//     if (num1 > num3){
//         console.log("num1 is largest number!")
//     }
// }

// else if(num2 > num3){
//     if(num2> num1){
//         console.log("num2 is largest number")
//     }
// }
// else {
//     console.log("num3 is largest number !!")
// }

// if (num1< num2){
//     if (num1 < num3){
//         alert("Num1 is smallest number")
//     }
// }
// else if (num2 < num3){
//     if (num2<num1) {
//         alert("num2 is smalllest number!! ")
//     }
// }
// else {
//     alert("num3 is smallest number! ")
// }

//  second largest number

// if (num1> num2 && num1< num3){
//     console.log("num1 is second largest number !!")
// }

// else if (num2 > num1 && num2 < num3){
//     console.log("num2 is second largest number !!")
// }

// else {
//     console.log("num3 is second largest number")
// }

// largest or smallest
// if (num1 > num2 && num1 > num3){
//     if (num2 > num3){
//         console.log("2nd largest number is num2")
//     }
//     else{
//         console.log("2nd largest number is num3")
//     }
// }
// else if (num2> num1 && num2 > num3){
//     if (num1 > num3){
//         console.log("2nd largest number is num1")
//     }

//     else {
//         console.log("2nd largest number is num3")
//     }
// }
// else if (num3 > num1 && num3>num2){
//     if (num1> num2){
//         console.log("2nd largest is num1")
//     }
//     else{
//         console.log("2nd largest num2")
//     }
// }
// else {
//     console.log("Enter a valid input!!")
// }

// let secondlargest;
// if ((num1 > num2 && num1 < num3) || (num1 < num2 && num1 > num3)) {
//     secondlargest = num2;
// }

// else if ((num2 > num3 && num2 < num3 || num2 < num1 && num2 > num3)){
//     secondlargest = num3;
// }
// else {
//     secondlargest = num3;
// }

// console.log(" Second largest:", secondlargest);

// question 3 
// write a Javascript conditional statement to find the sign of the product of three numbers;
//  sample numbers: 3, -7, 2
// output: the sign is -

// question 4 login system:
// username must be "admin"
// password must be "1234"
// if both correct ->" login successfull"
// if username is wrong ->  "Invalid Username"
// if password is wrong -> "Invalid password"

// question 4: take marks of 5 subject.
// if any subject < 35 -> Fail
// avg >= 90 -> A+
// avg >= 80 -> A
// avg >= 70 -> B+
// avg >= 60 -> C
// else -> D

// question 5 check if a year is leap year;
// divisible by 4 -> possible leap
// divisiable by 100-> check again
// divisible by 400 -> leap year
// else not a leap year

// question4 : write a program that checks if a male is eligible  for marriage(age >= 21) and female is eligible  for marriage(age>=18)

//------------------------------------------------------------------------------------------------------------------------------------------
// switch statements: a switch statement is use  to execute different blocks of code depending on different cases.

// let fruit = "cherry";

// switch (fruit) {
//     case "apple":
//         console.log("you like apple !!")
//         break;
//     case "orange":
//         console.log("you like orange! ")
//         break;
//     case "banana":
//         console.log("you like banana!!! ")
//         break;

//     default:
//         console.log("you dont like any of these fruit...")
//         break;
// }

// print fizzbuzz if number is divisble by 5 and 3, print fizz if number is divisble by 5, print buzz if number is divisble by 3, 
// using switch case

// let num = parseInt(prompt("Enter a number: "));
// switch (true) {
//     case (num % 5 === 0 && num % 3 === 0):
//         console.log("fizzbuzz") 
//         break;
//     case (num % 3 === 0):
//         console.log("buzz")
//         break;
//     case (num % 5 === 0):
//         console.log("fizz")
//         break;

//     default:
//         console.log("invaild number: " + num)
//         break;
// }

//---------------------------------------------------------------------------------------------

// let is_morning = false;
// let myValue = is_morning ? "Good Morning": "Good Afternoon";
// console.log(myValue)

// // positive negative
// let num = 5;
// let isPositive = num > 0 ? "Number is positive": "Number is negative";
// console.log(isPositive)

// 1. even odd number
// 2 .calculator using switch case: simple arthmetic calculation(+,-,*,/)
//  num1, num2, opreator = "+"
// 3. take an amount as input with ternary operator
// if amount is divisible by 100 -> "allow withdrawl"
// else - print "Invaild denomination"