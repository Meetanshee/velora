/* =====================================================
   VELORA SHOP
===================================================== */


/* =====================================================
   PRODUCT DATA
===================================================== */

const products = [

    {
        id: "500ml",
        name: "Velora 500 ml",
        size: "500 ml",
        bottlesPerBunch: 20,
        pricePerBunch: 140,
        moq: 400,
        image: "/images/500ml.png"
    },

    {
        id: "1l",
        name: "Velora 1 L",
        size: "1 L",
        bottlesPerBunch: 12,
        pricePerBunch: 144,
        moq: 200,
        image: "/images/1l.png"
    },

    {
        id: "2l",
        name: "Velora 2 L",
        size: "2 L",
        bottlesPerBunch: 12,
        pricePerBunch: 216,
        moq: 216,
        image: "/images/2l.png"
    },

    {
        id: "5l",
        name: "Velora 5 L",
        size: "5 L",
        bottlesPerBunch: 6,
        pricePerBunch: 240,
        moq: 100,
        image: "/images/5l.png"
    }

];


/* =====================================================
   STATE
===================================================== */

let cart = JSON.parse(
    localStorage.getItem("veloraCart")
) || [];


/*
    Current user type.

    For now we are using "individual"
    as demo.

    Later this will come from
    logged-in user's account data.
*/

let currentUserType =
    localStorage.getItem("veloraUserType")
    || "individual";


let selectedBottleDesign = "round";


/* =====================================================
   DOM ELEMENTS
===================================================== */

const productGrid =
    document.getElementById("productGrid");

const cartDrawer =
    document.getElementById("cartDrawer");

const cartOverlay =
    document.getElementById("cartOverlay");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartBunchTotal =
    document.getElementById("cartBunchTotal");

const cartBottleTotal =
    document.getElementById("cartBottleTotal");

const cartGrandTotal =
    document.getElementById("cartGrandTotal");

const pageBottleCount =
    document.getElementById("pageBottleCount");

const pageBunchCount =
    document.getElementById("pageBunchCount");

const pageCartTotal =
    document.getElementById("pageCartTotal");

const designSection =
    document.getElementById("designSection");

const orderModal =
    document.getElementById("orderModal");

const modalSummary =
    document.getElementById("modalSummary");

const modalDesign =
    document.getElementById("modalDesign");

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById("toastMessage");


/* =====================================================
   FORMAT MONEY
===================================================== */

function formatMoney(amount) {

    return "₹" + amount.toLocaleString("en-IN");

}


/* =====================================================
   FIND PRODUCT
===================================================== */

function findProduct(productId) {

    return products.find(
        product => product.id === productId
    );

}


/* =====================================================
   SAVE CART
===================================================== */

function saveCart() {

    localStorage.setItem(
        "veloraCart",
        JSON.stringify(cart)
    );

}


/* =====================================================
   CALCULATE CART
===================================================== */

function calculateCart() {

    let totalBunches = 0;

    let totalBottles = 0;

    let totalPrice = 0;


    cart.forEach(item => {

        const product =
            findProduct(item.id);


        if (!product) {
            return;
        }


        totalBunches += item.quantity;


        totalBottles +=
            item.quantity *
            product.bottlesPerBunch;


        totalPrice +=
            item.quantity *
            product.pricePerBunch;

    });


    return {
        totalBunches,
        totalBottles,
        totalPrice
    };

}


/* =====================================================
   RENDER PRODUCTS
===================================================== */

