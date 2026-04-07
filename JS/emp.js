const { log } = require("node:console");

const NewEmp =
{ Empname : "Salma",
    EmpID : "123"
}

const jsonString = JSON.stringify(NewEmp);
console.log(typeof NewEmp) // pretty-print with 2 spaces
console.log(jsonString);
console.log(typeof jsonString)