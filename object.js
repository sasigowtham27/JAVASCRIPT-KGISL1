//object methods;
//key()

let stu = {
    name: "sasi",
    rollno: 1001,
    email: "sasi@gmail.com"
}
console.log(stu);
console.log(Object.keys(stu));
let keyVal = Object.keys(stu);
console.log(keyVal);


//values()
let val = Object.values(stu);
console.log(val);

//entries()
let entries = Object.entries(stu);
console.log(entries);

//assign()
let stu1 = { name:"gow",age: 25, mobile: 222222222};
let stu2 = {  age: 30, mobile: 33333333};
let stu3 = { name:"mei", age: 35};
let stu4 = Object.assign(stu1, stu2, stu3);
console.log(stu4);


//seal()
let seal = Object.seal(stu2);
console.log(seal);
stu2.name = "jaya";
console.log(stu2);
stu2.mobile = 44444444; 


//freeze()
let freeze = Object.freeze(stu3);
console.log(freeze);
stu3.name = "sasi";
console.log(stu3);
stu3.mobile = 10000000000; 