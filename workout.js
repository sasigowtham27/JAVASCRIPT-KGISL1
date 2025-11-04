// const ele = document.getElementById("h1");
// ele.classList.add("dark");
// ele.classList.add("head", "heading");
// // console.log(ele);
// console.log(ele.classList);


// ele.classList.remove("head");
// console.log(ele);

// ele.classList.toggle("dark");
// ele.classList.toggle("dark");
// console.log(ele.classList);

// ele.textContent ="all is okey now sasi ";
// console.log(ele);

// function funTom(){
//     const ele = document.getElementById("h1");
//     ele.textContent = "what are you doing";
// }



// 1st attempt


// function lightDark() {
//     const click = document.getElementById("h1");
//     if(click.classList.toggle("dom")){
//         // click.style.color = "white";
//         // click.style.backgroundColor = "black";
//           document.body.style.color = "white";
//         document.body.style.backgroundColor = "black";
//     } else{
//         // click.style.color = "black";
//         // click.style.backgroundColor = "white";

//         document.body.style.backgroundColor = "white";
//         document.body.style.color = "black";
//     }
// }


// 2nd attempt

// function newOne() {
//     const click = document.getElementsByTagName("body")[0];
//     if(click.classList.toggle("dom")){
//         document.body.style.color = "white";
//         document.body.style.backgroundColor = "black";
//     } else{
//         document.body.style.backgroundColor = "white";
//         document.body.style.color = "black";
//     }
// }



// //3rd attempt
// function anotherOne(){
//     const click = document.getElementsByClassName("body")[0];
//     if (click) {
//         click.classList.toggle("dom");
//         document.body.style.color = "white";
//         document.body.style.backgroundColor = "black";
//     } else {
//         console.warn('No element with class "body" found.');
//     }
// }

// let person = {
//     id: 11,
//     name: "gow",
//     salary: 1000+

// }

// let obj = {
//     id: 10001,
//     name: "ddd",
//     salary: 10000
// }
// Object.freeze(obj);
// obj.company = "abc company";
// obj.name = "sasi";
// console.log(obj);

// console.log(Object.isFrozen(obj));


//function methods
// let employee = {
//     name: "sasi",
//     salary: 1000,
//     intro: function(a,b){
//         console.log(a+b);
//         console.log(this.salary);

//         console.log(a+b+" "+this.name);
//     }
// }
// console.log(employee.name);
// employee.intro(100,66);


// name= "gowtham"

// let employee1 = {
//     name: "sasi",
//     salary: 1000,
//     intro: (a,b) =>{
//         console.log(this.name);
//         console.log(a+b+ this.name);
//     }
// }
// employee1.intro(10,20);
let person= {
fname : "sasi"
}
let person1 = {
    id:111,
    fname: "sow",
    lnam: "chem",
    introYou : function(){
        console.log(this.fname+" " + this.lnam);
        
    }
}
person1.introYou.call(person)