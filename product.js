// ===============================
// GET ELEMENTS
// ===============================

const productDetails = document.getElementById("productDetails");
const cartCount = document.getElementById("cartCount");

// ===============================
// GET DATA FROM LOCAL STORAGE
// ===============================

let product = JSON.parse(localStorage.getItem("selectedProduct"));

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update Cart Count
cartCount.innerText = cart.length;

// ===============================
// CHECK IF PRODUCT EXISTS
// ===============================

if (!product) {

    productDetails.innerHTML = `
        <div style="text-align:center; margin-top:100px;">
            <h1>No Product Selected</h1>
            <br>
            <a href="index.html">
                <button>Go Back</button>
            </a>
        </div>
    `;

} else {

    displayProduct(product);

}

// ===============================
// DISPLAY PRODUCT
// ===============================

function displayProduct(product) {

    productDetails.innerHTML = "";

    const card = document.createElement("div");
    card.className = "details-card";

    // LEFT SIDE (IMAGE)

    const image = document.createElement("img");
    image.src = product.thumbnail;
    image.alt = product.title;

    // RIGHT SIDE

    const info = document.createElement("div");
    info.className = "info";

    const title = document.createElement("h1");
    title.innerText = product.title;

    const price = document.createElement("h2");
    price.innerText = "₹ " + Math.round(product.price * 85);

    const brand = document.createElement("p");
    brand.innerHTML = "<strong>Brand:</strong> " + product.brand;

    const category = document.createElement("p");
    category.innerHTML = "<strong>Category:</strong> " + product.category;

    const rating = document.createElement("p");
    rating.innerHTML = "<strong>Rating:</strong> ⭐ " + product.rating;

    const stock = document.createElement("p");
    stock.innerHTML = "<strong>Stock:</strong> " + product.stock;

    const discount = document.createElement("p");
    discount.innerHTML =
        "<strong>Discount:</strong> " +
        product.discountPercentage +
        "%";

    const description = document.createElement("p");
    description.innerHTML =
        "<strong>Description:</strong><br><br>" +
        product.description;

    // BUTTONS

    const addBtn = document.createElement("button");
    addBtn.innerText = "🛒 Add To Cart";

    const backBtn = document.createElement("button");
    backBtn.innerText = "⬅ Back";
    backBtn.style.marginLeft = "15px";
    backBtn.style.background = "#2874f0";

    // ==========================
    // ADD TO CART
    // ==========================

    addBtn.addEventListener("click", () => {

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        cartCount.innerText = cart.length;

        alert(product.title + " added to cart!");

    });

    // ==========================
    // BACK BUTTON
    // ==========================

    backBtn.addEventListener("click", () => {

        window.location.href = "index.html";

    });

    // APPEND

    info.append(
        title,
        price,
        brand,
        category,
        rating,
        stock,
        discount,
        description,
        addBtn,
        backBtn
    );

    card.append(image, info);

    productDetails.append(card);

}