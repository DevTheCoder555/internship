// ===============================
// ELEMENTS
// ===============================

const cartContainer = document.getElementById("cartContainer");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");

// ===============================
// GET CART
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update Cart Count
cartCount.innerText = cart.length;

// ===============================
// DISPLAY CART
// ===============================

displayCart();

// ===============================
// DISPLAY FUNCTION
// ===============================

function displayCart() {

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div style="text-align:center;padding:80px;">
                <h1>Your Cart is Empty 🛒</h1>
                <br>
                <a href="index.html">
                    <button>Continue Shopping</button>
                </a>
            </div>
        `;

        totalPrice.innerText = "0";
        return;
    }

    let total = 0;

    cart.forEach((product, index) => {

        total += Math.round(product.price * 85);

        // =======================
        // CARD
        // =======================

        const card = document.createElement("div");
        card.className = "cart-item";

        // IMAGE

        const image = document.createElement("img");
        image.src = product.thumbnail;

        // INFO

        const info = document.createElement("div");
        info.className = "cart-info";

        const title = document.createElement("h2");
        title.innerText = product.title;

        const brand = document.createElement("p");
        brand.innerHTML = "<strong>Brand:</strong> " + product.brand;

        const category = document.createElement("p");
        category.innerHTML = "<strong>Category:</strong> " + product.category;

        const price = document.createElement("h3");
        price.className = "price";
        price.innerText = "₹ " + Math.round(product.price * 85);

        // REMOVE BUTTON

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-btn";
        removeBtn.innerText = "Remove";

        removeBtn.addEventListener("click", () => {

            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            cartCount.innerText = cart.length;

            displayCart();

        });

        info.append(
            title,
            brand,
            category,
            price,
            removeBtn
        );

        card.append(
            image,
            info
        );

        cartContainer.append(card);

    });

    totalPrice.innerText = total;

}

// ===============================
// CHECKOUT
// ===============================

checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert("🎉 Order Placed Successfully!");

    cart = [];

    localStorage.setItem("cart", JSON.stringify(cart));

    cartCount.innerText = 0;

    displayCart();

});