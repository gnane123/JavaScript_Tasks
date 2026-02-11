
let btn1=document.getElementById("click");
let img=document.querySelector("img");
let btn2=document.getElementById("back");

let images=['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFYqoKTu_o3Zns2yExbst2Co84Gpc2Q1RJbA&s','https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUPIfiGgUML8G3ZqsNLHfaCnZK3I5g4tJabQ&s']

count=0;
btn1.addEventListener("click",()=>{
    count++;
    if(count>=images.length){
        count=0;
    }
    img.src=images[count];   
})

btn2.addEventListener("click",()=>{
    count--;
    if(count<0){
        count=images.length-1;
    }
    img.src=images[count];
})

