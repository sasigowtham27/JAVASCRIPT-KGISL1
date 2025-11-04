// IIFE (Immediately Invoked Fuction Expression)
// This function runs as soon as it is defined.It is useful for creating a private scope to avoid pollution of the global scope.

//syntax
// (function () { } )();

let a = "global variable";
(function () {
    let a = " Hi sir , Now I am explaining IIFE function";
    let b = " Here I use this variable outside the function";
    console.log(a);
})();

// console.log(b); 


//Arrow function(es6)
// Arrow functions provide a shorter syntax for writing functions and do not have their own 'this' context.
//syntax
// () => {}


    const coachingSir = (a,b) => a+b;        // single line expression
    console.log(coachingSir("Om ", "Chaurasiya"));



    const Details = (a,b,c) => {
        console.log("Coaching Details:");             // multiple line expression
        return a + " " + b + " " + c;
    };
    console.log(Details("Om ", "Chaurasiya", "Our May batch coaching sir"));
    console.log(Details(1,2,3));
    





    //generator function
    // It can pause its execution and resume it later.
    function * generatorFunction() {
        yield "First value";
        yield "Second value";     //it pause and return a value
        yield "Third value";
    }

    const gen = generatorFunction();
    console.log(gen.next().value);
    console.log(gen.next().value);
    console.log(gen.next().value);



//Higher Order Function
//It takes a function as an argument thats parameter or returns a function.

function Hai() {
    return "Hello from Hai function";
}                                                 //Take function as an argument
function Sasi(Hai) {
    return Hai();
}
console.log(Sasi(Hai));



function Hello() {
    return () => {
        console.log("Hello from returned function");
        
    }
}




//Closure function
// It remembers its outer variables and can access them.

function myAccount () {
    let balance = 500;
    return function () {
        balance += 500;
        console.log("New balance: " + balance);
        return balance;
    }
}
const addMoney = myAccount();
addMoney();                  //It remembers the balance variable
addMoney();
addMoney();