document.addEventListener("DOMContentLoaded", () => {

    // ================= MOBILE MENU =================

    const toggle = document.querySelector(".mobile-toggle");
    const nav = document.querySelector(".nav-content");

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            if (nav) nav.classList.remove("active");
        });
    });

    // ================= PROFILE =================

    const profileBtn = document.getElementById("profileBtn");
    const profileBox = document.getElementById("profileBox");

    if (profileBtn && profileBox) {

        profileBtn.addEventListener("click", () => {
            profileBox.classList.toggle("active");
        });

        profileBox.addEventListener("click", (e) => {
            if (e.target === profileBox) {
                profileBox.classList.remove("active");
            }
        });
    }

    // ================= CART OPEN/CLOSE =================

    const cartBtn = document.getElementById("cartBtn");
    const cartSidebar = document.getElementById("cartSidebar");
    const closeCart = document.getElementById("closeCart");

    if (cartBtn && cartSidebar) {
        cartBtn.addEventListener("click", () => {
            cartSidebar.classList.add("active");
        });
    }

    if (closeCart && cartSidebar) {
        closeCart.addEventListener("click", () => {
            cartSidebar.classList.remove("active");
        });
    }

    // ================= CART STORAGE =================

    let cart = [];

    const savedCart =
        JSON.parse(localStorage.getItem("ajioCart")) || [];

    const savedTime =
        localStorage.getItem("ajioCartTime");

    if (
        savedTime &&
        Date.now() - parseInt(savedTime) < 2 * 60 * 1000
    ) {

        cart = savedCart;

    } else {

        localStorage.removeItem("ajioCart");
        localStorage.removeItem("ajioCartTime");

    }

    const cartCount =
        document.querySelector(".cart-count");

    const cartItemsContainer =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");

    function updateCartUI() {

        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {

            cartItemsContainer.innerHTML =
                "<p class='empty-cart'>Your cart is empty</p>";

            if (cartTotal) cartTotal.textContent = "0";
            if (cartCount) cartCount.textContent = "0";

            localStorage.setItem(
                "ajioCart",
                JSON.stringify(cart)
            );

            return;
        }

        let total = 0;

        cart.forEach((item, index) => {

            total += item.price;

            const div = document.createElement("div");

            div.innerHTML = `
                <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    margin:10px 0;
                ">
                    <div>
                        <h4>${item.name}</h4>
                        <p>₹${item.price}</p>
                    </div>

                    <button class="remove-btn"
                    data-index="${index}">
                        ❌
                    </button>
                </div>
            `;

            cartItemsContainer.appendChild(div);

        });

        cartTotal.textContent = total;
        cartCount.textContent = cart.length;

        localStorage.setItem(
            "ajioCart",
            JSON.stringify(cart)
        );

        document
            .querySelectorAll(".remove-btn")
            .forEach(btn => {

                btn.addEventListener("click", () => {

                    const index =
                        parseInt(btn.dataset.index);

                    cart.splice(index, 1);

                    updateCartUI();

                });

            });

    }

    updateCartUI();

    // ================= ADD TO CART =================

    document
        .querySelectorAll(".add-to-cart")
        .forEach(btn => {

            btn.addEventListener("click", () => {

                const card =
                    btn.closest(".products-card");

                if (!card) return;

                const name =
                    card.querySelector("h3").innerText;

                const priceText =
                    card.querySelector(".product-price")
                    .innerText;

                const price =
                    parseInt(
                        priceText
                        .replace("₹", "")
                        .replace(",", "")
                    );

                cart.push({
                    name,
                    price
                });

                localStorage.setItem(
                    "ajioCart",
                    JSON.stringify(cart)
                );

                localStorage.setItem(
                    "ajioCartTime",
                    Date.now()
                );

                updateCartUI();

                btn.innerHTML = "Added ✔";

                setTimeout(() => {
                    btn.innerHTML = "Add to Cart";
                }, 1000);

            });

        });

    // ================= SEARCH =================

    const searchInput =
        document.querySelector(".search-input");

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const searchText =
                searchInput.value
                .toLowerCase()
                .trim();

            document
                .querySelectorAll(".products-card")
                .forEach(card => {

                    const title =
                        card.querySelector("h3")
                        ?.innerText
                        .toLowerCase() || "";

                    const category =
                        card.querySelector(".product-category")
                        ?.innerText
                        .toLowerCase() || "";

                    if (
                        title.includes(searchText) ||
                        category.includes(searchText)
                    ) {

                        card.style.display = "block";

                    } else {

                        card.style.display = "none";

                    }

                });

        });

    }

    // ================= EXPLORE MORE =================

    const fashionBtn =
        document.getElementById("fashionBtn");

    const extraProducts =
        document.getElementById("extraProducts");

    if (fashionBtn && extraProducts) {

        fashionBtn.addEventListener("click", () => {

            extraProducts.classList.toggle("show");

            if (
                extraProducts.classList.contains("show")
            ) {

                fashionBtn.textContent =
                    "Show Less Fashion";

            } else {

                fashionBtn.textContent =
                    "Explore More Fashion";

            }

        });

    }

    // ================= CHECKOUT =================

    const checkoutBtn =
        document.getElementById("checkoutBtn");

    const checkoutModal =
        document.getElementById("checkoutModal");
        const closeCheckout =
document.getElementById("closeCheckout");

if (closeCheckout && checkoutModal) {

    closeCheckout.addEventListener("click", () => {

        checkoutModal.style.display = "none";

    });

}

    const checkoutForm =
        document.getElementById("checkoutForm");

    const orderSuccess =
        document.getElementById("orderSuccess");
const checkoutItems =
document.getElementById("checkoutItems");

const checkoutTotal =
document.getElementById("checkoutTotal");

function updateCheckoutTable() {

    if (!checkoutItems) return;

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price;

        checkoutItems.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
            </tr>
        `;

    });

    checkoutTotal.textContent = total;

}
    if (
        checkoutBtn &&
        checkoutModal
    ) {

      checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    updateCheckoutTable();

    checkoutModal.style.display = "flex";

});

    }

    if (
        checkoutForm &&
        checkoutModal &&
        orderSuccess
    ) {

        checkoutForm.addEventListener("submit", (e) => {

            e.preventDefault();

            checkoutModal.style.display = "none";

            orderSuccess.style.display = "flex";

            cart = [];

            localStorage.removeItem("ajioCart");
            localStorage.removeItem("ajioCartTime");

            updateCartUI();

        });

    }

    // ================= ORDER SUCCESS =================

    const continueShoppingBtn =
        document.getElementById(
            "continueShoppingBtn"
        );

    if (
        continueShoppingBtn &&
        orderSuccess
    ) {

        continueShoppingBtn.addEventListener(
            "click",
            () => {

                orderSuccess.style.display =
                    "none";

            }
        );

    }

});