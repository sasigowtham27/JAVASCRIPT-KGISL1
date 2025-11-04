const list = document.getElementById("list");
list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI" || e.target.tagName === "H1") {
        console.log("clicked", e.target.textContent);
        
    }
});

const newone = document.createElement("h1");
newone.textContent = "four";
list.appendChild(newone);