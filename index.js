let firstNumberElement = document.getElementById("firstNumber");
let secondNumberElement = document.getElementById("secondNumber");
let userInputElement = document.getElementById("userInput");
let gameResultElement = document.getElementById("gameResult");



function restart() {
    let firstRandomNumber = Math.random() * 100;
    let secondRandomNumber = Math.random() * 100;
    
    firstNumberElement.textContent = Math.ceil(firstRandomNumber);
    secondNumberElement.textContent = Math.ceil(secondRandomNumber);
    
    gameResultElement.textContent = "";
    userInputElement.value = "";
}


function check() {
    let firstNumber = firstNumberElement.textContent;
    let secondNumber = secondNumberElement.textContent;
        
    let userInputValue = userInputElement.value;
    let userInputNumber = parseInt(userInputValue);
        
    let adding = parseInt(firstNumber) + parseInt(secondNumber);
    
    if (adding === userInputNumber){
        gameResultElement.textContent = "Congratulations! you got it right.";
        gameResultElement.style.backgroundColor = "#028a0f";
   }
   else {
       gameResultElement.textContent = "Please Try again!";
       gameResultElement.style.backgroundColor = "#1e217c";
   }
   
}
restart();