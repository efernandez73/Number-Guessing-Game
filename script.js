function startGame() {

    // generate random number between 1 and 10
    let randomNumber = Math.floor(Math.random() * 10) + 1;

    // maximum attempts
    let maxAttempts = 3;

    // loop for guesses
    for(let i = 1; i <= maxAttempts; i++) {

        let guess = Number(prompt("Attempt " + i + ": Guess a number between 1 and 10"));

        if(guess === randomNumber) {
            alert("Congratulations! You guessed the correct number: " + randomNumber);
            return;
        }

        else if(guess > randomNumber) {
            alert("Too high!");
        }

        else{
            alert("Too low!");
        }
    }

    // game over message
    alert("Game Over! The correct number was " + randomNumber);

}