// let arr = [1,2,3,4,5];
// console.log(arr);
// console.log(arr.length);
// console.log(arr[0]);

// let index1 = arr.indexOf(3);

// let index2= arr[2];
// console.log(index2); // 3
// console.log(index1);
// console.log(arr.indexOf(6)); // -1 if not found
// arr.pop(); // removes last element
// console.log(arr); // [1, 2, 3, 4]
// let pop = arr.pop(); // removes last element and returns it
// console.log(pop); // 4
// console.log(arr); // [1, 2, 3]
// arr.push(4,5,6,7); // adds elements to the end of the array
// console.log(arr); // [1, 2, 3, 4, 5, 6, 7]
// arr.shift(); // removes first element
// console.log(arr); // [2, 3, 4, 5, 6, 7]
// arr.unshift(-1,0,1); // adds elements to the beginning of the array
// console.log(arr); // [-1, 0, 1, 2, 3, 4, 5, 6, 7]

// //splice method in arrays
// let arrSplice = [10,20,30,40];
// //splice(start, deleteCount, item1, item2, ...)
// arrSplice.splice(1, 2, 25, 35); // starts at index 1, removes 2 elements, adds 25 and 35
// console.log(arrSplice); // [10, 25, 35, 40]
// arrSplice.splice(1,2,"sasi", true,[1,2,3]); // starts at index 1, removes 2 elements, adds "sasi", true, and an array
// console.log(arrSplice); // [10, "sasi", true, [1, 2, 3], 40]
// arrSplice.splice(0,0,"sasi", true,[1,2,3]); // starts at index 0, removes 0 elements, adds "sasi", true, and an array


//concat method in arrays
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let newArr = arr1.concat(arr2); // combines arr1 and arr2
// console.log(newArr); // [1, 2, 3, 4, 5, 6]


// //every method:
// let ages = [20,12,18];
// let some = ages.every((age) => age >= 18);
// console.log(some); 

// //find method:
// let numbers = [ 12, 14, 20, 4, 40];
// let find = numbers.find((num) => num >= 18);
// console.log(find);

// //findIndex method;
// let findIndex = numbers.findIndex((num) => num >= 18);
// console.log(findIndex); 

// //Array.isArray:
// let arr = Array.isArray(numbers);
// console.log(arr);

// //flat method;
// let nestArr = [1,2,3,[4,5,10, [20,30,40]]];
// let flat = nestArr.flat();
// console.log(flat);
// let flatDepth = nestArr.flat(Infinity);
// console.log(flatDepth);


// //flatmap method;
// let flatMapArr = [1,2,3];
// let nestArrFlat = [4,5,60,[7,80,90,[100,200]]];
// let nestFlat = nestArrFlat.flatMap((num) => num +2);
// console.log(nestFlat);

// let flatMap = flatMapArr.flatMap((num) => num * 2);
// console.log(flatMap);   


//forEach method;
// let fruits = ["app","banana","watermelon","cherry","date"];
// fruits.forEach(printFru);
// function printFru(cur,ind,totalArr){
// console.log(cur,ind,totalArr);

// }
// fruits.map(function(curr,index,total){
//     console.log(curr, index, total);
// }
// )

// let Arr = fruits.forEach((curr)=>{
//     return curr;
// })
// console.log(Arr);

// let Arr1 = fruits.map((curr)=>{
//     // return curr;
// })
// console.log(Arr1);

// //chaining methods;
// let chainingArr = fruits.map((current) => current.toUpperCase()).sort().fill("abcd juice")
// console.log(chainingArr);
// let chainingArr1 = fruits.forEach((current) => current.toUpperCase()).sort().fill("abcd juice")
// console.log(chainingArr1);

// let chainingArr2 = fruits.map((cur) => {
//     return cur=="banana"
// })
// console.log(chainingArr2);
// let forEac = fruits.forEach((cur) => {
//     return cur=="banana"
// })
// console.log(forEac); // undefined, forEach does not return anything
// let forEac = fruits.forEach((cur) => {
// console.log(cur=="banana");
// })
 // undefined, forEach does not return anything


 //find() and filter() methods
 let employee = [
    { empname:"sasi", empid:1, salary:100},
    { empname:"gow", empid:2, salary:1000},
    { empname:"jaya", empid:3, salary:10000},
    { empname:"mei", empid:4, salary:100000},

 ]
 let filData = employee.filter(val =>val.salary>1000);
 console.log(filData);
 