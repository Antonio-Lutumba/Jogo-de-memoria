const cards = [
  "card1.png", "card2.png", "card3.png",
  "card4.png", "card5.png", "card6.png"
];

let gameBoard = document.getElementById("gameBoard");
let selectedCards = [];
let matchedCards = [];

function createCard(image) {
  const card = document.createElement("div");
  card.classList.add("card");

  const inner = document.createElement("div");
  inner.classList.add("card-inner");

  const front = document.createElement("div");
  front.classList.add("card-front");
  const frontImg = document.createElement("img");
  frontImg.src = `img/${image}`;
  front.appendChild(frontImg);

  const back = document.createElement("div");
  back.classList.add("card-back");
  const backImg = document.createElement("img");
  backImg.src = "img/back.png";
  back.appendChild(backImg);

  inner.appendChild(front);
  inner.appendChild(back);
  card.appendChild(inner);

  card.dataset.image = image;

  card.addEventListener("click", () => {
    if (
      selectedCards.length < 2 &&
      !card.classList.contains("flipped") &&
      !matchedCards.includes(card)
    ) {
      card.classList.add("flipped");
      selectedCards.push(card);

      if (selectedCards.length === 2) {
        setTimeout(checkMatch, 800);
      }
    }
  });

  return card;
}

function checkMatch() {
  const [card1, card2] = selectedCards;
  if (card1.dataset.image === card2.dataset.image) {
    matchedCards.push(card1, card2);
  } else {
    card1.classList.remove("flipped");
    card2.classList.remove("flipped");
  }
  selectedCards = [];
}

function startGame() {
  const duplicated = [...cards, ...cards];
  const shuffled = duplicated.sort(() => 0.5 - Math.random());

  shuffled.forEach((img) => {
    const card = createCard(img);
    gameBoard.appendChild(card);
  });
}

startGame();
