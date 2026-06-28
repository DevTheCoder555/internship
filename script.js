// ===============================
// ELEMENTS
// ===============================

const container = document.getElementById("container");
const search = document.getElementById("search");
const cartCount = document.getElementById("cartCount");

// ===============================
// VARIABLES
// ===============================

let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count on page load
cartCount.innerText = cart.length;

// ===============================
// FETCH PRODUCTS
// ===============================

async function fetchProducts() {

    try {

        const response = await fetch("https://dummyjson.com/products");

        const data = await response.json();

        allProducts = data.products;

        displayProducts(allProducts);

    }

    catch (error) {

        console.log("Error:", error);

    }

}

fetchProducts();

// ===============================
// DISPLAY PRODUCTS
// ===============================

function displayProducts(products) {

    container.innerHTML = "";

    products.forEach((product) => {

        // Card
        const card = document.createElement("div");
        card.className = "card";

        // Image
        const image = document.createElement("img");
        image.src = product.thumbnail;

        // Title
        const title = document.createElement("h2");
        title.innerText = product.title;

        // Description
        const description = document.createElement("p");
        description.innerText = product.description;

        // Bottom Section
        const bottom = document.createElement("div");
        bottom.className = "bottom";

        // Price
        const price = document.createElement("h3");
        price.className = "price";
        price.innerText = "₹ " + Math.round(product.price * 85);

        // Button
        const button = document.createElement("button");
        button.innerText = "Add To Cart";

        // ==========================
        // ADD TO CART
        // ==========================

        button.addEventListener("click", (e) => {

            // Stop opening product page
            e.stopPropagation();

            cart.push(product);

            localStorage.setItem("cart", JSON.stringify(cart));

            cartCount.innerText = cart.length;

            alert(product.title + " added to cart!");

        });

        bottom.append(price, button);

        card.append(image, title, description, bottom);

        // ==========================
        // OPEN PRODUCT PAGE
        // ==========================

        card.addEventListener("click", () => {

            localStorage.setItem(
                "selectedProduct",
                JSON.stringify(product)
            );

            window.location.href = "product.html";

        });

        container.append(card);

    });

}

// ===============================
// SEARCH
// ===============================

search.addEventListener("input", function () {

    const value = search.value.toLowerCase();

    const filteredProducts = allProducts.filter((product) => {

        return (
            product.title.toLowerCase().includes(value) ||
            product.category.toLowerCase().includes(value) ||
            product.brand.toLowerCase().includes(value)
        );

    });

    displayProducts(filteredProducts);

});