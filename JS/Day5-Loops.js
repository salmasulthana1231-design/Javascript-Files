//LOOPS

//1. FOR - Intialization; Condition ; Increment/Decrement

for(let i= 1 ; i<=5; i++ ) {

 console.log(i)

}


    //i (1) <=5 = 1 => i++
    //i (2) <=5 = 2 => i++
    //i (3) <=5 = 3 => i++
    //i (4) <=5 = 4 => i++
    //i (5) <=5 = 5 => i++
    //i (6) <=5 = Execution will stop immediately

    console.log("---WHILE---")

    //WHILE
    //Initialization ;
    // condition ;
    //Increment / Decrement

    let j  = 1
    while (j <= 5)
    {
       
       console.log(j)
       j++

    }
    
    console.log ("DO WHILE")

    //DO WHILE
    //Initialization ;
    // condition ;
    //Increment / Decrement

    let k = 1

    do{
console.log(k)
k++

    }
while (k <=5)






console.log("---- Conditional Based----")
//CONDITION BASED LOOP

for (let i=1 ; i <=10; i++ )
    { if (i ==6)
    {
        break  //it will stop execution

    } console.log(i)
    }


console.log("---- Continue ----")
//CONDITION BASED LOOP

for (let i=1 ; i <=10; i++ )
    { if (i ==6)
    {
        continue  //it will skip execution

    } console.log(i)
    }




    //NESTED LOOPS

    console.log("---NESTED LOOPS")

    for(let i=1; i <=5; i++ )
    { for (let j=1; j<=5; j++)
     
        {
            console.log( 'i value is ${i} and j value is ${j}')

                console.log("----TRIANGLE----")
            for(let i=1; i<=5; i++)
             { let row = ' '

              for(let j=1; j<=i ; j++)
              {
                row += " + "
                console.log(row)
              }

    }

    }
    }


//FOR OF
var arr = [101, 202, "java", "javascript",  true , false]

for (const val of arr)
{
    console.log(val)

}

console.log('---FOR EACH---').
 arr.forEach((val, ind) => {
    console.log(val, ind)
 }
)

console.log('---FOR IN----')
var obj = {name: "john", }
for(const key in obj)
{

    //console.log(key)
   //console.log(obj[key])
    console.log(key + "=" + obj [key]) 
}
















