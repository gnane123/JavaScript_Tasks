
let pass=document.getElementById("n2");
let btn=document.getElementById("btn");
btn.addEventListener("click", ()=>{
if(pass.type=="password"){
    pass.type='text';
    btn.textContent='hide';
}else{
    pass.type='password';
    btn.textContent='show';
}
});