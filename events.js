 // bubbling
const outside = document.getElementById("bigmama");
outside.addEventListener("click", () => {

    console.log("bigmama touched");
    
});
const center = document.getElementById("daughter");
center.addEventListener("click", (e) => {
//    e.stopPropagation();
        console.log("daughter touched");
    
});
const inside = document.getElementById("baby");
inside.addEventListener("click", (e) => {
//  e.stopPropagation();
    console.log("baby touched");
    
});


//capturing

// const outside = document.getElementById("bigmama");
// outside.addEventListener("click", () => {
//     console.log("bigmama touched");
    
// }, {capture: true}
// );
// const center = document.getElementById("daughter");
// center.addEventListener("click", (e) => {
   
//         console.log("daughter touched");
    
// }, {capture: true}
// );
// const inside = document.getElementById("baby");
// inside.addEventListener("click", (e) => {
 
//     console.log("baby touched");
    
// });

// ["baby", "daughter", "bigmama"].forEach(id => {
//     document.getElementById(id).addEventListener("click", (e) => {
//         console.log(`${id} triggered`);
//         console.log("target:", e.target.id);
//         console.log("currentTarget:", e.currentTarget.id);
//     });
// });
