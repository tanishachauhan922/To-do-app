var counter=document.querySelector(".counter");
var followers=document.querySelector(".followers");
let count=1;
let interval=setInterval(()=>{
    if(count<1001){
    count++;
    counter.innerText=count;
}
else{
alert("hurray 1000 followers are completed on insta");
clearInterval(interval);
}});

