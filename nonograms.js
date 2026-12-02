let gameState = "menu"
let gridSize = 5
let cellSize = 30
let playerBoard = []
let xBoard = []
let puzzleAnswer = []
let currentPuzzle = 0
let gridX = 0
let gridY = 0
let rowClues = []
let colClues = []
let gameWon = false
let selectedPuzzleList = []
let demoPuzzles = [
  {
    name: "Star",
    size: 5,
    answer: [
      [0,0,1,0,0],
      [0,1,1,1,0],
      [1,1,1,1,1],
      [0,1,1,1,0],
      [0,0,1,0,0]
    ]
  },

  {
    name: "Smiley Face",
    size: 5,
    answer: [
      [0,1,0,1,0],
      [0,1,0,1,0],
      [0,0,0,0,0],
      [1,1,0,1,1],
      [0,1,1,1,0]
    ]
  }
]
let puzzles5 = [
  {
    name: "Heart",
    size: 5,
    answer: [
      [0,1,0,1,0],
      [1,1,1,1,1],
      [1,1,1,1,1],
      [0,1,1,1,0],
      [0,0,1,0,0]
    ]
  },

  {
    name: "House",
    size: 5,
    answer: [
      [0,0,1,0,0],
      [0,1,1,1,0],
      [1,1,1,1,1],
      [1,0,1,0,1],
      [1,1,1,1,1]
    ]
  },

  {
    name: "Mushroom",
    size: 5,
    answer: [
      [0,1,1,1,0],
      [1,1,1,1,1],
      [1,1,1,1,1],
      [0,0,1,0,0],
      [0,0,1,0,0]
    ]
  }
]
let puzzles10 = [
  {
    name: "Cat",
    size: 10,
    answer: [
      [0,1,0,0,0,0,0,0,1,0],
      [0,1,1,0,0,0,0,1,1,0],
      [0,1,1,1,1,1,1,1,1,0],
      [1,1,0,1,1,1,1,0,1,1],
      [1,1,0,1,1,1,1,0,1,1],
      [1,1,1,1,0,0,1,1,1,1],
      [0,1,1,0,0,0,0,1,1,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,0,0,1,1,0,0,0,0]
    ]
  },

  {
    name: "Fish",
    size: 10,
    answer: [
      [0,0,0,1,0,0,0,0,0,0],
      [0,0,1,1,1,1,0,0,0,0],
      [0,1,1,1,1,1,0,0,0,1],
      [1,1,0,0,1,1,1,0,1,1],
      [1,1,0,0,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,0,1,1],
      [0,1,1,1,1,1,1,0,0,1],
      [0,0,1,1,1,0,0,0,0,0],
      [0,0,0,1,1,0,0,0,0,0]
    ]
  },
  
  {
    name: "Flower",
    size: 10,
    answer: [
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,1,1,1,0,0,1,1,1,0],
      [0,1,1,0,0,0,0,1,1,0],
      [0,1,1,1,0,0,1,1,1,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,0,0,0],
      [0,0,0,0,1,1,0,0,0,0],
      [0,0,1,1,1,1,1,1,0,0],
      [0,0,0,1,1,1,1,0,0,0]
    ]
  }
]
let puzzles15 = [
  {
    name: "Butterfly",
    size: 15,
    answer:[
      [0,0,0,1,1,1,0,0,0,1,1,1,0,0,0],
      [0,0,0,1,0,1,0,0,0,1,0,1,0,0,0],
      [0,0,0,0,0,1,1,0,1,1,0,0,0,0,0],
      [0,0,1,1,1,0,1,0,1,0,1,1,1,0,0],
      [0,1,1,1,1,1,0,0,0,1,1,1,1,1,0],
      [0,1,1,0,0,1,1,0,1,1,0,0,1,1,0],
      [0,1,1,1,0,0,1,1,1,0,0,1,1,1,0],
      [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
      [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
      [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
      [0,0,0,1,1,0,1,1,1,0,1,1,0,0,0],
      [0,0,0,1,1,1,1,0,1,1,1,1,0,0,0],
      [0,0,0,0,1,1,0,0,0,1,1,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    ]
  },

  {
    name: "Rocket",
    size: 15,
    answer: [
      [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],
      [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
      [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
      [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
      [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
      [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
      [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
      [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
      [0,1,1,0,1,1,1,1,1,1,1,0,1,0,0],
      [0,1,1,0,0,1,1,1,1,1,0,0,1,1,0],
      [0,0,1,0,0,1,1,1,1,1,0,0,1,0,0],
      [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]
    ]
  },

  {
    name: "Ghost",
    size: 15,
    answer: [
      [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
      [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
      [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
      [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
      [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,0,1,1,1,0,1,1,1,1,1],
      [1,1,1,1,1,0,1,1,1,0,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1,1,0,0,1,1,1,0,1,1,1,0,0,1,1],
      [1,0,0,0,0,1,0,0,0,1,0,0,0,0,1],
      [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    ]
  }
]

function setup() {
  createCanvas(700, 700);
  let canvas = createCanvas(700,700)
  canvas.elt.oncontextmenu=function(){
    return false
  }
  textAlign(CENTER,CENTER)
}

function draw() {
  if(gameState == "menu"){
    drawMenu()
  }
  if (gameState=="puzzleSelect"){
    drawPuzzleSelect()
  }
  if(gameState == "playing"){
    background(240)
    drawGrid()
    drawClues()
    
    fill(0)
    textSize(16)
    text("Press M to return to menu",width/2,30)
  }
  if (gameState == "win"){
    drawWinScreen()
  }
  if (gameState=="instructions"){
    drawInstructions()
  }
}

function drawMenu(){
  background(240)
  fill(0)
  textSize(40)
  text("NONOGRAM",width/2,80)
  textSize(20)
  text("Choose a puzzle size",width/2,130)
  fill(180,220,180)
  rect(200,160,300,55)
  fill(0)
  textSize(22)
  text("Demo Puzzles",width/2,190)
  fill(180,200,240)
  rect(200,230,300,55)
  fill(0)
  text("5x5 Puzzles", width/2,260)
  fill(240,210,160)
  rect(200,300,300,55)
  fill(0)
  text("10x10 Puzzles",width/2,330)
  fill(220,180,220)
  rect(200,370,300,55)
  fill(0)
  text("15x15 Puzzles",width/2,400)
  fill(200,200,200)
  rect(200,440,300,55)
  fill(0)
  text("Instructions",width/2,470)
}

function drawGrid(){
  for (let row = 0; row<gridSize;row++){
    for(let col=0;col<gridSize;col++){
    let x= gridX+col*cellSize
    let y= gridY+row*cellSize
      if (playerBoard[row][col]==1){
        fill(0)
      } else {
        fill(255)
      }
    stroke(50)
    rect(x,y,cellSize,cellSize)
      if (xBoard[row][col]==1){
        stroke(200,0,0)
        strokeWeight(2)
        line(x+5,y+5,x+cellSize-5,y+cellSize-5)
        line(x+cellSize-5,y+5,x+5,y+cellSize-5)
        strokeWeight(1)
      }
  }
  }
}

function createBoard (){
  playerBoard = []
  xBoard = []
  for(let row=0; row< gridSize; row++){
    playerBoard[row] = []
    xBoard[row]=[]
    for (let col=0;col<gridSize;col++){
      playerBoard[row][col]=0
      xBoard[row][col]=0
    }
  }
}

function mousePressed(){
  if (gameState=="menu"){
    handleMenuClick()
    return
  }
  if (gameState=="puzzleSelect"){
    handlePuzzleSelectClick()
    return
  }
  if (gameState=="win"){
    handleWinClick()
    return
  }
  if(gameState=="instructions"){
    handleInstructionsClick()
    return
  }
  if (gameState=="playing"){ 
    for (let row=0;row<gridSize;row++){
      for(let col=0;col<gridSize;col++){
        let x=gridX+col*cellSize
        let y=gridY+row*cellSize
        if (mouseX>x&&mouseX<x+cellSize&&mouseY>y&&mouseY<y+cellSize){
          if(mouseButton.left){
            playerBoard[row][col]=1-playerBoard[row][col]
            xBoard[row][col]=0
          }
          else if (mouseButton.right){
            xBoard[row][col]=1-xBoard[row][col]
            playerBoard[row][col]=0
          }
          if (checkWin()){
            gameState = "win"
          }
          return
        }
      }
    }
  }
}

function calculateClues(line){
  let clues = []
  let count = 0
  for (let i=0;i<line.length;i++){
    if (line[i]==1){
      count++
    } else {
      if (count > 0){
        clues.push(count)
        count = 0
      }
    }
  }
  if (count > 0){
    clues.push(count)
  }
  return clues
}

function createClues(){
  rowClues = []
  colClues = []
  for (let row = 0;row<gridSize;row++){
    rowClues.push(calculateClues(puzzleAnswer[row]))
  }
  for (let col=0;col<gridSize;col++){
    let column = []
  for (let row = 0;row<gridSize;row++){
    column.push(puzzleAnswer[row][col])
  }
  colClues.push(calculateClues(column))
}
}

function loadPuzzle(puzzleNumber, puzzleList){
  let puzzle = puzzleList[puzzleNumber]
  gridSize = puzzle.size
  puzzleAnswer = puzzle.answer
  createBoard()
  createClues()
  setGridSize()
  gameWon = false
  currentPuzzle = puzzleNumber
}

function drawClues(){
  fill(0)
  noStroke()
  textSize(18)
  textAlign(RIGHT,CENTER)
  for(let row = 0; row<gridSize;row++){
    let y = gridY+row*cellSize+cellSize/2
    let clues = rowClues[row].join(" ")
    text(clues,gridX-10,y)
  }
  textAlign(CENTER,BOTTOM)
  for(let col=0;col<gridSize;col++){
    let x = gridX+col*cellSize+cellSize/2
    let clues = colClues[col].join("\n")
    text(clues, x, gridY-10)
  }
}

function checkWin(){
  for (let row = 0;row<gridSize; row++){
    for (let col=0;col<gridSize;col++){
      if (playerBoard[row][col]!=puzzleAnswer[row][col]){
        return false
      }
    }
  }
  return true
}

function drawWinMessage(){
  if (gameWon == true){
    fill(0,150,0)
    textSize(30)
    textAlign(CENTER,CENTER)
    text("YOU WIN!",width/2,150)
  }
}

function setGridSize(){
  if (gridSize == 15){
    cellSize=24
    gridY = 250
  } else {
    cellSize = 30
    gridY = 300
  }
  gridX = (width-gridSize*cellSize)/2
}

function handleMenuClick(){
  if (mouseX>200&&mouseX<500&&mouseY>160&&mouseY<215){
    selectedPuzzleList=demoPuzzles
    gameState = "puzzleSelect"
  }
  if(mouseX>200&&mouseX<500&&mouseY>230&&mouseY<285){
    selectedPuzzleList=puzzles5
    gameState="puzzleSelect"
  }
  if (mouseX>200&&mouseX<500&&mouseY>300&&mouseY<355){
    selectedPuzzleList=puzzles10
    gameState="puzzleSelect"
  }
  if (mouseX>200&&mouseX<500&&mouseY>370&&mouseY<425){
    selectedPuzzleList=puzzles15
    gameState="puzzleSelect"
  }
  if (mouseX>200&&mouseX<500&&mouseY>440&&mouseY<495){
    gameState="instructions"
  }
}

function keyPressed(){
  if (key == "m" || key == "M"){
    gameState = "menu"
  }
}

function drawPuzzleSelect(){
  background(240)
  fill(0)
  textSize(36)
  text("Choose Your Puzzle",width/2,100)
  textSize(20)
  for(let i=0;i<selectedPuzzleList.length;i++){
    fill(180,200,240)
    rect(200,180+i*80,300,60)
    fill(0)
    text(selectedPuzzleList[i].name,width/2,210+i*80)
  }
  fill(200,200,200)
  rect(200,500,300,60)
  fill(0)
  text("Back to Main Menu",width/2,530)
}

function handlePuzzleSelectClick(){
  if (mouseX>200&&mouseX<500&&mouseY>500&&mouseY<560){
    gameState = "menu"
    return
  }
  for (let i=0;i<selectedPuzzleList.length;i++){
    let buttonY=180+i*80
    if (mouseX>200&&mouseX<500&&mouseY>buttonY&&mouseY<buttonY+60){
      loadPuzzle(i, selectedPuzzleList)
      gameState= "playing"
    }
  }
}

function drawWinScreen(){
  background(240)
  fill(0)
  textSize(40)
  text("YOU WIN!", width/2,140)
  textSize(22)
  text("Congratulations!",width/2,200)
  fill(180,220,180)
  rect(200,280,300,60)
  fill(0)
  textSize(22)
  text("Play Again",width/2,310)
  fill(180,200,240)
  rect(200,370,300,60)
  fill(0)
  text("Choose Another Puzzle",width/2,400)
  fill(220,180,220)
  rect(200,460,300,60)
  fill(0)
  text("Main Menu",width/2,490)
}

function handleWinClick(){
  if (mouseX>200&&mouseX<500&&mouseY>280&&mouseY<340){
    loadPuzzle(currentPuzzle,selectedPuzzleList)
    gameState="playing"
  }
  if (mouseX>200&&mouseX<500&&mouseY>370&&mouseY<430){
    gameState="puzzleSelect"
  }
  if (mouseX>200&&mouseX<500&&mouseY>460&&mouseY<520){
    gameState="menu"
  }
}

function contextMenu(){
  return false
}

function drawInstructions(){
  background(240)
  fill(0)
  textSize(35)
  text("HOW TO PLAY",width/2,55)
  textSize(17)
  text("The numbers tell you how many squares to fill.",width/2,105)
  text("Each number represents a group of filled squares.",width/2,140)
  text("Leave at least one empty square between groups.",width/2,175)
  textSize(20)
  text("Example:",width/2,230)
  let example = [1,1,0,1,0]
  let startX=225
  let startY=250
  let size = 40
  for (let i=0;i<example.length;i++){
    if(example[i]==1){
      fill(0)
    } else {
      fill(255)
    }
    stroke(0)
    rect(startX+i*size,startY,size,size)
  }
  noStroke()
  fill(0)
  textSize(18)
  text("Clue: 2, 1",width/2,325)
  textSize(16)
  text("Two filled squares, then one filled square.",width/2,355)
  text("LEFT CLICK: Fill in a square.", width/2,405)
  text("RIGHT CLICK: Place an X on an empty square.",width/2,435)
  text("Complete the puzzle to win!",width/2,470)
  fill(180,220,180)
  rect(200,500,300,45)
  fill(0)
  textSize(22)
  text("Back to Menu",width/2,525)
}

function handleInstructionsClick(){
  if(mouseX>200&&mouseX<500&&mouseY>500&&mouseY<545){
    gameState="menu"
  }
}