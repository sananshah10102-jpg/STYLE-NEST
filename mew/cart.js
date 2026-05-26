// ===== CART STORAGE =====
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ===== ADD TO CART =====
function addToCart(name, price, image) {

    let cart = getCart();

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            qty: 1
        });
    }

    saveCart(cart);
    updateCartCount();
    alert(name + " added to cart");
}

// ===== REMOVE ITEM =====
function removeItem(index) {
    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    updateCartCount();

    // reload pages if function exists
    if (typeof loadCart === "function") loadCart();
    if (typeof loadCheckout === "function") loadCheckout();
}

// ===== CART COUNT =====
function updateCartCount() {
    let cart = getCart();

    let count = cart.reduce((sum, item) => sum + item.qty, 0);

    let el = document.getElementById("cartCount");
    if (el) el.innerText = count;
}

// run on page load
updateCartCount();


function animateToCart(button){

    const cart = document.getElementById("cartIcon");

    if(!cart) return;

    const circle = document.createElement("div");

    circle.classList.add("fly-cart");

    let count = parseInt(document.getElementById("cartCount").innerText) || 0;

    circle.innerText = count + 1;

    document.body.appendChild(circle);

    const btnRect = button.getBoundingClientRect();
    circle.style.left = btnRect.left + "px";
    circle.style.top = btnRect.top + "px";

    const cartRect = cart.getBoundingClientRect();

    setTimeout(() => {
    circle.style.transition = "all 1.8s cubic-bezier(0.25, 1, 0.5, 1)";
    circle.style.left = cartRect.left + "px";
    circle.style.top = cartRect.top + "px";
    circle.style.transform = "scale(0.6)";
    circle.style.opacity = "0.2";
}, 100);

    setTimeout(() => {
        circle.remove();
    }, 1000);
}