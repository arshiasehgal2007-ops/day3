let index=0;
let colors=["red","blue","purple","yellow","orange"];

let mybutton = document.getElementById("btn");
let mycontainer = document.getElementsByClassName("container")[0];

mybutton.addEventListener("click", () =>{
    mycontainer.style.background = colors[index ++ ];
    if (index > colors.length -1){
        index=0
    }
})