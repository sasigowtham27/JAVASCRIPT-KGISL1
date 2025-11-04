//changing content;
                                             //1. textContent;

// const dom_manipulate = document.getElementById("dom_manipulate");
// console.log(dom_manipulate);
// // console.log(dom_manipulate.textContent);
// // dom_manipulate.textContent = "Now are you understand what dom textContent do the things";
// // console.log(dom_manipulate.textContent);
// const dom = document.querySelector(".para");
// console.log(dom);
// console.log(dom.textContent);


                                            //2. InnerText;

// console.log(dom_manipulate.innerText);
// dom_manipulate.innerText = "here you see about innerText";
// console.log(dom_manipulate.innerText);

                                             //3.innerHTML


// console.log(dom_manipulate.innerHTML);
// console.log(dom.innerHTML);
// dom.innerHTML = "<b>event handler </b> topic";
// console.log(dom.innerHTML);


//changing attributes;

                                           //setAttribute

// const attr = document.getElementById("attribute");
// console.log(attr);
// attr.setAttribute("class", "head-attr");
// console.log(attr);

// const attr1 = document.getElementById("img");
// attr1.setAttribute("alt", "utube video");
// console.log(attr1);


//                                            //getAttribute
                                           
// console.log(attr.getAttribute("id"));
// console.log(attr1.getAttribute("src", "id", "alt"));
// console.log(attr1.getAttribute("alt"));

//                                            //removeAttribute

// console.log(attr1.removeAttribute("height"));
// attr1.removeAttribute("width");

                                           

 //changing styles
 
                                             //style.property

// const style = document.getElementById("style");
// console.log(style);
// style.style.backgroundColor = "red";
// style.style.color = "white";
// console.log(style);

// const paraStyle = document.getElementsByClassName("para-style");
// for (let i = 0; i < paraStyle.length; i++) {
//     paraStyle[i].style.border = "2px blue dotted";
// }

// console.log(paraStyle);


//adding or removing classes

                                          //classList.add

// let cls = document.getElementById("cls");
// cls.classList.add("class", "adding");
// console.log(cls);
                                        
                                          //classList.remove

// let paraClass = document.getElementById("p");
// paraClass.classList.remove("class");
// console.log(paraClass);

                                           //toggle

// const toggle = document.getElementById("toggle");
// toggle.classList.toggle("toggleClass");
 // toggle.classList.toggle("toggleClass");
 // console.log(toggle);
                                           

// console.log(toggle.classList.contains("toggleClass"));
// console.log(toggle.classList.contains("toggle"));


                                             
//creating and removing elements

                                          //createElement

// const create = document.createElement("img");
// create.src = "g1.png";
// console.log(create);  
                                          //appendChild

// document.body.appendChild(create);
 // console.log(create);
// const create1 = document.createElement("h3");
// create1.textContent = "this is create element";
// console.log(create1);
// document.body.appendChild(create1);
// console.log(create1);
// const create2 = document.getElementById("element");
// create2.appendChild(create1);
// console.log(create2);

//  create2.append(create1);
// console.log(create2);
// const div = document.getElementById("div");
//                                 //insertBefore
//   const exist = document.querySelector("p")                              
// const h2 = document.createElement("h2");
// h2.textContent = "this is heading tag two";  
// const ins = div.insertBefore(h2, exist);
// console.log(ins);




//Event Handling

// const button = document.getElementById("button");
// button.addEventListener("click" , sasi = ()=>{
//     alert("checkout");
//     console.log("button Touched");
    
// })

// button.addEventListener("click", sasi);
// // button.removeEventListener("click", sasi);

// function sasi1(event) {
//     console.log("button target", event.target);
    
// }
// button.addEventListener("click", sasi1);

// const utube = document.getElementById("utube");
// utube.addEventListener("click", function(e){
//     e.preventDefault();
// });


let count =0;
const time = setInterval(function(){
    count++;
    console.log(count);
    if(count===5){
        alert("time over");
        clearInterval(time);
    }
},1000);