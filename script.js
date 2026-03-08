let randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess(){

let userGuess = document.getElementById("guessInput").value;
let message = document.getElementById("message");

if(userGuess == randomNumber){
message.textContent = "🎉 Correct! You guessed the number!";
}
else if(userGuess > randomNumber){
message.textContent = "Too high! Try again.";
}
else{
message.textContent = "Too low! Try again.";
}

}