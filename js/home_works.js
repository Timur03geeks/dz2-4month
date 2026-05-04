const input = document.getElementById("gmail_input");
const button = document.getElementById("gmail_button");
const result = document.getElementById("gmail_result");

button.addEventListener("click", () => {
    const value = input.value;

    const regExp =  /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (regExp.test(value)) {
      result.innerHTML = "Valid gmail";
      result.style.color = "green";
    } else {
      result.innerHTML = "invalid gmail";
      result.style.color = "red";   
    }
});


const child = document.querySelector(".child_block");
const parent = document.querySelector(".parent_block");

let posX = 0;
let posY = 0;

const totalWidth = parent.clientWidth - child.offsetWidth;
const totalHeight = parent.clientHeight - child.offsetHeight;

const move = () => {
  if (posX < totalWidth && posY === 0) {
    posX++;
  } else if (posX === totalWidth && posY < totalHeight) {
    posY++;
  } else if (posY === totalHeight && posX > 0) {
    posX--;
  } else if (posX === 0 && posY > 0) {
    posY--;
  }

  child.style.left = `${posX}px`;
  child.style.top = `${posY}px`;
  requestAnimationFrame(move);
}
move();


const TimerBlock = document.querySelector(".time");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let seconds = 0;
let timer = null;

function updateTime() {
  TimerBlock.innerText = seconds;
}
startBtn.addEventListener("click", () => {
  if (timer !== null) return;
  timer = setInterval(() => {
    seconds++;
    updateTime();
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  seconds = 0;
  timer = null;
  updateTime();
})