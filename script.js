// Product prices (in dollars)
const prices = {
  baskets: 100,
  socks: 20,
  bag: 50,
};

// State
let quantities = { baskets: 0, socks: 0, bag: 0 };
let liked = { baskets: false, socks: false, bag: false };

// DOM references
const totalEl = document.querySelector(".total");
const cardBodies = document.querySelectorAll(".list-products > .card-body");

// Map each card to its product key
const productKeys = ["baskets", "socks", "bag"];

function updateTotal() {
  let total = 0;
  productKeys.forEach((key) => {
    total += quantities[key] * prices[key];
  });
  totalEl.textContent = total + " $";
}

function setupCard(cardBody, key) {
  const plusBtn = cardBody.querySelector(".fa-plus-circle");
  const minusBtn = cardBody.querySelector(".fa-minus-circle");
  const quantityEl = cardBody.querySelector(".quantity");
  const trashBtn = cardBody.querySelector(".fa-trash-alt");
  const heartBtn = cardBody.querySelector(".fa-heart");

  // Plus button
  plusBtn.addEventListener("click", () => {
    quantities[key]++;
    quantityEl.textContent = quantities[key];
    updateTotal();
  });

  // Minus button
  minusBtn.addEventListener("click", () => {
    if (quantities[key] > 0) {
      quantities[key]--;
      quantityEl.textContent = quantities[key];
      updateTotal();
    }
  });

  // Trash / delete button
  trashBtn.addEventListener("click", () => {
    quantities[key] = 0;
    cardBody.style.display = "none";
    updateTotal();
  });

  // Heart / like button
  heartBtn.addEventListener("click", () => {
    liked[key] = !liked[key];
    heartBtn.style.color = liked[key] ? "#e74c3c" : "black";
  });
}

// Initialize all cards
cardBodies.forEach((cardBody, index) => {
  setupCard(cardBody, productKeys[index]);
});

// Initial total
updateTotal();
