/* =====================================================
   VELORA CART PAGE
===================================================== */


/* =========================
   PRODUCT DATA
========================= */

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


/* =========================
   CART
========================= */

let cart = JSON.parse(
    localStorage.getItem("veloraCart")
) || [];


/* =========================
   USER TYPE
========================= */

const userType =
    localStorage.getItem(
        "veloraUserType"
    ) || "individual";


/* =========================
   DOM
========================= */

const cartProductList =
    document.getElementById(
        "cartProductList"
    );

const cartLayout =
    document.getElementById(
        "cartLayout"
    );

const emptyCart =
    document.getElementById(
        "emptyCart"
    );

const totalBunches =
    document.getElementById(
        "totalBunches"
    );

const totalBottles =
    document.getElementById(
        "totalBottles"
    );

const grandTotal =
    document.getElementById(
        "grandTotal"
    );

const navCartCount =
    document.getElementById(
        "navCartCount"
    );

const businessDesign =
    document.getElementById(
        "businessDesign"
    );

const orderModal =
    document.getElementById(
        "orderModal"
    );

const modalDetails =
    document.getElementById(
        "modalDetails"
    );

const toast =
    document.getElementById(
        "toast"
    );

const toastText =
    document.getElementById(
        "toastText"
    );


/* =========================
   MONEY
========================= */

function money(amount) {

    return "₹" +
        amount.toLocaleString(
            "en-IN"
        );

}


/* =========================
   PRODUCT FINDER
========================= */

function getProduct(id) {

    return products.find(
        product =>
            product.id === id
    );

}


/* =========================
   SAVE CART
========================= */

function saveCart() {

    localStorage.setItem(
        "veloraCart",
        JSON.stringify(cart)
    );

}


/* =========================
   CALCULATE TOTALS
========================= */

function calculateTotals() {

    let bunches = 0;

    let bottles = 0;

    let price = 0;


    cart.forEach(item => {

        const product =
            getProduct(item.id);


        if (!product) {
            return;
        }


        bunches +=
            item.quantity;


        bottles +=
            item.quantity *
            product.bottlesPerBunch;


        price +=
            item.quantity *
            product.pricePerBunch;

    });


    return {
        bunches,
        bottles,
        price
    };

}


/* =========================
   RENDER CART
========================= */

function renderCart() {

    if (cart.length === 0) {

        cartLayout.style.display =
            "none";

        emptyCart.classList.add(
            "visible"
        );

        navCartCount.textContent =
            "0";

        return;

    }


    cartLayout.style.display =
        "grid";

    emptyCart.classList.remove(
        "visible"
    );


    cartProductList.innerHTML =
        "";


    cart.forEach(item => {

        const product =
            getProduct(item.id);


        if (!product) {
            return;
        }


        const itemTotal =
            item.quantity *
            product.pricePerBunch;


        const card =
            document.createElement(
                "article"
            );


        card.className =
            "cart-product";


        card.innerHTML = `

            <div class="cart-product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.style.display='none'"
                >

            </div>


            <div class="cart-product-info">

                <span class="product-size">
                    ${product.size}
                </span>


                <h3>
                    ${product.name}
                </h3>


                <p>
                    ${product.bottlesPerBunch}
                    bottles per bunch
                </p>


                <div class="product-price">

                    ${money(
                        product.pricePerBunch
                    )}

                    <span>
                        / bunch
                    </span>

                </div>


                <div class="cart-quantity">

                    <button
                        type="button"
                        class="minus"
                        data-id="${product.id}"
                    >
                        −
                    </button>


                    <input
                        type="number"
                        value="${item.quantity}"
                        min="${product.moq}"
                        data-id="${product.id}"
                        class="quantity-input"
                    >


                    <button
                        type="button"
                        class="plus"
                        data-id="${product.id}"
                    >
                        +
                    </button>

                </div>

            </div>


            <div class="item-total">

                <span>
                    ITEM TOTAL
                </span>


                <strong>
                    ${money(itemTotal)}
                </strong>


                <button
                    type="button"
                    class="remove-btn"
                    data-id="${product.id}"
                >
                    Remove
                </button>

            </div>

        `;


        cartProductList.appendChild(
            card
        );

    });


    attachEvents();

    updateTotals();

}


/* =========================
   ATTACH EVENTS
========================= */

