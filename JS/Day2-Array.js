//ARRAY METHODS
//Index starts from 0,1,2,3..



var ar = new Array()
ar['name'] = 1
console.log(ar)
ar[0] = 20
console.log(ar)

var arr = [0,20,'java', true, [101, 'playwright' , false]]
console.log(arr)

console.log(arr[2])

console.log(arr[4])


console.log(arr[4][1]) //TWO DIMENSION



//PUSH
var arr = [10,20,30,40]

arr.push(500,600,true)
console.log(arr)

//POP
arr.pop()
console.log(arr)


//SHIFT
var arr = [10,20,30,40]
arr.shift()
console.log(arr)

//UNSHIFT
arr.unshift(1000,2000,3000)
console.log(arr)


//TO STRING
var arr = [101, 202, 'playwright', true]
var store = arr.toString()

console.log(store)






//CONCAT
var arr1 =[1,2,3]
let arr2 =[4,5,6]
const arr3 = [7,8,9]


console.log(arr1.concat(arr2, arr3))
console.log(arr1+arr2+arr3)
console.log( arr1 , arr2, arr3 )


//SLICE - Based on starting index between ending index +1

var arr =[10,20,30,40,50,60,70,80]

var store = arr.slice(2,4)
console.log(store)

//MAP - CALL BACK FUNCTION - Transformate

var arr = [4,9, 16,25,36,49.786, 'javascript']

var store = arr. map (Math.sqrt)
console.log(store)

var store = arr.map(function(v,i,a)
{ return v+2
})
console.log(store)


//FILTER 
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]

var store = arr.filter(function (a,b) {
    return b % 2 == 0
})
console.log(store)

// b 0 % 2 == 0 = 1 value => arr [0]
// b 1 % 2 == 0 = 1
// b 2 % 2 == 0 = skip
// b 3 % 2 == 0 = 3


//REDUCE
var arr = [10,20,30,40,50]

var store = arr.reduce(function (prev1, current){
    return prev + current
})
console.log(store)

//prev 0 + current 10 = 10
//prev 10 + current 20 = 30
//prev 30 + current 30 = 60
//prev 60 + current 40 = 100
//prev 100 + current 50 = 150



//REVERSE
var arr = [10,20,'java', 'selenium', 'true']
console.log(arr.reverse())


//JOIN
var arr = [101,202,303,404]
var store = arr.join (' <--.')
console.log(store)





//VALUES

var arr = [100, 200, 300, 400, 500]

var store = arr.values()

for (const element of store) {
      console.log(element)
}



//FOR EACH
var arr = ['java', 'selenium', 'javascript']

arr.forEach(function(value)
{
    console.log(value)
})




//SPLICE - Based on starting index, deleteCount,....values

var arr = [10,20,30,40,50,60,70,80,90]

//REMOVE

arr.splice(3, 5)
console.log(arr)

//ADD
arr.splice( 3, 0, 400, 500, 600)
console.log(arr)


//UPDATE
arr.splice(1,2,true,false,'playwright')
console.log(arr)





//SORT
//ASC
var arr = [11,9,2,45,96,23,18]

var store = arr.sort((a,b) => a-b )
console.log(store)




//DESC
var arr = [11,9,2,45,96,23,18]

var store = arr.sort((a,b) => b-a )
console.log(store)


//a 11 - b 9 = 2
//a 11 - b 2 = 9
//a 11 - 45 = - 34




//SORT
var arr = ['Andhra' , 'Chengalpattu', 'Chennai' , 'bangalore']

console.log(arr.sort())


//DESC
console.log(arr.sort().reverse())











































