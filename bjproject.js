let player = {
  name: "Muze",
  chips: 950
}
let sum = 0 
let cards = []
hasBlackjack = false
isAlive = false
message = ""

let cardsEl = document.getElementById("cards-el")
let sumEl = document.getElementById("sum-el")
let messageEl = document.getElementById("message-el")
let playerEl = document.getElementById("player-el")

playerEl.textContent = player.name + ": $" + player.chips
function startGame() {
  isAlive = true
  let firstCard = getRandomCard()
  let secondCard = getRandomCard()
  cards = [firstCard , secondCard]
  sum = firstCard + secondCard
  
  renderGame()
}

function getRandomCard() {
  let randomCard = Math.floor(Math.random() * 13) + 1 
  if (randomCard > 10) {
    return 10
  }
  if (randomCard === 1) {
    return 11
  }
  else {
    return randomCard
  }
}

function renderGame() {
  cardsEl.textContent = "Cards: " 
  for (let i = 0; i < cards.length; i++) {
    cardsEl.textContent += cards[i] + " "
  }
  
  
  sumEl.textContent = "Sum: " + sum 
  if (sum < 21 ) {
    message = "Do you want to draw another card ?"
  }
  else if (sum === 21) {
    message = "You've won!!! Blackjck"
    hasBlackjack = true
  }
  else {
    message = "You're out of the game"
    isAlive = false
  }
  
  messageEl.textContent = message
  
  
}

function newCard() {
  if (hasBlackjack === false && isAlive === true){
  card = getRandomCard()
  cards.push(card)
  sum += card
  renderGame()}
}