function attachEvents() {


    /* PLUS */

    document
        .querySelectorAll(".plus")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        button.dataset.id;


                    const item =
                        cart.find(
                            item =>
                                item.id === id
                        );


                    if (!item) {
                        return;
                    }


                    updateQuantity(
                        id,
                        item.quantity + 1
                    );

                }
            );

        });


    /* MINUS */

    document
        .querySelectorAll(".minus")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        button.dataset.id;


                    const item =
                        cart.find(
                            item =>
                                item.id === id
                        );


                    const product =
                        getProduct(id);


                    if (
                        !item ||
                        !product
                    ) {
                        return;
                    }


                    if (
                        item.quantity >
                        product.moq
                    ) {

                        updateQuantity(
                            id,
                            item.quantity - 1
                        );

                    }

                }
            );

        });


    /* INPUT */

    document
        .querySelectorAll(
            ".quantity-input"
        )
        .forEach(input => {

            input.addEventListener(
                "change",
                () => {

                    updateQuantity(
                        input.dataset.id,
                        input.value
                    );

                }
            );

        });


    /* REMOVE */

    document
        .querySelectorAll(
            ".remove-btn"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    removeItem(
                        button.dataset.id
                    );

                }
            );

        });

}


/* =========================
   UPDATE QUANTITY
========================= */

function updateQuantity(
    id,
    quantity
) {

    const product =
        getProduct(id);


    const item =
        cart.find(
            item =>
                item.id === id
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

    showToast(
        "Cart updated"
    );

}


/* =========================
   REMOVE ITEM
========================= */

function removeItem(id) {

    cart =
        cart.filter(
            item =>
                item.id !== id
        );


    saveCart();

    renderCart();

    showToast(
        "Item removed from cart"
    );

}


/* =========================
   UPDATE TOTALS
========================= */

function updateTotals() {

    const totals =
        calculateTotals();


    totalBunches.textContent =
        totals.bunches;


    totalBottles.textContent =
        totals.bottles.toLocaleString(
            "en-IN"
        );


    grandTotal.textContent =
        money(
            totals.price
        );


    navCartCount.textContent =
        totals.bunches;

}


/* =========================
   BUSINESS DESIGN
========================= */

function updateBusinessDesign() {

    if (
        userType ===
        "business"
    ) {

        businessDesign.classList.add(
            "visible"
        );

    } else {

        businessDesign.classList.remove(
            "visible"
        );

    }

}


/* =========================
   GET DESIGN
========================= */

function getDesign() {

    const selected =
        document.querySelector(
            'input[name="cartDesign"]:checked'
        );


    return selected
        ? selected.value
        : "round";

}


/* =========================
   DESIGN NAME
========================= */

function designName(
    value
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


    return names[value]
        || "Round";

}


/* =========================
   OPEN ORDER MODAL
========================= */

function openOrderModal() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty"
        );

        return;

    }


    const totals =
        calculateTotals();


    let designText =
        "Standard Velora bottle";


    if (
        userType ===
        "business"
    ) {

        designText =
            designName(
                getDesign()
            );

    }


    modalDetails.innerHTML = `

        <div class="modal-row">

            <span>
                Total Bunches
            </span>

            <strong>
                ${totals.bunches}
            </strong>

        </div>


        <div class="modal-row">

            <span>
                Total Bottles
            </span>

            <strong>
                ${totals.bottles.toLocaleString(
                    "en-IN"
                )}
            </strong>

        </div>


        <div class="modal-row">

            <span>
                Bottle Design
            </span>

            <strong>
                ${designText}
            </strong>

        </div>


        <div class="modal-row total">

            <span>
                Order Total
            </span>

            <strong>
                ${money(
                    totals.price
                )}
            </strong>

        </div>

    `;


    orderModal.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";

}


/* =========================
   CLOSE MODAL
========================= */

function closeOrderModal() {

    orderModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}


/* =========================
   CONFIRM ORDER
========================= */

function confirmOrder() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty"
        );

        return;

    }


    /*
        IMPORTANT:

        Later this will become:

        fetch("/orders", {
            method: "POST",
            ...
        });

        For now it only demonstrates
        the frontend flow.
    */


    cart = [];


    saveCart();

    closeOrderModal();

    renderCart();

    updateTotals();


    showToast(
        "Order placed successfully!"
    );

}


/* =========================
   TOAST
========================= */

let toastTimer;


function showToast(message) {

    toastText.textContent =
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
            2200
        );

}


/* =========================
   BUTTON EVENTS
========================= */

document
    .getElementById(
        "placeOrderBtn"
    )
    .addEventListener(
        "click",
        openOrderModal
    );


document
    .getElementById(
        "closeModal"
    )
    .addEventListener(
        "click",
        closeOrderModal
    );


document
    .getElementById(
        "confirmOrder"
    )
    .addEventListener(
        "click",
        confirmOrder
    );


/* =========================
   INITIALIZE
========================= */

updateBusinessDesign();

renderCart();

updateTotals();