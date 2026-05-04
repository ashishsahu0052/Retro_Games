let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const user_score = document.querySelector("#user-score") ;
const comp_score = document.querySelector("#comp-score");
const getCompChoice = () =>{
    //rock paper scissor
    const options = ["rock","paper","scissor"];
    let randomIdx = Math.floor(Math.random()*3);
    
    return options[randomIdx];

};
const drawGame = () =>{
    console.log("draw game");
    msg.innerText = "Game Draw";
}

const showWinner =(userWin) =>{
    if(userWin){
        console.log("user win");
        msg.innerText = "You Win !";
        msg.style.backgroundColor = "green";
        userScore += 1;
        user_score.innerText= userScore; 
    }else{
        console.log("user lose")
        msg.innerText = "You Lose";
        compScore += 1;
        comp_score.innerText = compScore;
        msg.style.backgroundColor = "red";
    }
}
const playGame = (userChoice) =>{
    //generate computer choice
    console.log(userChoice);
    const compChoice = getCompChoice();
    console.log(compChoice);

    if(userChoice === compChoice){
        drawGame();

    }else{
        let userWin =true;
        if(userChoice === "rock"){
          userWin = compChoice === "paper" ? false : true ;
        }else if(userChoice === "paper"){
            userWin = compChoice === "scissor" ? false : true;
        } else{
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin);

    }

};
choices.forEach((choice)=>{
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute('id');
        
        playGame(userChoice);

    });
});