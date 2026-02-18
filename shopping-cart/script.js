let plusButtons = document.querySelectorAll(".plus");
let minusButtons = document.querySelectorAll(".minus");
let deleteButtons = document.querySelectorAll(".delete");
let likeButtons = document.querySelectorAll(".like");

function updateTotal() {
  let items = document.querySelectorAll(".item");
  let total = 0;

  items.forEach(function(item) {
    let price = parseInt(item.querySelector(".price").innerText);
    let quantity = parseInt(item.querySelector(".quantity").innerText);
    total += price * quantity;
  });

  document.getElementById("total").innerText = total;
}

// PLUS BUTTON
plusButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    let quantitySpan = this.parentElement.querySelector(".quantity");
    quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
    updateTotal();
  });
});

// MINUS BUTTON
minusButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    let quantitySpan = this.parentElement.querySelector(".quantity");
    let currentQuantity = parseInt(quantitySpan.innerText);

    if (currentQuantity > 1) {
      quantitySpan.innerText = currentQuantity - 1;
      updateTotal();
    }
  });
});

// DELETE BUTTON
deleteButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    this.parentElement.remove();
    updateTotal();
  });
});

// LIKE BUTTON
likeButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    this.classList.toggle("liked");
  });
});