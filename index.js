// // const sum;
// const sum = 20;
// console.log(sum);
// console.log(typeof sum);
// let num1 = 25.255;
// console.log(num1);
// console.log(typeof num1);

// let myName ="sasi";
// myName ="sasirekha";
// let myName1 ='sasi gowtham';
// console.log(myName1);
// let car;
// console.log(car);
// let num = null;
// console.log(num);
// console.log(typeof num);

// const boolValue = true;
// console.log(boolValue);
// console.log(typeof boolValue);
// // let myName = "Gowtham";
// console.log(myName);


// const person = {
//     name:"sasi",
//     age:25,
//     company:"ABC", 
//     maritalstatus:true,
//     place:"salem"
// }
// const person1 = person;
// console.log(person1);
// console.log(person);
// console.log(`I am ${person.name} and I am ${person.age} years old.`);

// function fun() {
//     console.log("Hello World");
// }
// fun();
// let a = 10;
// let b = a;
// // b++;
// // b = b +1;
// ++b;
// console.log(a);
// console.log(b);
// console.log(a === b);


// let am = 10;
// am++;
// console.log(am);

// let amm = 20;
// ++amm;
// // amm = ++amm;
// console.log(amm);

// let num = 67;
// let num1 = 78;
// let sub = num1 % num;
// console.log(sub);

// let num2 = 10;
// num2 += 10;
// let num3 = 5;
// let mul = num2 * num3;
// console.log(num2);

// num++;
// console.log(num);

// if(num < num1){
//     console.log("This is correct")
// }

// let choko = true;
// let ice = true;
// if (choko && ice){
//     console.log(" Its good now")
// }
// else{
//     console.log(" Its bad for me");
    
// }


//conditional statements:-

// //if statement
// let gova = true;
// let berry = true;
// if (gova){
//     console.log("This is good for health");
    
// }

// //if---else:-
// if (gova){
//     console.log("This is good ");
    
// }
// else{
//     console.log("I think you didn't ate gova");
    
// }

// //else--if:-
// if (gova){
//     console.log("your gova");
    
// }
// else if(berry){
//     console.log("your berry");
    
// }
// else{
//     console.log("I think you pick anyother fruits");
    
// }

// //switch statements
// let bulb = 0;
// switch(bulb) {
//     case 0: 
//     console.log( "on");
//     break;
//     case 1:
//          console.log( "off");
//         break;
//         default:
//              console.log( "Switch is not here.");
// }


//LOOPS IN JAVASCRIPT

    //FOR LOOP
    // let num = 10;
    // for (let num = 0; num <= 10; num++) {
    //     console.log(num);
    // }
    // for (let num = 10; num >= 0; num--) {
    //     console.log(num);
    // }

    //while loop:-
    // let i = 0;
    // while(i<=10){
    //     console.log(i);
    //     i++;
        
    // }

    //do...while loop:-
//     let j = 0;
//     do{
//         console.log(j);
// j++;    
//     }
//     while(j<5);


//PRE INCREMENT AND POST INCREMENT
// let x = 6;
// console.log(x++);
// console.log(++x); 
// //PRE DECREMENT AND POST DECREMENT
// let y = 6;
// console.log(y--);
// console.log(--y);

// //two variables with pre post incre & decre
// let a = 10;
// let b = 20;
// // console.log(a++ + ++b); // 10 + 21 = 31
// // console.log(a-- + --b); // 11 + 20 = 31
// console.log(++a + b++);// 11 + 20 = 31
// console.log(--a + b--); // 10 + 21 = 31

// //objects in javascript
// let student = {
//     uname : "sasi",
//     age : 25,
//     place : "salem",
//     haircolor : "brown",
//     eat : function() {
//         console.log(" I am eating a ice cream");
//         return " I like butter scotch ice cream";
//     }
// }
// console.log(student);
// console.log(student.uname);
// student.eat();
// let butterScotch = student.eat();
// console.log(butterScotch);

// console.log(student.eat());


// let student = {
// "name" : " sasi",
// age : 25,
// "books" : ["Tamil", "English", "Maths", "Science", "Social"]
// }
// console.log(student.name);
// console.log(student.age);
// console.log(student.books);
// console.log(student["name"]);

// console.log(student.books[2]);

//shorthand assigned property:
// let name = "sasi"
// let age = 30
// let dynamic = "dynnnamic";
// let person = {
//     name : name,
//     age,
//     [dynamic] : "value"
// }
// console.log(person);

// let arr = [1, 2, 3, 4, 5]
// console.log(arr[2]);
// console.log(arr.length);
// let length = arr.lengt
// for(let i=0; i<length; i++){
//     console.log(arr[i]);
// }
//string
// let str = "sasirekha gowtham"
// console.log(str.length);

// for(i=0; i<str.length; i++){
//     console.log(str[i]);
    
// }

//forOf...loops
// let arr = [10,100,1000,10000]
// for(let arrs of arr){
//     console.log(arrs);
    
// }
// let str = "sasirekha"
// for(let strs of str){
//     console.log(strs);
    
// }

// function* genFun(){
//     yield 1
//     yield 2
//     yield 3
//     yield "onee"
//     yield true
//     yield undefined
//     yield null
// }
// let iterator = genFun()
// for(let val of iterator){
//     console.log(val);
    
// }

// let obj = {
//     name: "sasi",
//     cource: "FullStack",              --we can't ierate object in forOf...loop istead,  we typically use a forIn...loop
//     months: 6
// }
// for (let val of obj){
//     console.log(val);
    
// }


// let person = {
//     uName : "sasi",
//     famMembers: ["gowtham", "jaya", "mei"],
//     business : {
//         powerLoom: 2,
//         landProp: 3,
//         finance: "All Members"
//     },
//     work(){
//         console.log("WE WORK DAILY IN A SHIFT METHOD");
        
//     }
// }
//     for(let val in person ){
//         console.log(val);
//         console.log(person[val]);
//     }


// let arr = [1,2,3];
// for(let arrs in arr){
//     console.log(arr[arrs]);
    
// }

// let str = "sasi";
// for(let strs in str){
//     console.log(strs+1);
//     console.log(str[strs]+1);
    
// }

// spread rest operator
// let per1 = ["sasi", "gowtham", "jeya", "mei"];
// let per2 = ["meena", "hari", "sharni"];
// let newArr = [...per1, ...per2];
// let newArr1 = [...newArr, "family"] ;
// console.log(newArr1);

// console.log(newArr);
// per1[0] = "sasi rekha"
// console.log(per1);

// let empDetails = {
//     name: "sasi",
//     age: 25,
//     company: "ABC",
//     maritalStatus: true,
//     place: "salem"
// };

// // Change property name 'age' to 'value'
// empDetails.value = empDetails.age;
// delete empDetails.age;
// console.log(empDetails);


// let team = {
//     ...empDetails, name:"sasi gowtham",  //overriding the name property
//     empId: 101,  //adding new property
//     teamName: "Dev Team",  empSalary: 3000
// }
// console.log(team);

//rest parameter:-
function restPara(s,a,...arr){
    console.log(s,a,arr);
    
}
restPara(1,2,3,4,5)




































