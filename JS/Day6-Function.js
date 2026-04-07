//FUNCTION TYPES



//1 BASIC FUNCTION
// Without Parameter


function greet()
{

    console.log("Hello World!")


}

greet()
greet()
greet()



//HOISTING
function greet (){
    console.log("Welcome to Tech World!")

}
greet()


//with parameter
function ispositive(num)
{
    console.log(num == 10)
}

ispositive(12)
ispositive(12)


//multiple parameter
function isEven(a,b,c)
{
    return a % b == 10
}


console.log(isEven(10,20))


//default 

function defalt(name = "AI") {
    console.log("Hi", Name)
}

defalt()
defalt ("Sulthana")


//2 FUNCTION EXPRESSION
var a1 = function(){

    console.log("Technical")
}

a1()


//with parameter
var a2= function(num)
{

return num * 20

}

console.log(a2 (5))


// Multi parameter

var a3 = function(l,h,b)
{
    console.log(l*b*-h)
}

a3(10,15,25)

//default
var a4= function (name = "Salma")
{
    if(name == "Salma")
{
    console.log("Welcome to our site")
} else
{
    console.log("Sorry wrong username")
}

}
a4()
a4('sulthana')


//3 ARROW FUNCTION

//WITHout para 
 
let b1 = function ()
{

    console.log("This is a Arrow function")
}

b1()


//with para
let b3 = (num1) => num1 * 10

console.log(b3(15))



//multi para
let b2 = (num1, num2)  => console.log(num1+num2)

b2(18,16)





//default
let b4 = (name = "Unknown") => 
{
    return ("hi" + name)

}

console.log((b4))
console.log(b4("Irfan"))



//4 IIFE Immediately invoked function expression
//(function ()
//{
  //  let pass = "test@123"
    //console.log ("This s secret")
//}
//{ }

//5 ANONYMOUS
console.log("START")
setTimeout(() => console.log("MIDDLE"), 5000 )
console.log ("END")


//6 CALLBACK FUNCTION

function vivo()
{
    console.log("This os Best 200MP CAMERA")
}

function iphone(){
    console.log("This is most selling product")
}
function redmi(call, back)
{
console.log("This is most selling product")
}

redmi(vivo(), iphone())



// 7 RECURSION
//5! ==> 5*4! => 5*4*3*2*1! => 0

function fact(num)
{

    if (num == 1)
    {

        return 1
    }
    return num * (num-1)
}

console.log(fact(5))



//num 5*fact(5-1) 4 = 20
//num 20*fact(4-1) = 60
//num 60*fact(3-1)2 = 120
//num 120*fact(2-1) = 120


//8. ASYNC function






































































