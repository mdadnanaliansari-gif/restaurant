
// Food Data

const foods = [

    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },

    {
        id: 2,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 399,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },

    {
        id: 3,
        name: "Cheese Burger",
        category: "Burger",
        price: 149,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },

    {
        id: 4,
        name: "Veg Burger",
        category: "Burger",
        price: 119,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
    },

    {
        id: 5,
        name: "Cold Coffee",
        category: "Drinks",
        price: 99,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },

    {
        id: 6,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 199,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    }

];


// Cart Array

let cart = [];


// Display Food Items

function displayFoods(foodList) {

    const container =
        document.getElementById("food-container");

    container.innerHTML = "";

    if (foodList.length === 0) {
        container.innerHTML = "<p>No food found!</p>";
        return;
    }

    foodList.forEach(food => {

        container.innerHTML += `

            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <h3>${food.name}</h3>

                <p>₹${food.price}</p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>

        `;

    });

}


// Add to Cart

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem =
        cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    updateCart();

}


// Update Cart

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const totalPrice =
        document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <span>${item.name}</span>

                <span>₹${item.price}</span>

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

                <button onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>

        `;

    });

    cartCount.innerText = count;

    totalPrice.innerText = total;

}


// Change Quantity

function changeQuantity(id, change) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        updateCart();

    }

}


// Remove Item

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// Search Food

document.getElementById("search")
.addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const filteredFoods = foods.filter(food =>

        food.name.toLowerCase().includes(searchValue)

    );

    displayFoods(filteredFoods);

});


// Category Filtering

document.querySelectorAll(".category-btn")
.forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".category-btn")
        .forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.category;

        const filteredFoods = category === "All"
            ? foods
            : foods.filter(food =>
                food.category === category
            );

        displayFoods(filteredFoods);

    });

});


// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

    } else {

        alert("Thank you! Your order has been placed.");

        cart = [];

        updateCart();

    }

}


// Load Food Items

displayFoods(foods);

updateCart();
