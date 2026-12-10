
function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let loginMessage = document.getElementById("loginMessage");

    if (username === "admin" && password === "1234") {

        loginMessage.innerHTML = "Login successful! Welcome to The Spice Garden.";

        loginMessage.innerHTML +=
            '<br><br><a href="home.html">Click here to continue</a>';

    }
    else {

        loginMessage.innerHTML = "Invalid username or password.";

    }

}

let cart = [];

let total = 0;

function addToCart(foodName, price) {

    let item = {
        name: foodName,
        price: price
    };

    cart.push(item);

    displayCart();

}

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    let totalAmount = document.getElementById("totalAmount");

    let output = "";

    total = 0;

    for (let i = 0; i < cart.length; i++) {

        output += "<p>";

        output += cart[i].name + " - ₹" + cart[i].price;

        output += ' <button onclick="removeItem(' + i + ')">Remove</button>';

        output += "</p>";

        total = total + cart[i].price;

    }

    if (cart.length === 0) {

        output = "<p>Your cart is empty.</p>";

    }

    cartItems.innerHTML = output;

    totalAmount.innerHTML = total;

}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}

function placeOrder() {

    let orderMessage = document.getElementById("orderMessage");

    if (cart.length === 0) {

        orderMessage.innerHTML = "Please add food items to your cart.";

    }
    else {

        orderMessage.innerHTML =
            "Your order has been placed successfully! Total: ₹" + total;

        cart = [];

        displayCart();

    }

}

function showCategory(category) {

    let foods = document.getElementsByClassName("food-card");

    for (let i = 0; i < foods.length; i++) {
        
        if (category === "all") {

            foods[i].style.display = "block";

        }

        else if (foods[i].getAttribute("data-category") === category) {

            foods[i].style.display = "block";

        }
        else {

            foods[i].style.display = "none";

        }

    }

}

function sendMessage() {

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let subject = document.getElementById("subject").value;

    let message = document.getElementById("message").value;

    let contactMessage = document.getElementById("contactMessage");

    if (name === "" || email === "" || subject === "" || message === "") {

        contactMessage.innerHTML = "Please fill all the fields.";

    }
    else {

        contactMessage.innerHTML =
            "Thank you " + name + "! Your message has been submitted.";

        document.getElementById("name").value = "";

        document.getElementById("email").value = "";

        document.getElementById("subject").value = "";

        document.getElementById("message").value = "";

    }

}