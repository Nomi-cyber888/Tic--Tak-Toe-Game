let boxes = document.querySelectorAll(".box")
let turnO = true;
let message = document.querySelector(".win-messge")
let winValue = document.querySelector(".win")
let rebtn = document.querySelector("#reset")
let newbtn = document.querySelector("#new-game")

let winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        if (turnO){
            turnO = false
            box.innerText = "X"
        } else{
            turnO = true
            box.innerText = "O"
        }
        box.disabled = true

        checkWinner()
    })
})

const resetGame = () => {
    turnO = true;
    winValue.classList.add("hide")
    enabledboxes();
}

const disabledboxes = () =>{
    for (let box of boxes){
        box.disabled = true
    }
}
const enabledboxes = () =>{
    for (let box of boxes){
        box.disabled = false
        box.innerText  = ""
    }
}

const showWinner = (winner) =>{
    winValue.innerText = `Winner is ${winner}`
    winValue.classList.remove("hide")
    disabledboxes();
}

const checkWinner = () =>{
    for (let patern of winPattern){
        let pos1 = boxes[patern[0]].innerText
        let pos2 = boxes[patern[1]].innerText
        let pos3 = boxes[patern[2]].innerText

        if (pos1 != "" && pos2 != "" && pos3 != ""){
            if (pos1 === pos2 && pos2 === pos3){
                showWinner(pos1)    
            }
        }
    }
}
    
newbtn.addEventListener("click", resetGame)
rebtn.addEventListener("click", resetGame)