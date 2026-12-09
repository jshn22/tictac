let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".resetbtn");
let newbtn = document.querySelector(".newbtn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg")

let winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

msgContainer.classList.add("hide");  


let turnO = true;
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked")
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }else{
            box.innerText = "X";
            turnO = true;
        }
    box.disabled= true;
    checkWinner();
    });
});

let resetBtn = () =>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide")
  };
  
               
let showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBtn();
};

let checkWinner = () => {
    let isDraw = true;
     for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
        if(pos1 != "" && pos2 != "" && pos3!= ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
                return;
            }
        }
        boxes.forEach((box) => {
            if (box.innerText === "") {
                isDraw = false; // If any box is empty, it's not a draw
            }
        });
    
        if (isDraw) {
            showDraw(); // ✅ Call draw function if all boxes are filled
        }
     }
};

let enableBoxes = () =>{
    for(let box of boxes){
        box.innerText = "";
        box.disabled = false;
    }
};

let disableBtn = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

let showDraw = () => {
    msg.innerText = "It's a Draw!"; 
    msgContainer.classList.remove("hide"); // ✅ Show draw message
    disableBtn(); 
};

newbtn.addEventListener("click", resetBtn);
resetbtn.addEventListener("click", resetBtn);