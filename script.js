let input = document.querySelector('input');
let buttons = document.querySelectorAll('button');
let str = "";
let arr = Array.from(buttons);
arr.forEach(button=>{
button.addEventListener("click",(e)=>{
if (e.target.textContent=="=") {
  str = eval(str);
  input.value=str;
  
} else if(e.target.textContent=="AC"){
  str = ""
   input.value=0;
}
else if (e.target.textContent=="DEL"){
str = str.slice(0,-1) ;
input.value = str;
}
else if (e.target.textContent=="X") {
  str += "*";
  input.value = str;
}

else{
  str = str + e.target.textContent 
  // this is a heart line of my code inwhich data automatically ins. to str
  input.value = str;
}
})
})

