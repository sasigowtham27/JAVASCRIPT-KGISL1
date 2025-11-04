
// //function expression
// let sum = function(){
//     let a = 10;
//     let b = 20;
//     console.log(a + b);
    
// }
// sum();
// let sum1 = function(a,b){
//     console.log(a + b);
    
// }
// sum1(11,22);

// //arrow function
// let add = (a,b) => {
//     console.log(a + b);
// }
// add(5,10);

// //anonymous fuction:-
// setTimeout(() => {
//     console.log("This is an anonymous function");
    
// })
// setTimeout(() => {
//     console.log("This is an anonymous function");
// }, 2000);

//IIFE (Immediately Invoked Fuction Expression)
// (function () {
//     console.log("ITs a IIFE function");
    
// }
// )();

//constructor function
// function Person(name, age, status){
//     this.name = name;
//     this.age = age;
//     this.status = status;
// class Person {
//     constructor(name, age, status) {
//         this.name = name;
//         this.age = age;
//         this.status = status;
//         // this.getDetails = function() {
//         //     console.log(`Name: ${this.name}, Age: ${this.age}, Status: ${this.status}`);
//         // }
//     }
// }
// const p1 = new Person("John", 30, "Single");
// const p2 = new Person("sasi" , 25, "married");
// console.log(p1.name);
// console.log(p2);


// let names = ["sasi", "gow","jaya","mei"];
// names.fill("person",2,3); // fills the array with "person" from index 2 to 3 (not inclusive)
// // console.log(names);

// let  arr  = [1,2,3,4,5];
// let sliceArr = arr.slice();
// console.log(sliceArr); // [1, 2, 3, 4, 5]
// sliceArr.push(6);
// console.log(sliceArr); // [1, 2, 3, 4, 5, 6]
// console.log(arr); // [1, 2, 3, 4, 5] - original array remains unchanged
// sliceArr[0] = 10;
// console.log(sliceArr); // [10, 2, 3, 4, 5, 6]
// console.log(arr); // [1, 2, 3, 4, 5] - original array remains unchanged
// let sliceARR = arr.slice(1);
// console.log(sliceARR); // [2, 3, 4, 5] - slice from index 1 to the end
// let sliceARR1 = arr.slice(1, 3);
// console.log(sliceARR1); // [2, 3] - slice from index 1 to index 3 (not inclusive)
// let sliceARR2 = arr.slice(-2);
// console.log(sliceARR2); // [4, 5] - slice the last two elements
// let sliceARR3 = arr.slice(1, -1);
// console.log(sliceARR3); // [2, 3, 4] - slice from index 1 to the second last element


//flat method:-
// let ar = [1,3,4,5,[6,7,8,9,[2,0,[11,33,22,[88,2]]]]];
// // let flat = ar.flat(2); // Flattens the array to a depth of 2
// let flat = ar.flat(Infinity); // Flattens the array to a depth of Infinity

// console.log(ar,flat);

// //fill method:-
// let arr = [1,2,3,4,5];
// let fill = arr.fill("sasi");
// arr.fill(1000,2,4);  // Fills the array with 1000 from index 2 to 4 (not inclusive)
// //   arr.fill("sasi", 2, 4); // Fills the array with "sasi" from index 2 to 4 (not inclusive)
// console.log(arr, fill); // Fills the entire array with "sasi"

// //splice method:-
// let sp = arr.splice(0,3, "sasi", "gow"); // Removes 3 elements from index 0 and adds "sasi" and "gow"
// console.log(arr, sp); // Displays the modified array and the removed elements

// //let index
// let index = ["a", "woman "," make ","every thing", "if ","she ","take ","a", "decision."];
// let indexOf = index.indexOf("a");
// let lastIndexOf = index.lastIndexOf("a");
// console.log(indexOf, lastIndexOf); // Displays the index of the first and last occurrence of "a"

// //includes:-
// let words = ["Sasi","gowtham","mei","jaya"];
// let word = words.includes("gowtham");
// console.log(word);


//sort method:-
// let arr = [1, 3, 2, 5, 4,11,13,21];
// arr.sort();
// let arr1 = arr.sort((a, b) => a - b); // Sorts the array in ascending order
// console.log(arr1); // Displays the sorted array in ascending order
// console.log(arr); // Sorts the array in ascending order by default

// arr.reverse();
// console.log(arr); // Displays the array in reverse order


//toString method:-
// let num = 49;
// let bny = num.toString(2); // Converts the number to binary
// let oct = num.toString(8); // Converts the number to octal
// let hex = num.toString(16); // Converts the number to hexadecimal
// console.log(bny, oct, hex); // Displays the binary, octal, and hexadecimal representations of the number

//Iteration or higher order array methods
// let fruits = ["apple", "banana", "cherry", "date"];
// // forEach method
    // fruits.forEach((fruit) => {
    //     console.log(fruit);
        
    // });

    // fruits.forEach(printFruit);

    // function printFruit(cur, index, total){
    //     console.log(cur, index, total);
        
    // }

//map method

// fruits.map((fruit) => {
//     return fruit.toUpperCase();
// });
// fruits.map((cur,index,total) => {
//     console.log(cur, index, total);
    
// });

// let ages = [20,12,18];
// let some = ages.every((age) => age >= 18); // Checks if all elements in the array are eligible (>= 18)
// console.log(some); // Displays true if all elements are eligible, false otherwise
// // function check(age){
// //     let result = (age >= 18) ? "Eligible" : "Not Eligible";
// //     console.log(result);
// // }


// // 5 ways to create an object in JS:
// //1.object literal;
// let per = {
//     name:"sasi",
//     age:25,
//     mobile: 123445678
// };
// console.log(per);

// //2.new object();
// let emp = new Object();
// (emp.name = "gow"), (emp.age = 25), (emp.mobile = 22222);
// console.log(emp);


// //constructor function
// function Employ(name, age, mobile){
//     this.name = name;
//     this.age = age;
//     this.mobile = mobile;
// }
// const emp1 = new Employ("jaya", 333, 555555);
// console.log(emp1);


// const box = document.getElementById("box");
// console.log(box);
// console.log(box.textContent);
// box.textContent = " hello gowtham";
// console.log(box.textContent);


// function add(a,b){
//     arguments[0]+ arguments[1]
// }
// console.log(add(5,7));

// let num = "21";
// console.log(num + 1);
// console.log(++num);
// console.log(num++);


//iife - immediately invoked function scope
function add (){
   
    (function(){
       
        var a = 5
        var b = 6   
        console.log(a+b);
     })()

console.log(a+b);
}
add()