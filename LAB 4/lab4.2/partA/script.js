
var cart = [];

// Add an item to the cart
function addItem(name, price) {
    cart.push({ name: name, price: price });
    updateCart();
}

// Remove an item from the cart
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Calculate the total price of all items in the cart
function calculateTotal() {
    var total = 0;
    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].price;
    }
    return total;
}

// Show the cart list and the total
function updateCart() {
    var list = document.getElementById("cart-items");
    list.innerHTML = "";

    for (var i = 0; i < cart.length; i++) {
        var li = document.createElement("li");
        li.innerHTML = cart[i].name + " - RM " + cart[i].price +
            " <button onclick='removeItem(" + i + ")'>Remove</button>";
        list.appendChild(li);
    }

    document.getElementById("total").textContent = calculateTotal();
}

// Checkout: show the total
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
    } else {
        alert("Total price: RM " + calculateTotal());
    }
}