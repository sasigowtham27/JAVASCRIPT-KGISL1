
        //event loop   Micro task queue - First priority
        //promise

//        let promise = new Promise((resolve, reject) =>{
//          let dataReceived = true;
//          if(dataReceived){
//             resolve("receiveed")
//          }
//          else{
//             reject("not received")
//          }
//        })
// promise.then((msg =>{
//     console.log(msg);
//     return "next sucess" + msg
    
// }))
// .then((nestMssage) =>{
//     console.log(nestMssage);
    
// })
// .catch((error =>{
//     console.log(error);
    
// }
// ))
// .finally(() =>{
//     console.log("end");
    
// })


//normal callback function

// function fetch(sucessCb, errorCb){
//     let dataReceived = true;
//     if(dataReceived){
//         sucessCb("data received")
//          }
//         else{
// errorCb("data not received")
//         }
   
// }
// fetch(
//     (msg)=>{
// console.log(msg);

// //nested function =callback hell
// fetch(
//     (nextMsg) =>{
//         console.log("next msg" + nextMsg);
        
//     },
//     (nextErr) =>{
//         console.log("next err" + nextErr);
        
//     }
// )

//     },
//     (err) =>{
//         console.log(err);
        
//     }
// )


                          //async & await


let newPromise = new Promise((fulfilled, failure) =>{
    let dataReceived = true ;
if(dataReceived){
    fulfilled("data fatched sucessfully")
}
else{
    failure("data not found")
}

})
async function exePromise(){
try{
let msg =await newPromise
console.log(msg);
}
catch(err){
    console.log(err);
    
}
finally{
    console.log("ended");
    
}
}
exePromise();
console.log("last");

                    // Macro Task queue - Secound


