//================================
//Step 1 Create our lists
//================================

let burgerNames = [
"Classic Burger",
"Cheeseburger",
"Bacon Burger",
"Veggie Burger"
];

let burgerPrices = [7.00, 8.00, 9.00, 7.00];

let toppingNames = [
"Cheese",
"Bacon",
"Lettuce",
"Tomato",
"Pickles",
"Jalapeños"
];

let toppingPrices = [1, 2, 0.50, 0.50, 0.50, 0.50];

let selectedToppings = [];

// Step 2: Get the Burger
// List Indexes

function buildOrder() {
let burgerName = document.getElementById("burger").value;
let index = burgerNames.indexOf(burgerName);
let burgerPrice = burgerPrices[index];
let toppingTotal = 0;

selectedToppings = [];

// Step 3: Get the Toppings
// Loops

let boxes = document.querySelectorAll(".topping");

for (let i = 0; i < boxes.length; i++) {
if (boxes[i].checked) {
let topping = boxes[i].value;
let position = toppingNames.indexOf(topping);

if (position !== -1) {
selectedToppings.push(topping);
toppingTotal += toppingPrices[position];
}
}
}

// Step 4: Calculate the Total

let total = calculateTotal(burgerPrice, toppingTotal);

document.getElementById("total").textContent =
"Total: $" + total.toFixed(2);

// Step 5: Display the Order

let output = "<h3>" + burgerName + "</h3>";

output += "<p>Burger: $" + burgerPrice.toFixed(2) + "</p>";

for (let i = 0; i < selectedToppings.length; i++) {
output += "<p>" + selectedToppings[i] + "</p>";
}

// Step 6: Display the Message

let message = getMessage(total);

output += "<p>" + message + "</p>";

document.getElementById("orderOutput").innerHTML = output;
}

// Calculate Price

function calculateTotal(burgerPrice, toppingTotal) {
return burgerPrice + toppingTotal;
}

// Display a message based on the price

function getMessage(total) {
if (total < 7) {
return "A tasty choice at a great price!";
} else if (total < 10) {
return "That sounds like a delicious burger!";
} else {
return "A big burger feast. Enjoy!";
}
}
