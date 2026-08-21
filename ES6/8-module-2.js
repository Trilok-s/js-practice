// export varible : variable, function, objects:
// export const add = (a,b)=> a+b;
// export const sub = (a,b)=> a-b;
// export const div = (a,b)=> a/b;
// export const mul = (a,b)=> a*b;

// export const PI = 3.14

// export const login = (user,pass) =>{
//     return user == "admin"&& pass == "1234"
// }
// export const logout= () => {
//     console.log("logged Out")
// }



//1. math Opreation module:
// create a module with math.js that exports
//add, subtract, multiply, div
// import them in app.js and display results in console

//2 create user.js exporting
// name,age, city
// import all values and print
// user john is from New york.

//q3. student  result module
//export: 
// gettotal,get average, getgrade
//import and calculate result
const marks = [80,90,70];

export const gettotal = marks => marks.reduce((a,b)=> a+b,0)

// export const getAverage = marks.reduce((sum,num) => sum + num,0) /marks.length;

export const getAverage = m => gettotal