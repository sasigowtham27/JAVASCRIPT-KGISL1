// const { useCallback } = require("react");

// //callback fn;
// function asFuction (callb){
//     setTimeout(function() {
//         console.log("hai fectch");
//         callb();    
//     }, 5000);
// }
// // function asFuction (callb){
// //     setTimeout(() => {
// //         console.log("hai fectch");
// //         callb();    
// //     }, 5000);
// // }
// function dis(){
//     console.log("hak display");
    
// }
// asFuction(dis);

// //promise;
// const myPro = new Promise((resol,reject) =>{
//     const error = false;
//     if(!error){
//         resol("hai promise");
//     }else{
//         reject("error occured");
//     }
// });

// myPro
    // .then((message) => {
    //     console.log(message);
    // })
    // .catch((err) => {
    //     console.log(err);
    // });

// .then((msg) => console.log(msg))
// .catch((err) => console.log(err));

const person = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
    return data  
}

const anotherPerson = async () => {
    const anotherData = await person();
    console.log(anotherData);
    return anotherData;
    
}
anotherPerson();
person()