let number = 0;

let display = document.querySelector('.display');

function increasingNumber(){
    number++;
    display.innerHTML = number;
}

function decreasingNumber(){
  if(number > 0){
    number --;
    display.innerHTML = number;
}
}

function resetNumberCounting(){
  number = 0;
  display.innerHTML = number;
}
