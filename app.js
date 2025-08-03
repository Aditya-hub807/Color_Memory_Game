const colorBtn=document.querySelectorAll(".btn");
const startBtn=document.querySelector(".start");
const text=document.querySelector(".text");
const continueBtn=document.querySelector(".continue");
const refresh=document.querySelector(".refresh");
const levelNumber=document.querySelector(".level-number")

let level=1;
let colorSequence=[];

startBtn.addEventListener("click",startGame);
continueBtn.addEventListener("click",nextLevel);

function startGame(){
  colorSequence=[];
  level=1;
  levelNumber.textContent=level;
  nextLevel();
}

function nextLevel(){
  text.innerHTML="";
  levelNumber.textContent=level;
  continueBtn.disabled=true;
  const newColor=getRandomColor();
  colorSequence.push(newColor);
  showSequence(colorSequence);
  setupClickHandlers(colorSequence);
}

function getRandomColor(){
  const colors = Array.from(colorBtn).map(btn => getComputedStyle(btn).backgroundColor);
  return colors[Math.floor(Math.random()*colors.length)];
}

function showSequence(sequence) {
  sequence.forEach((color, index) => {
    const btn = Array.from(colorBtn).find(
      b => getComputedStyle(b).backgroundColor === color
    );
    setTimeout(() => btn.classList.add("active"), index * 1000);
    setTimeout(() => btn.classList.remove("active"), index * 1000 + 500);
  });
}

function setupClickHandlers(sequence){
  let index=0;
  colorBtn.forEach((btn)=>{
    btn.onclick=()=>{
      const selectedColor=getComputedStyle(btn).backgroundColor
      if(selectedColor===sequence[index]){
        index++;
        if(index===sequence.length){
          text.innerHTML="🎉 Congrats!";
          level++;
          continueBtn.disabled=false;
        }
      }else{
        text.innerHTML="❌ Incorrect! Try again.";
        level=1;
        colorSequence=[];
      }
    }
  })
}
