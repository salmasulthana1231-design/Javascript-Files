 //Single Comment Line

 /**
  * Multi
  * Comment
  * Lines
  * ECMA INTERNATIONAL COMPANY - ES6+ (2015)
  */

console.log('salma@12') //STRING

// 1 FIXED VALUES

console.log(123456) //NUMBER

console.log(true) //BOOLEAN

console.log(["Javascript", 786, false]) //ARRAY(MULTIPLE FUNCTIONS USED)

console.log( { name : "Salma" , day : 1 , course : true}) //OBJECT





//2 VARIABLE VALUES

//VAR - FUNCTION SCOPE

var a = 10;


var a = 20 //Re-Declaration is allowed

a = 30 //Re-assignment is allowed
console.log(a)



//LET - BLOCK SCOPE

let A = 100

// let A = 200  // Re-Declaration is not allowed

A = 300   // Re-Assignment is allowed
console.log(A)




//CONST - BLOCK & IMMUTABLE

const c = 1000

//const c = redeclaration is not allowed

//c = 300 
console.log(c)






//GOBAL
var abc = 101


{ 
  //LOCAL
  var abc = 'java'
}


console.log(abc)



//DATA TYPES
//PRIMITIVE - IMMUTABLE (CANNOT BE CHANGE) - STACK MEMORY


//1 Number
var num = 786
console.log(typeof num)

//2 String
var str = 'javascript'
console.log(typeof str)

//3 Boolean
var bl = true
console.log(typeof bl)

//4 NULL
let n = null
console.log(typeof n)

//5 Undefined
let u 
console.log(typeof u)

//6 Special - NaN (Not A Number)
let an = 'hello' + 2
console.log(typeof an)



//NON-PRIMITIVE - MUTABLE ( CAN BE CHANGE) - HEAP MEMORY

//1 ARRAY
const arr = [101,202, 'playwright', true]
console.log(typeof arr)

//2 OBJECT
const obj = {
  name : 'salma' ,
  day : 1 ,
   course: true

}
console.log(typeof obj)

//3 FUNCTION
function greet() {
  console.log(typeof obj)
}

greet()
console.log(typeof greet)

//ex
obj.day = 2

console.log(obj)


const obj1 = obj

obj1.name = 'Love'
console.log(obj1)

console.log(obj)

obj.course = false

console.log(obj)
console.log(obj1)






