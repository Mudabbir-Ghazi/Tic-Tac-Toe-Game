let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true; //player x,play

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame =()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        // console.log("box was clicked"); in console it will show
        if(turnO){//player O
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;

        checkWinner(); // Calling fnc
    }); 
});

const checkWinner = () =>{
    for(let pattern of winPatterns){
        //  console.log(pattern[0],pattern[1],pattern[2]);  Here we are getting each position of winpattern
           let pos1Val = boxes[pattern[0]].innerText; //ASSIGNING BOX OR POSITION VALUE TO VARAIBLE
           let pos2Val = boxes[pattern[1]].innerText;
           let pos3Val = boxes[pattern[2]].innerText;

           if(pos1Val != "" && pos2Val != "" && pos3Val != ""){//each position or box should not be empty
            if(pos1Val === pos2Val && pos2Val === pos3Val){
               //  console.log("Winner" ,pos1Val); in console it will show who won
                showWinner(pos1Val); //Calling fnc
            }
           }
    }
}
const showWinner = (winner) =>{
    msg.innerText =`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled =true;
    }
}
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled =false;
        box.innerText="";
    }
}

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);