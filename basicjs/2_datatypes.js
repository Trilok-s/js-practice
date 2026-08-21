// Data types: (respresents data)
//  type of data types:
//  1. premetive data types:
// i number(integer/decimals)- 10, 10.25
// ii string(represent text, special character, alphanumeric)- hello world, hello@123 all called string in javascript
// iii. Boolean(true/false): when we check conditions
// iv undefined--when we declared variables, but didnt assign value
// v. null- represent empty or intentional absense of value.


// 2 complex data types:
// array, object, function, json,date,math

// --------------------------------------------------------------------------------------------------  

// Variable: varible is container to store value
// variable name must be meaningfull,camelcasing(user,name - userName), will not accept any special 
// character, only ( _ , $) will accept. not space between variable name's character, should not be starts with numeric character.


// how to declare variable:
// var - before ES6
// let - ES6 local varibale/localscope/function/blockscope we use same varible in blockscope/ not allow redeclaration/ we update the value of variable in let
// const-ES6- constant varibale is not allowing to update a value in variable we can to assignmen of value in constant

// var number = 30;  //global variable -- declaration
// // var number = 30; experssion/assignment var is allow re-declaration 
// console.log(number);

// var num = 50;
// num = 60;
// console.log(num);//60 

// {
//   let number1;   //local variable
// }

// let num = 50;
// let num = 60;
// console.log(num);

// let num = 50;
// num = 60;
// console.log(num);

// const num = 50;
// num = 60;
// console.log(num); assignment to constant variable

// {
//   let number1 = 30;
//   console.log(number1)  //global variable
 
// }
 
// {
//   let number1 = 60;   //local variable
//   console.log(number1)
// }

// ______________________________________________________________________________________
//  how to check data type: typeof
// console.log(typeof 10)
// console.log(typeof true)
// console.log(typeof "hello")

// string - int -> parseInt() if want to change string into number
// string - float -> parseFloat()

// concatination: variable + string very usefull in javascript progamming

// let userName = "john Doe";
// let age = 25
// // My name is john doe, my age is 
// console.log("My name is "+ userName + "My age is " + age)