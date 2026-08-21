// loops in javascript: loops in javascript are use to execute a block of code repeatdly until a certain condition is met.
// why we need to use loop:
// print: hello world - 10th times
// chek even number 1 - 100
// type of loops in javascripts: while loop, for loop, do while loop
// while loop: conditional based
// 1. initialization ; (loop starts with)
// while(condition){
// block of code to be executed }
// increment/ decrement;
// loop end

//  print 1 to 10

// let num = 1;
// while(num <  11) {// num <=10, 1<11, 11<11
//     console.log(num); // 1
//     num = num + 1;
//     //num ++;
// }
// console.log("loops end")
// even = 5 to 50

// let num = 5;
// while (num<=50){
//     if (num % 2 === 0){
//         console.log("Even number is: "+ num)
//     }else {
//         console.log("odd number is: " + num)
//     }
//     num = num + 1;
// }
// console.log("Loops end")

// 1.  print the series: 10, 20, 30, 40,50, 60 .......... 200
// let num = 10;
// while (num <= 200){
//     console.log("Num is the: " + num)
//     num = num + 10;
// }

// 2.  print the series 10 9 8 7 6 5 4 3 2 1

// let num = 10;
// while (num >= 1){
//     console.log("Num is the: " + num)
//     num = num - 1;
// } 

// 3. print the series : 105 98 91 ...... 7

// let num = 105;

// while (num >= 7){
//     console.log("Num is the: " + num)
//     num = num - 7;
// } 

//4. sum of first 10 natural numbers

// let number = 1;
// let sum = 0;
// while(number <= 10){
//     sum += number;
//     number = number+ 1
// }
// console.log("sum of first 10 natural number is:" , sum)

//5.  sum of even numbers 1 - 20

// let num1 = 1;
// let sum = 0
// while (num1 <= 20){
//     if (num1 % 2 === 0)
//     sum = sum + num1
//     num1 = num1 + 1;
// }
// console.log("sum of all even number between 1  to 20is:" , sum)

// 5 print the series: 1 4 9 16 25

// let i = 1;
// while (i<=5){
//     console.log(i*i)
//     i = i + 1
// }

// 6, print the series 1 2 4 7 11

// let num = 1;
// let value = 1;
// while (num <=5){//1,2,3,4
//     console.log(value);//1,2,3,4
//     value = value + num; // 2,4,7,11
//     num = num + 1; // 2,3,4
// }

//  print  the series; 1,8, 27,64,125
// let i = 1;
// while (i<=5){
//     console.log(i**i)
//     i = i + 1
// }

// factorial of 5
// let num = 1
// while (num >= 5){
//     console.log("the factorial of 5", num)
//     num++;
// }

//-------------------------------------------------------------------------------------------------------

// for loop: for loops A for loops is use to execute a block of code a specified number of times.
// for (initialization; condition ; increment /decrimentc){
// block of code to be executed}
// 1 - 10

// for(let i = 1; i<= 10; i++){
//     console.log(i)
// }
// for(let i = 1; i<= 10; i++){
//     if(i % 2 === 0){
//         console.log("Even number is: " + i)
//     }
// }

//break: exit loop find some elements, if we found  that element than we add break, then loop  will exit
// continue: skip current itreration , avoid unnessscary values in array or loop
// 1- 5
// for(let i = 1; i<=10; i++) {
//     if(i == 6) {
//         break
//     }
//     console.log(i)
// }
// console.log("loop exit!!")
// // 101 to 137
//-------------------------------------------- 

//  for (let i = 1; i<=10; i++){
//     if (i == 6 || i == 8){
//         continue
//     }
//     console.log(i)
//  }
// you have secret number, using prompt guess the secret number.

// let secretNumber = 50;
// let guess = prompt("Guess a number: ")

// while(guess != secretNumber){
//     alert("Please try Again!!!")
//     guess = prompt("Guess a number: ")
// }
// alert("Correct! You have guessed the right number")

//----------------------------------------------------------------------------
// do-while loop: A do-while loop  is similar  to a while loop, except that it will always execute the block of code at least once,
// even if the condition is initialy false.
// do {
// code of execute
//} while{condition};

// let num = 1;
// do {
//     console.log(num);
//     num++
// }
// while (num<=10); // 11<= 10

// console.log("loop end")
//---------------------------------------------------
// question multiplication table of 5  for loop

// let num = prompt("Enter a Number for table: ");
// for (let i = 1; i <= 10; i++){
//     console.log(num + "x"+ i + "=" + num*i)
// }



