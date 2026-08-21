let employee =[
    {
        id: 1,
        name: "john",
        dept: "IT",
        salay:60000,
        active: true,
        address:{
            city: "Noida"
        }

    },
    {
        id: 2,
        name: "Bob",
        dept: "IT",
        salay:85000,
        active: true,
        address:{
            city: "Noida"
        }
    },
    {
        id: 3,
        name: "john",
        dept: "IT",
        salay:60000,
        active: false,
        address:{
            city: "Delhi"
        }
    },
    {   id: 4,
        name: "Alice",
        dept: "Finance",
        salay:45000,
        active: true,
        address:{
            city: "Mumbai"
        }
    }

]

// 1. Get all employee details who belong to IT department 
// 2 Return Name of employees who are active

let activeNames = employee.filter(e => e.active).map(({name}) => name)
console.log(activeNames)
//3. filter employees form Delhi and return names, then desctructure 1st and 2nd employee name into 
// individual variables
//4. add bonus: 5000 property to every employee with out mutating original array.
// 5. find highest salary employee => 5000
