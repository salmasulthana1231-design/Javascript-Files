//PROMISE is an object

//APPROACH - 1

let prom1 = new Promise((resolve , reject)=> {

if (true){
    resolve()
}
else{
    reject()
}
})


//HOISTING

prom1.then(success).catch(failed).finally()

function success()
{
    console.log("Thank you i got received")
}

function failed()
{
    console.log("Sorry i did not received")
}







//HOISTING
prom1.then(success).catch(failed).finally()

function success(){
    console.log("Thank you i got received")
}

function failed()
{
    console.log( "sorry i didnot received")
}

//APPROACH-2

let prom2 = new Promise ((revolve,reject)=>{
    if(true)
    {
        resolve(1200)
    }else{
        reject('Network Issue....')
    }
})

//HOISTING
prom2.then((amount)=> console.log ('Thank you i got Rs.${amount}'))
.catch((er)=> console.log('Sorry i didnot get bcoz ${er}'))
.finally(()=> console.log('All Okay!!'))





//PROMISE ALL

new Promise.all([
    Promise.resolve("Start"),
    Promise.resolve('Middle'),
    Promise.resolve('End')
]).then((res)=> console.log(res)).catch((err)=>console.log(err))







//PROMISE RACE

Promise.race([
    new Promise(res => setTimeout(res,3000,'Morning')),
    new Promise(res => setTimeout(res,1000,'Afternoon')),
    new Promise(res => setTimeout(res, 500, 'Evening'))
]).then((res)=> console.log(res))


//PROMISE SETTLED

Promise.allSettled([
    Promise.resolve('First'),
    Promise.reject('Last')
]).then((res)=> console.log(res)).catch((er)=>console.log(er))



























//DESTRUCTIVE


//1BASIC
var arr = [10,20,30,40]

var [a, b, c, d] = arr
console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(a,b,c,d)


//2SKIP

var arr = [100, 200, 300, 400, 500]

var [a, b, , , e] = arr
console.log(a)
console.log(b)


console.log(d)
console.log([a,b,,e])



//3 REST ...

var arr = [1,2,3,4,5,6,7]

var [a,b,c,d, ...e] = arr
console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(e)
console.log(a,b,c,d,...e)
console.log(...e)  //SPREAD


//4SWAP
var a = 100
var b = 200

[a,b] = [b,a]

console.log(a)

console.log(b)

//same value
var a,b = 200;

//same keyword
var a = 140, b = 240, c = 340;



