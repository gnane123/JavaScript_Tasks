
let h1=document.getElementById("display");
let dec=document.getElementById("dec");
let reset=document.getElementById("reset");
let inc=document.getElementById("inc");
counter=0;

h1.style.transitionDuration="2s";
inc.addEventListener("click",()=>{
    counter++
    h1.textContent=counter;
})

dec.addEventListener("click",()=>{
    counter--
    h1.textContent=counter;
})
reset.addEventListener("click",()=>{
    counter=0
    h1.textContent=counter;
})
