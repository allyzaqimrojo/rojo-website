// select empty cart and checkout sections
const emptyCart = document.querySelector(".empty-cart");
const orderCheckout = document.querySelector(".order-checkout");

// retrieve the saved cart from local storage
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// select customer information fields 
const customerForm = document.querySelector("#customer-form");
const placeOrderButton = document.querySelector("#placeorder");
const orderType = document.querySelector("#order-type");
const address = document.querySelector("#address");

const orderSuccess = document.querySelector(".order-success");

// require an address only for delivery orders
orderType.addEventListener("change", () => {
    address.required = orderType.value === "delivery";
});

// validate customer information before placing an order 
placeOrderButton.addEventListener("click", (e) => {
    e.preventDefault();
    if (!customerForm.reportValidity()) {
        return;
    }
    // clear saved order information after successful checkout
    localStorage.removeItem("cart");
    localStorage.removeItem("redeemedVouchers");
    localStorage.removeItem("selectedVoucher");
    // display order confirmation
    orderCheckout.style.display = "none";
    orderSuccess.style.display = "flex";
    orderSuccess.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
});

// display appropriate section based on cart status 
function displayOrderPage() {
    if (cart.length === 0) {
        emptyCart.style.display = "flex";
        orderCheckout.style.display = "none"
    }
    else {
        emptyCart.style.display = "none";
        orderCheckout.style.display = "flex";
    }
}
displayOrderPage();

// store product information 
const products = {
    cookies: {
        name: "Cookies and Cream Waffloat",
        price: 20, 
        image: "images/cookiesncream.png"
    },
    marshmallow: {
        name: "Marshmallow Waffloat",
        price: 20, 
        image: "images/marshmallow.png"
    },
    lemon: {
        name: "Lemon Delight Waffloat", 
        price: 20, 
        image: "images/lemon.png"
    },
    buko: {
        name: "Buko Pandan Waffloat",
        price: 20, 
        image: "images/bukopandan.png"
    },
    pineapple: {
        name: "Pineapple Waffloat", 
        price: 20,
        image: "images/pineapple.png"
    },
    ube: {
        name: "Ube Halaya Waffloat", 
        price: 20,
        image: "images/ubehalaya.png"
    }
};

// select order summary template and container 
const orderTemplate = document.querySelector(".ordersummary-itemscardtemplate");
const orderContainer = document.querySelector("#order-summaryitems");

// display the saved card items in order summary 
function displayOrderSummary() {
    orderContainer.innerHTML = "";
    let totalItems = 0;
    let totalPrice = 0;
    cart.forEach(item => {
        const product = products[item.id];
        const clone = orderTemplate.content.cloneNode(true);
        clone.querySelector("img").src = product.image;
        clone.querySelector(".product-name").textContent = product.name;
        clone.querySelector(".product-unitprice").textContent = product.price.toFixed(2);
        clone.querySelector(".product-quantity").textContent = item.quantity;
        clone.querySelector(".product-pricetotal").textContent = (product.price * item.quantity).toFixed(2);
        orderContainer.appendChild(clone);
        totalItems += item.quantity;
        totalPrice += product.price * item.quantity;
    });
    totalItemCount.textContent = totalItems;
    orderSubtotal.textContent = totalPrice.toFixed(2);
}

// calculate voucher discount
function calculateDiscount(voucher, subtotal, itemCount) {
    let discount = 0;
    if (voucher === "WAFFLE10FF") {
        discount = subtotal * 0.10;
    }
    else if (voucher === "WAFFLEB1T1") {
        discount = Math.floor(itemCount / 2) * 20;
    }
    return discount;
}

// update final order subtotal 
function updateSubtotal() {
    let totalItems = 0;
    let subtotal = 0;
    cart.forEach(item =>{
        const product = products[item.id];
        totalItems += item.quantity;
        subtotal += product.price * item.quantity;
    });
    const selectedVoucher = voucherDropdown.value;
    const discount = calculateDiscount(selectedVoucher, subtotal, totalItems);
    orderSubtotal.textContent = (subtotal - discount).toFixed(2);
}


// select total item count and subtotal 
const totalItemCount = document.querySelector(".total-itemcount");
const orderSubtotal = document.querySelector(".order-subtotal");

// retrieve redeeemed and previously selected vouchers 
const redeemedVouchers = JSON.parse(localStorage.getItem("redeemedVouchers")) || [];
const voucherDropdown = document.querySelector("#selectvoucher");
const savedVoucher = localStorage.getItem("selectedVoucher");

// update subtotal when voucher is selected
voucherDropdown.addEventListener("change", () => {
    localStorage.setItem("selectedVoucher", voucherDropdown.value);
    updateSubtotal();
});

// display redeemed vouchers in order summary 
function displayVouchers() {
    redeemedVouchers.forEach(voucher => {
        const option = document.createElement("option");
        option.value = voucher.code;
        option.textContent = voucher.code;
        voucherDropdown.appendChild(option);
    });
    if (savedVoucher) {
        voucherDropdown.value = savedVoucher;
    }
}

displayVouchers();
displayOrderSummary();
updateSubtotal();
