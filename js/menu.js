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
        images: "images/pineapple.png"
    },
    ube: {
        name: "Ube Halaya Waffloat", 
        price: 20,
        images: "images/ubehalaya"
    }
}

let cart = []

const cartTemplate = document.querySelector("#checkout-productcardtemplate")
const cartContainer = document.querySelector(".checkout-cards");
const totalItemCount = document.querySelectorAll(".total-itemcount");
const totalPrice = document.querySelector(".total-price");

function displayCart(){
    cartContainer.innerHTML = "";
}

const selectButtons = document.querySelectorAll(".select");
selectButtons.forEach(button => {
    button.addEventListener("click", () => {
        const productID = button.dataset.product;
        const product = products[productID];
        const cartItem = cart.find(item => item.id === productID);
        if (cartItem) {
            cartItem.quantity++;
        }
        else {
            cart.push ({
                id: productID,
                quantity: 1 
            });
        }
        console.log(cart);
    });
})