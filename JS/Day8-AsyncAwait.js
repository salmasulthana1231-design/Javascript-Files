//ASYNC & AWAIT

function greet(){
    return  new Promise((resolve, reject)=>{
        setTimeout(()=> {
            resolve('This is Async!')
            reject('Not Completed!')
        }
        )
    })
}

async function fetch(){
    console.log("Hi")
   try{
    let gt = await greet()
    console.log(gt)
   }
  catch(er)
  {
    console.log(er)

  } console.log('Bye!') 
} 

fetch()








