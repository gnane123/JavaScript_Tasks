
let paragraph=document.getElementById("para");
let button=document.querySelector("#btn");
let body=document.body;

button.addEventListener("click",()=>{
     if(body.style.backgroundColor==="black" || body.style.backgroundColor==="rgb(0,0,0)"){
        body.style.backgroundColor="white";
        body.style.color="black";
        button.textContent="Switch to Dark Theme";
     }else{
        body.style.backgroundColor="black";
        body.style.color="white";
        button.textContent="Switch to Light Theme";
     }
})




