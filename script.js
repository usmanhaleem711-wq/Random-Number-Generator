let btn= document.getElementById("btn")
let answer= document.getElementById("answer")


btn.addEventListener("click" , function(){


let result = Math.floor(Math.random() * 1000) + 1


answer.innerText= result;


})