
// let frame=document.getElementsByClassName("frame");
let image=document.querySelector("img");

count=0;
let images=[
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThBDXgukVjEE57zEuz7JQoAG8GzFu57D1aRQ&s",
    "https://i.pinimg.com/736x/f6/3d/c3/f63dc382b451b4970c772fbf52cd097a.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK5jAkslKi0iPYYH34Bm-kI2qFMdOmtCY2Vw&s"
];
function autoPlay(){
    count++;
    if(count>images.length){
        count=0;
    }
    image.src=images[count];
}
autoPlay();
setInterval(autoPlay,1000);