
let display=document.getElementById("display");
function calculate(value){
    display.value+=value;
}
function clear1(){
    display.value="";
}
function equals(){
    display.value=eval(display.value);
}