
let img=document.getElementById("image");
let button=document.getElementById("btn");

button.style.backgroundColor="Grey";
button.style.color="blue";
button.addEventListener("click",()=>{
    if(button.textContent==="turnOn"){
        img.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy444NVQ0hi5iqIIA3bWIfa6ixe0jxch03yw&s");
        button.textContent='turnOff';
    }else{
        img.setAttribute("src","");
        button.textContent='turnOn';
    }
});
