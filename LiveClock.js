
let h1=document.querySelector("h1");
let h2=document.querySelector("h2");
// let reset=document.getElementById("reset")

clock=null;
function updateClock(){
    let d=new Date();
    let hrs=d.getHours();
    let mins=d.getMinutes();
    let secs=d.getSeconds();

    hrs=hrs<10?"0"+hrs:hrs;
    mins=mins<10?"0"+mins:mins;
    secs=secs<10?"0"+secs:secs;

    h1.innerText=`${hrs}:${mins}:${secs}`;
    h2.innerText=d.getDate();
}
updateClock();
setInterval(updateClock,1000);