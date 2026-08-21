// export const add = (a,b)=> a+b;
// export const sub = (a,b)=> a-b;
// export const div = (a,b)=> a/b;
// export const mul = (a,b)=> a*b;



// const { Children } = require("react");



// function findMax(arr){
//     return Math.max(...arr);
// }

// console.log(findMax([1,2,3,5]))

// function find_max(arr){
//     return Math.max(...arr)
// }

// console.log(find_max([4,5,6,8,9]))

// function remove_duplicate(arr){
//     return [...new Set(arr)];
// }

// console.log(remove_duplicate([1,2,5,5,6,8,8,9,7]))

// function remove_duplicate(arr){
//     return [...new Set(arr)]
// }

// console.log(remove_duplicate([1,1,2,5,6,8]))

// function countVowels(str){
//     let count = 0;
//     let vowels = "aeiouAEIOU";

//     for (let char of str){
//         if (vowels.includes(char)){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowels("alok"))

// function countVowels(str){
//     let count = 0;
//     let vowels = "AEIOUaeiou";

//     for (let char of str){
//         if(vowels.includes(char)){
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countVowels("Trilok"))

// function countVowels(str){
//     let count = 0;
//     let vowels = "AEIOUaeiou"
//     for (let char of str){
//         if(vowels.includes(char)){
//             count++
//         }
//     }
//     return count
// }
// console.log(countVowels("anshul"))

// function flattenArray(arr){
//     return arr.flat(Infinity);
// }

// console.log(flattenArray([1, [2, [3, 4]]]))

// function flattenArray(arr){
//     return arr.flat(Infinity);
// }
// console.log(flattenArray([1, [2, [3, 4]]]));

// function debounce(fn, delay){
//     let timer;
//     return function(...args){
//         clearTimeout(timer);
//         timer = setTimeout(()=>{
//             fn.apply(this,args);
//         }, delay);
//     };
// }
// const arr = [1,2,3,4];

// const sum = arr.reduce((acc, curr) => acc + curr, 0);

// console.log(sum);

// const arr = [1,2,3,45,65]
// const sum = arr.reduce((acc, curr)=> acc + curr, 0);
// console.log(sum)

// const arr = [1,2,3,4,5,6,7,8,9]
// const sum = arr.reduce((acc,curr)=> acc +curr,0);
// console.log(sum)

// function capitalize(str){
//     return str.charAt(0).toUpperCase() + str.slice(1);
// }
// console.log(capitalize("trilok"))

function caplital(str){
    return str.charAt(0).toUpperCase()+ str.slice(1);
}
console.log(caplital("anshul"));