function renderProducts() {

    productGrid.innerHTML = "";


    products.forEach(product => {

        const existingItem =
            cart.find(
                item => item.id === product.id
            );


        const quantity =
            existingItem
                ? existingItem.quantity
                : product.moq;


        const card =
            document.createElement("article");


        card.className =
            "product-card";


        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >

            </div>


            <span class="product-size">
                ${product.size}
            </span>


            <h3>
                ${product.name}
            </h3>


            <p class="bottle-info">
                ${product.bottlesPerBunch}
                bottles / bunch
            </p>


            <div class="price">

                ${formatMoney(product.pricePerBunch)}

                <span>
                    / bunch
                </span>

            </div>


            <p class="moq">

                Minimum order:
                ${product.moq}
                bunches

            </p>


            <span class="quantity-label">
                QUANTITY (BUNCHES)
            </span>


            <div class="quantity-control">

                <button
                    type="button"
                    class="minus-btn"
                    data-id="${product.id}"
                >
                    −
                </button>


                <input
                    type="number"
                    class="product-quantity"
                    data-id="${product.id}"
                    min="${product.moq}"
                    value="${quantity}"
                >


                <button
                    type="button"
                    class="plus-btn"
                    data-id="${product.id}"
                >
                    +
                </button>

            </div>


            <div class="card-total">

                <span>
                    TOTAL
                </span>

                <strong
                    id="total-${product.id}"
                >
                    ${formatMoney(
                        quantity *
                        product.pricePerBunch
                    )}
                </strong>

            </div>


            <button
                type="button"
                class="add-cart"
                data-id="${product.id}"
            >
                Add to Cart
            </button>

        `;


        productGrid.appendChild(card);

    });


    attachProductEvents();

}


/* =====================================================
   PRODUCT EVENTS
===================================================== */

function attachProductEvents() {


    /* PLUS BUTTON */

    document
        .querySelectorAll(".plus-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const productId =
                        button.dataset.id;


                    const product =
                        findProduct(productId);


                    const input =
                        document.querySelector(
                            `.product-quantity[data-id="${productId}"]`
                        );


                    let quantity =
                        Number(input.value);


                    quantity += 1;


                    input.value =
                        quantity;


                    updateProductTotal(
                        productId,
                        quantity
                    );

                }
            );

        });


    /* MINUS BUTTON */

    document
        .querySelectorAll(".minus-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const productId =
                        button.dataset.id;


                    const product =
                        findProduct(productId);


                    const input =
                        document.querySelector(
                            `.product-quantity[data-id="${productId}"]`
                        );


                    let quantity =
                        Number(input.value);


                    if (
                        quantity >
                        product.moq
                    ) {

                        quantity -= 1;

                    }


                    input.value =
                        quantity;


                    updateProductTotal(
                        productId,
                        quantity
                    );

                }
            );

        });


    /* MANUAL INPUT */

    document
        .querySelectorAll(".product-quantity")
        .forEach(input => {

            input.addEventListener(
                "input",
                () => {

                    const productId =
                        input.dataset.id;


                    const product =
                        findProduct(productId);


                    let quantity =
                        Number(input.value);


                    if (
                        !quantity ||
                        quantity < product.moq
                    ) {

                        quantity =
                            product.moq;

                    }


                    input.value =
                        quantity;


                    updateProductTotal(
                        productId,
                        quantity
                    );

                }
            );

        });


    /* ADD TO CART */

    document
        .querySelectorAll(".add-cart")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const productId =
                        button.dataset.id;


                    const product =
                        findProduct(productId);


                    const input =
                        document.querySelector(
                            `.product-quantity[data-id="${productId}"]`
                        );


                    const quantity =
                        Number(input.value);


                    if (
                        quantity <
                        product.moq
                    ) {

                        showToast(
                            `Minimum order is ${product.moq} bunches.`
                        );

                        return;

                    }


                    addToCart(
                        productId,
                        quantity
                    );

                }
            );

        });

}


/* =====================================================
   UPDATE PRODUCT TOTAL
===================================================== */

function updateProductTotal(
    productId,
    quantity
) {

    const product =
        findProduct(productId);


    if (!product) {
        return;
    }


    if (
        quantity <
        product.moq
    ) {

        quantity =
            product.moq;

    }


    const total =
        quantity *
        product.pricePerBunch;


    const totalElement =
        document.getElementById(
            `total-${productId}`
        );


    if (totalElement) {

        totalElement.textContent =
            formatMoney(total);

    }

}


/* =====================================================
   ADD TO CART
===================================================== */

function addToCart(
    productId,
    quantity
) {

    const product =
        findProduct(productId);


    if (!product) {
        return;
    }


    const existingItem =
        cart.find(
            item => item.id === productId
        );


    if (existingItem) {

        existingItem.quantity =
            quantity;

    } else {

        cart.push({
            id: productId,
            quantity: quantity
        });

    }


    saveCart();


    renderCart();


    updateCartSummary();


    showToast(
        `${product.name} added to cart.`
    );

}


/* =====================================================
   REMOVE FROM CART
===================================================== */

function removeFromCart(productId) {

    cart =
        cart.filter(
            item => item.id !== productId
        );


    saveCart();

    renderCart();

    updateCartSummary();

    renderProducts();

}


/* =====================================================
   UPDATE CART ITEM
===================================================== */

function updateCartItem(
    productId,
    quantity
) {

    const product =
        findProduct(productId);


    const item =
        cart.find(
            item => item.id === productId
        );


    if (!product || !item) {
        return;
    }


    quantity =
        Number(quantity);


    if (
        !quantity ||
        quantity < product.moq
    ) {

        quantity =
            product.moq;

    }


    item.quantity =
        quantity;


    saveCart();

    renderCart();

    updateCartSummary();

    renderProducts();

}


/* =====================================================
   RENDER CART
===================================================== */

function renderCart() {

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div class="empty-icon">
                    🛒
                </div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add some Velora bottles
                    to get started.
                </p>

            </div>

        `;


        cartBunchTotal.textContent = "0";

        cartBottleTotal.textContent = "0";

        cartGrandTotal.textContent = "₹0";

        cartCount.textContent = "0";

        return;

    }


    cartItems.innerHTML = "";


    cart.forEach(item => {

        const product =
            findProduct(item.id);


        if (!product) {
            return;
        }


        const cartItem =
            document.createElement("div");


        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <div class="cart-product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >

            </div>


            <div class="cart-item-main">

                <div class="cart-item-top">

                    <h3>
                        ${product.name}
                    </h3>


                    <button
                        type="button"
                        class="remove-item"
                        data-id="${product.id}"
                    >
                        ×
                    </button>

                </div>


                <p class="cart-item-info">

                    ${product.bottlesPerBunch}
                    bottles / bunch

                    &nbsp; • &nbsp;

                    ${item.quantity}
                    bunches

                </p>


                <p class="cart-item-price">

                    ${formatMoney(
                        item.quantity *
                        product.pricePerBunch
                    )}

                </p>


                <div class="cart-quantity">

                    <button
                        type="button"
                        class="cart-minus"
                        data-id="${product.id}"
                    >
                        −
                    </button>


                    <input
                        type="number"
                        min="${product.moq}"
                        value="${item.quantity}"
                        class="cart-qty-input"
                        data-id="${product.id}"
                    >


                    <button
                        type="button"
                        class="cart-plus"
                        data-id="${product.id}"
                    >
                        +
                    </button>

                </div>

            </div>

        `;


        cartItems.appendChild(cartItem);

    });


    attachCartEvents();


    updateCartSummary();

}


/* =====================================================
   CART EVENTS
===================================================== */

function attachCartEvents() {


    /* REMOVE */

    document
        .querySelectorAll(".remove-item")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    removeFromCart(
                        button.dataset.id
                    );

                }
            );

        });


    /* PLUS */

    document
        .querySelectorAll(".cart-plus")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const productId =
                        button.dataset.id;


                    const item =
                        cart.find(
                            item =>
                                item.id === productId
                        );


                    if (!item) {
                        return;
                    }


                    updateCartItem(
                        productId,
                        item.quantity + 1
                    );

                }
            );

        });


    /* MINUS */

    document
        .querySelectorAll(".cart-minus")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const productId =
                        button.dataset.id;


                    const product =
                        findProduct(productId);


                    const item =
                        cart.find(
                            item =>
                                item.id === productId
                        );


                    if (!product || !item) {
                        return;
                    }


                    if (
                        item.quantity >
                        product.moq
                    ) {

                        updateCartItem(
                            productId,
                            item.quantity - 1
                        );

                    }

                }
            );

        });


    /* INPUT */

    document
        .querySelectorAll(".cart-qty-input")
        .forEach(input => {

            input.addEventListener(
                "change",
                () => {

                    updateCartItem(
                        input.dataset.id,
                        input.value
                    );

                }
            );

        });

}


/* =====================================================
   UPDATE CART SUMMARY
===================================================== */

function updateCartSummary() {

    const totals =
        calculateCart();


    cartBunchTotal.textContent =
        totals.totalBunches;


    cartBottleTotal.textContent =
        totals.totalBottles.toLocaleString(
            "en-IN"
        );


    cartGrandTotal.textContent =
        formatMoney(
            totals.totalPrice
        );


    cartCount.textContent =
        totals.totalBunches;


    pageBottleCount.textContent =
        totals.totalBottles.toLocaleString(
            "en-IN"
        );


    pageBunchCount.textContent =
        totals.totalBunches;


    pageCartTotal.textContent =
        formatMoney(
            totals.totalPrice
        );

}


/* =====================================================
   OPEN CART
===================================================== */

function openCart() {

    cartDrawer.classList.add(
        "active"
    );

    cartOverlay.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";

}


/* =====================================================
   CLOSE CART
===================================================== */

function closeCart() {

    cartDrawer.classList.remove(
        "active"
    );

    cartOverlay.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}


/* =====================================================
   BUSINESS DESIGN VISIBILITY
===================================================== */

function updateDesignVisibility() {

    if (
        currentUserType ===
        "business"
    ) {

        designSection.classList.add(
            "visible"
        );

    } else {

        designSection.classList.remove(
            "visible"
        );

    }

}


/* =====================================================
   GET SELECTED DESIGN
===================================================== */

function getSelectedDesign() {

    const selected =
        document.querySelector(
            'input[name="bottleDesign"]:checked'
        );


    return selected
        ? selected.value
        : "round";

}


/* =====================================================
   OPEN ORDER MODAL
===================================================== */

function openOrderModal() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty."
        );

        return;

    }


    const totals =
        calculateCart();


    modalSummary.innerHTML = `

        <div class="modal-row">

            <span>
                Total Bunches
            </span>

            <strong>
                ${totals.totalBunches}
            </strong>

        </div>


        <div class="modal-row">

            <span>
                Total Bottles
            </span>

            <strong>
                ${totals.totalBottles.toLocaleString(
                    "en-IN"
                )}
            </strong>

        </div>


        <div class="modal-row total">

            <span>
                Order Total
            </span>

            <strong>
                ${formatMoney(
                    totals.totalPrice
                )}
            </strong>

        </div>

    `;


    if (
        currentUserType ===
        "business"
    ) {

        selectedBottleDesign =
            getSelectedDesign();


        modalDesign.innerHTML = `
            Bottle Design:
            <strong>
                ${getDesignName(
                    selectedBottleDesign
                )}
            </strong>
        `;

    } else {

        modalDesign.innerHTML =
            "Standard Velora bottle";

    }


    orderModal.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";

}


/* =====================================================
   CLOSE ORDER MODAL
===================================================== */

function closeOrderModal() {

    orderModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}


/* =====================================================
   DESIGN NAME
===================================================== */

function getDesignName(
    design
) {

    const names = {

        round: "Round",

        triangular:
            "Triangular",

        square:
            "Square",

        custom:
            "Custom"

    };


    return names[design]
        || "Round";

}


/* =====================================================
   CONFIRM ORDER
===================================================== */

function confirmOrder() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty."
        );

        return;

    }


    const totals =
        calculateCart();


    /*
        Later:

        fetch("/orders", {
            method: "POST",
            ...
        });

        This will send the order
        to Express + MongoDB.
    */


    cart = [];


    saveCart();

    renderCart();

    updateCartSummary();

    renderProducts();

    closeOrderModal();

    closeCart();


    showToast(
        "Order placed successfully!"
    );

}


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message) {

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =====================================================
   EVENT LISTENERS
===================================================== */

document
    .getElementById("openCartBtn")
    .addEventListener(
        "click",
        openCart
    );


document
    .getElementById("closeCartBtn")
    .addEventListener(
        "click",
        closeCart
    );


document
    .getElementById("summaryCartBtn")
    .addEventListener(
        "click",
        openCart
    );


cartOverlay.addEventListener(
    "click",
    closeCart
);


document
    .getElementById("cartPlaceOrderBtn")
    .addEventListener(
        "click",
        openOrderModal
    );


document
    .getElementById("closeModalBtn")
    .addEventListener(
        "click",
        closeOrderModal
    );


document
    .getElementById("confirmOrderBtn")
    .addEventListener(
        "click",
        confirmOrder
    );


/* =====================================================
   DESIGN CHANGE
===================================================== */

document
    .querySelectorAll(
        'input[name="bottleDesign"]'
    )
    .forEach(radio => {

        radio.addEventListener(
            "change",
            () => {

                selectedBottleDesign =
                    radio.value;

            }
        );

    });


/* =====================================================
   INITIALIZE
===================================================== */

renderProducts();

renderCart();

updateCartSummary();

updateDesignVisibility();