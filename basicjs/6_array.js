// Array in javascript: in javascript, an array is data structure that allows you to store multiple values in a single variable.
// it is a container that holds an ordered collection of element, which can be of any data types, such as numbers,strings,
//objects, or even other arrays.
//[]
// we can access array element using indexing,
// indexing starts with from 0
// totale number of element : counting will be start from 1

// let arr = [100, "wallet",["hi","bye"]]

// console.log(typeof arr)
// console.log(arr)

// let programming_languages = ["c++", "java", "javascript","typescript","php","python"]
// console.log(programming_languages)
// // accessing in array
// console.log(programming_languages[5])
// //  total number of element
// console.log(programming_languages.length)

//  accessing nested array element
// let programming_languages = ["c++", "java", "javascript","typescript",["React","node.js","angular.js"],"php","python"]
//  nested array indexing// element index
// console.log(programming_languages[4][1])

//Array predenied methods/functions
//push(),pop(),splice(),slice()........


// programming_languages.push("django") // insert in last element
// programming_languages.unshift("django")// insert in 0th index in start
// programming_languages.pop() //delet from last indexing element
// programming_languages.pop()
// programming_languages.shift()// delet first element of array
// programming_languages.splice(3,1); // indexing and number of element(s) | remove element(s)from random indexing
// programming_languages.splice(2,0,"laravel"); // indexing, 0 , "element name" add element 
// programming_languages.splice(1,1,"ccc")// indexing, 1 ," element name" replace elements with another element
// console.log(programming_languages) 

// merge/add/concat two or more array: concat()- it will not update in original array
// let programming_languages = ["c++", "java", "javascript","typescript",["React","node.js","angular.js"],"php","python"]
// let frameworks = ["django", "spring","React","Angular"]
// let margered_arrys = programming_languages.concat(frameworks)
// console.log(margered_arrys)

// let frontend = ["html","css", "javscript","bootstrap","jquery"]
// //1. add "React"after bootstrap
// //2. remove jquery
// // 3.access first element
// //4. access last element without using indexing
// // 5. find the total number of element

// // frontend.splice(4,0,"React")
// // frontend.splice(4,1)
// // frontend.length
// console.log(frontend[frontend.length-1])
// console.log(frontend[0])
// console.log(frontend.pop())

//-------------------------------------------------------------------------------------------------------------------

// join(): array to string convert use this method it will not update the original array

// let frontend = ["html","css", "javscript","bootstrap","jquery"]
// let arrToStr = frontend.join(", ")

// console.log(arrToStr)

// split() : str convert in to array use split method, this is method will not update the original array

// let str = "frontend"
// let strtoarr1 = str.split("")
// let strtoarr2 = str.split(" ")
// console.log(strtoarr1)
// console.log(strtoarr2)

// slice():
// let arrofNum = [10,20,30,40,40,50,60];
// let newarrofNum = arrofNum.slice(0,4); // string index removing index (from where to remove)
// console.log(newarrofNum)

// let newArr = arrofNum.slice(2,5)
// console.log(newArr)

// let arr = [1,2,3,4,5,6]
// //1. [2,4,6,8,10]
// let newArr = []
// for (let i = 0; i <arr.length; i++){
//     newArr[i] = arr [i]*2
// }
// console.log(newArr)
    
//2.[1,4,9,16,25]
// let arr  = [1,2,3,4,5]
// let newArr = []
// for (let i = 0; i <arr.length;i++){
//     newArr[i] = arr[i]*arr[i] 
// }
// console.log(newArr)

//extract even number from givem array
// let arr = [1,2,3,4,5,6]
// let evenNum = [];
// for(let i = 0; i< arr.length; i++) {
//     if(arr[i] % 2 === 0){
//     evenNum.push(arr[i])}
// }
// console.log(evenNum)

// let arr = [1,2,3,4,5,6]
// for(i=0; i < arr.length; i++) {
//     if (arr[i]%2 === 0){
//         console.log(arr[i])
//     }
// }

//copy of given array
// let arr = [1,2,3,4,5,6]
// let newArr = []
// for( i = 0; i < arr.length; i++){
//     if (newArr = arr[i]){
//          console.log(newArr)      
//     }

// }

//5. sum of given array
// let arr = [1,2,3,4,5,6];
// let sum = 0;
// for(i = 0; i < arr.length; i++){
//     sum+= arr[i]
// }
// console.log(sum)

// 6. check 4 is exist in array?
// let arr = [1,2,3,4,5,6];
// let find = 4;
// let found = false

// for(i= 0; i < arr.length; i++){
//     if(arr[i]== find){
//         console.log("Element exists: "+ arr[i])
//         found = true;
//         break;
//     }  
// }
// if(found == false){
//     console.log("Element is not found!!")
// }

// let arr = [1,2,3,4,5,6,4];
// let element = 1;
// let count = 0;
// for (let i = 0; i < arr.length; i++){
//     if(arr[i] == element){
//         count++;

//     }
// }
// console.log(count)
//-----------------------------------------------------------------------------------------------------------------------------
// indexOf(),sort(),reverse()
// let arr = [1,2,3,4,5,6];
// console.log("index of 5 element" + arr.indexOf(5))
// console.log("sort of the array" + arr.sort())
// console.log("the reverse method of array: " + arr.reverse())

// largest numbers: if else - 50 6 100 -> 6 
//1. reverse array without using reverse methods

// let arr = [1,2,3,4,5,6];
// let newArr = []
// for(let i = arr.length -1; i>= 0; i--){
//     newArr[newArr.length] = arr[i]
    
// }
// console.log(newArr)
// reverese a string using reverse()
// find common elements between two arrays
//[1,2,3] [2,3,4]

// let a = [1,2,3]
// let b = [2,3,4]
// let newArr = []
// for( let i = 0; i < a.length; i++){
//     for(let j = 0; j < b.length;j++){
//         if(a[i]== b[j]) {
//             newArr.push(a[i])
//             break;
//         }
//     }
// }
// console.log(newArr)

// let a = [1, 2, 3]
// let b = [2, 3, 4]
// let newArr = []

// for (let i = 0; i < a.length; i++) {
//   for (let j = 0; j < b.length; j++) {
//     if (a[i] === b[j]) {
//       newArr.push(a[i])
//       break
//     }
//   }
// }

// console.log(newArr) // [2, 3]


// let a = "javascript";
// let b = a.split("")
// console.log(b.reverse())
// console.log(b.join(""))

// let str = "javascript";
// let newStr = str.split("").reverse().join("")
// console.log(newStr)

// remove duplicat elements
// let arr = [1,2,2,3,4]
// let unique = []


