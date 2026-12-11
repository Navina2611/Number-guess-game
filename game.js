
const submit = document.getElementById("submit");
const input = document.getElementById("number"); 
const liveDisplay = document.getElementById("lives");
const mes=document.getElementById("message");
var guessNumber=Math.round(Math.random()*100);
var lives=10;
console.log("guess-",guessNumber);

submit.addEventListener("click",function check(){

    if(guessNumber < input.value ){
        mes.innerHTML = "Your guess is too high....";
    }
    else if(guessNumber > input.value){
        mes.innerHTML="Your guess is too low...";
    }
    else if (guessNumber == input.value) {
        window.location.href="./win.html";
    }
    lives--;
    liveDisplay.innerHTML = lives;
    input.value="";

    if(lives <= 0){
        window.location.href="./lose.html";
    }
});




/*const submitButton= document.getElementById("message");
const live= document.getElementById("lives");
var lives=10;
console.log(guessNumber);

guessNumber < input.value 
mes.innerHTML = "Your guess is too high...."

guessNumber > input.value
mes.innerHTML="Yuor guess is too low..."*/