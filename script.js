const tilesContainer = document.querySelector(".tiles");
const colors = ["aqua","blue","green","red","yellow","orange","violet","white"]; 
const colorPicklist = [...colors, ...colors];

// console.log(colorPicklist);

const titleCount = colorPicklist.length;

//state

let revealedCount = 0;
let activeTile = null;
let awaitingEndOfTurn = false;
let moves = 0;         
let timer;             
let timeLeft = 300;


function buildTile(color) {
    const element = document.createElement("div");

    element.classList.add('tile');
    element.setAttribute("data-color", color);
    element.setAttribute("data-revealed", "false");


    element.addEventListener("click", ()=> {
     const revealed = element.getAttribute("data-revealed");

     if(awaitingEndOfTurn || revealed === "true" || element === activeTile) {
        return; }
    
     element.style.backgroundColor = color;

     if(!activeTile) {
        activeTile = element; 
        return;
        }
        moves++;
     const colorToMatch = activeTile.getAttribute('data-color');
     if(colorToMatch === color) {
        activeTile.setAttribute("data-revealed", "true");
        element.setAttribute("data-revealed", "true"); 

        awaitingEndOfTurn = false;
        activeTile = null;
        revealedCount += 2;

        if(revealedCount === titleCount) {
        clearInterval(timer); // stop the countdown
        endGame(true);        // show custom overlay
        }
        return;
     }
     awaitingEndOfTurn = true;
     setTimeout(() => {
        element.style.backgroundColor = null;
        activeTile.style.backgroundColor = null;


        awaitingEndOfTurn = false;
        activeTile = null;
     }
    
    
    
    , 1000);
    
});

    return element;
}

for(let i = 0;i<titleCount;i++) {
    const randomIndex = Math.floor(Math.random() * colorPicklist.length);
    const color = colorPicklist[randomIndex];
    console.log(color);
    const tile = buildTile(color);
    colorPicklist.splice(randomIndex, 1); // remove the selected color from the array

    tilesContainer.appendChild(tile);
    
}


   
// ------------------ TIMER DISPLAY ------------------
const timerDiv = document.createElement("div");
timerDiv.classList.add("timer");
document.body.insertBefore(timerDiv, tilesContainer);

function startTimer() {
  timerDiv.textContent = formatTime(timeLeft);
  timer = setInterval(() => {
    timeLeft--;
    timerDiv.textContent = formatTime(timeLeft);
    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame(false); // time finished
    }
  }, 1000);
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}
// ---------------------------------------------------

function endGame(won) {
  const overlay = document.createElement("div");
  overlay.classList.add("overlay");

  const box = document.createElement("div");
  box.classList.add("end-box");

  const title = document.createElement("h2");
  title.textContent = won ? "Congratulations! You Won!" : "Time's Up!";
  box.appendChild(title);

  const movesText = document.createElement("p");
  movesText.textContent = `Moves: ${moves}`;
  box.appendChild(movesText);

  const stars = document.createElement("p");
  stars.textContent = `Stars: ${calculateStars(moves)}`;
  box.appendChild(stars);

  const btn = document.createElement("button");
  btn.textContent = "Play again!";
  btn.classList.add("play-again");
  btn.onclick = () => location.reload();
  box.appendChild(btn);

  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

function calculateStars(moves) {
  if (moves <= 12) return 3;
  if (moves <= 20) return 2;
  if (moves <= 30) return 1;
  return 0;
}
// ---------------------------------------------------

// Start the countdown when the game begins
startTimer();

