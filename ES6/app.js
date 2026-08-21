// import {add,sub,div,mul} from "./math"

const { useEffect } = require("react");

// console.log(20,30)

// function reverse(str){
//     return str.split("").reverse().join("");
// }

// console.log(reverse("trilok"))

// const name = "Alok"
// console.log(name.split("").reverse().join(""))

// let arr = [1,5,5,6,4,3];
// let max = Math.max(...arr);
// let dup = [...new Set(arr)]

// console.log(max)
// console.log(dup)


// let nam = "anshul"
// let rev = nam.split("").reverse().join("")
// console.log(rev)

// useEffect(() => {

//     fetch("https://api.example.com/data")
//     .then(res=> res.json())
//     .then(data => setData(data))

// }, []);

// const str = "front-end"
// const str_reversed = str.split("").reversed().join("")
// console.log(str_reversed)

let str = "Frontend";
let reversed = str.split("").reverse().join("");
console.log(reversed);