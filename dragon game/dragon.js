let dino = document.querySelector('.dino');
let obstacle = document.querySelector('.obstacle');
let scoreElement = document.querySelector('.score');
let currentScore = 0;
let cross = true;
audio = new Audio("gamecontinue.mp3");
audioOver = new Audio("gameover.mp3");
setTimeout(() => {
  audio.play();
}, 1000);



let gameOver = document.querySelector('.gameOver');
let isGameOver = false;

document.onkeydown = function (e) {
  if (e.keyCode === 38) { // Up arrow key for jumping
    dino.classList.add('animateDino');
    setTimeout(() => {
      dino.classList.remove('animateDino');
    }, 1000); // 1 second duration
  }
};



let collisionCheck = setInterval(() => {
  if (isGameOver) return;

  let dinoRect = dino.getBoundingClientRect();
  let obsRect = obstacle.getBoundingClientRect();

  // Check if dino collides with the obstacle
  const isColliding = !(
    dinoRect.right < obsRect.left ||   // dino is fully left of obstacle
    dinoRect.left > obsRect.right ||   // dino is fully right of obstacle
    dinoRect.bottom < obsRect.top ||   // dino is fully above obstacle
    dinoRect.top > obsRect.bottom      // dino is fully below obstacle
  );

  if (isColliding) {
    gameOver.style.visibility = 'visible';
    obstacle.classList.remove('obstacleAni');
    isGameOver = true;
    audio.pause();
    audioOver.play();
    setTimeout(() => {
     
      audioOver.pause();
    }, 3000);
  }

  // Add logic to increase the score when the obstacle passes the score line
  let scoreLine = document.querySelector('.scoreLine');
  let scoreLineRect = scoreLine.getBoundingClientRect();
  let scoreLineX = scoreLineRect.left;

  if (obsRect.right < scoreLineX && cross) {
    currentScore += 1;
    scoreElement.innerHTML = "Your Score: " + currentScore;
    cross = false;

    setTimeout(() => {
      cross = true;
    }, 1000); // Prevents multiple score increments per pass
  }
}, 100);
