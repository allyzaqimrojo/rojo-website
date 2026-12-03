// select empty cart and checkout sections
const emptyCart = document.querySelector(".empty-cart");
const orderCheckout = document.querySelector(".order-checkout");

// retrieve the saved cart from local storage
const cart = JSON.parse(localStorage.getItem("cart")) || [];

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

// select total item count and subtotal 
const totalItemCount = document.querySelector(".total-itemcount");
const orderSubtotal = document.querySelector(".order-subtotal");

displayOrderSummary();
