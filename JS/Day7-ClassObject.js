// OBJECT

//APPROACH 1
let obj1= 
{
name : "Sal",
empID : 786,
jobStatus : false,

abc : function ()
{
    console.log("Hello this is object")
} ,

xyz : {

    company : "TechM" ,
    location : true,
    zipcode : 787986
}

}


console.log(obj1)

//DOT NOTATION
console.log(obj1.empId)


//BRACE NOTATION
console.log(obj1["name","jobstatus"])


//CHANING
console.log(obj1.xyz.company)


//UPDATE
obj1.name = "Easwar"
console.log(obj1)


//ADD
obj1.course = "Javascript"
console.log(obj1)

//DELETE
delete obj1.jobStatus
console.log(obj1)

//MULTI VALUES
console.log(obj1.arr[0])



//APPROACH 2

let obj2 = new Object()

obj2.name = "Irfan"
obj2.age = 28
obj2.course = true
obj1.arr = [101, 202, "javascript", "playwright"]
obj2.fun = function ()
{
    console.log("Technically strong")
}

obj2.obj = {
company : "Arraysquare",
empID : 7876,
empStatus : true
}

console.group(obj2.name)

