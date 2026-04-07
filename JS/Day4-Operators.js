//OPERATORS

// 1 ARITHMETIC

var a = 10
var b = 20

var c = a + b  //Same thing for -,*,/(quotient),%(reminder)
console.log(c)

var c = a-b
console.log(c)


var c = a*b
console.log(c)


var c = a/b
console.log(c)  //QUOTIENT


var c = a%b
console.log(c)  //REMINDER

var c = a**b
console.log(c)  //POWER ROOT (10*10*10*10* UPTO 20)




//2 ASSIGNMENT =

var a = 20
var b = 10

a = a + b     //a= 20 + 10 = 30
console.log(a)

a = a-b // a = 30 - 10 = 20
console.log(a)

a = a*b  // a = 20*10 = 200
console.log(a)

a/=b //a = 200 /10 = 20
console.log(a)

a %= b //a = 20% 10 = 0
console.log(a)

a **= b //a = 0* 10 = 0
console.log(a)

//COMPARISON

var a = 100
var b = "100"

console.log ( a==b )  // checks loosely content value

console.log (a === b ) // checks strictly typeof value and content value

console.log (a < b)

console.log (a <=b)

console.log (a >=b)

console.log ( a != b)

console.log ( a!== b )


// 4 LOGICAL OPERATOR

   //&& AND
   //|| OR
   //! NOT

// AND 
   let input = 23

   if ( 23 == 23 && 18> 23)

{ console.log ('Same')

}

else 
    {
console.log ('Not Same!')

}


// OR

if ( 23 == 23 || 23> 18)

{ console.log ('YES')

}

else 
    {
console.log ('NO')

}

//NOT

//true = 1, false = 0



//5 TERNARY OPERATOR ?


let age = 19
age = (age > 18 && age < 56 ) ? "Eligible" : "Not Eligible"
console.log(age)


//UNARY
//POST INCREMENT  --- DECREMENT

var a = 100
console.log (a++)
console.log(a)



// PRE - INCREMENT --- DECREMENT

var b = 200
console.log (--b)
console.log(b)

//CONDITIONAL STATEMENTS

//If, else if, else,nested if switch, break, continue

let mark = 34
if (mark <= 95 && mark >= 85)
{ 
    
    console.log ("GRADE: A")
    }

    else if (mark <= 84 && mark >=55)
{
console.log ("GRADE B")

}

else if (mark<= 55 && mark >=35)
{console.log('GRADE : B')}

else {
    console.log("GRADE D")
}


if(mark !== 34)

    {
console.log(true)

if(mark>30)

{
    //NESTED IF
    console.log()
}


}



//SWITCH CASE ---- Break
let day = 3

switch (day)
{
    case 1 : 
    console.log ("MONDAY")
    break
    case 2 :
        console. log ("TUESDAY")
    break
     case 3 :
        console. log ("WEDNESDAY")
     break
        case 4 :
        console. log ("THURSDAY")
    break
     case 5 :
        console. log ("FRIDAY")
    break
        Default : 
        console.log("IT's WEEKEND")

}





















































































































