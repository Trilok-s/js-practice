// javascript:
// 1 what is javascript?
// javascript is scripting langauage, similar to programming langauage, python, java, c++
// Scripting langauage: line by line code excution perfrom and to create interactive webpage

// 2.why we need to use js in frontend.
//  to make interactive web page

// 3.key component of js.
// 1 Scripting langauage
// 2 interpreted langauage no need to install any compiler
// 3 Object based language we create object direct without using any class
// 4 single thread- at a time only on task can be performed.
// asynchronous function(promises..) we make its help of the promises
// client/server
// event handling 
// case sensitive langauage - a,A both are different variable

// 1. Basic js: print statment, opreators,variable,datatype, conditional statement, loop, array, function, object we dont need any use of html and css
// brwoser: .html client side we use javascript in both side in backend or frontend
// server: node.js server side
// mern and mean

// 2 intermediate js: DOM, document object model, event handing, BOM(browser Object Handling)
// we need html and css use in intermeditate js
// advanced js(Ecmascript, ES6, 6 addition of javascript): Reactjs and Angularjs
// es1 -- 1997 1st edition
// es6-- 2015 - major updation - Frameworks
// last update- 2024

// script.js
// how to link js file
// 1 internal: script tag , before closing body tag
// external: we have to create .js file ,src="filename.js...." before closing body tag
// inline - DOM event Handing
//  how to add javascript in webpage.
// .html


// Day 2nd of basics
// print statement:
// 1. console.log() -- prefer to check something(error,waring,correct, answer)
// right click on your browser -> inspect--> console open
// 2. alert() -  pop-up
// 3. document.writeln()-- webpage we do not use these comand



// console.log(12345)
// console.log("hello")
// console.log(hello) error will come hello is not define because we dont close this in single quotes 


// document.writeln("hello")
// document.writeln("Trilok")
// document.writeln(1234)


// alert(12345)
// alert("hello world")



// console.log("Hello world")
// console.log("Hello Javascript")

class Solution {
public:
    bool isPalindrome(int x) {
        if (int(x) == int(x[::-1])){
            return int (x) +"is a palidrome"
        }
        else{
            return int(x) + "it is not a palindrome"
        }
    }
}

console.log(isPalindrome(121))