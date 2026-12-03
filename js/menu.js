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
    // retrieve  the saved cart from localstorage, or start with an empty array
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartTemplate = document.querySelector("#checkout-productcardtemplate");
    const cartContainer = document.querySelector(".checkout-cards");
    const totalItemCount = document.querySelector(".total-itemcount");
    const totalPrices = document.querySelectorAll(".total-price");

    function displayCart(){
        cartContainer.innerHTML = "";
        let totalItems = 0;
        let totalPrice = 0;
        cart.forEach(item => {
            const product = products[item.id];
            const clone = cartTemplate.content.cloneNode(true);
            clone.querySelector("img").src = product.image;
            clone.querySelector(".product-name").textContent = product.name;
            clone.querySelector(".product-pricetotal").textContent = (product.price * item.quantity).toFixed(2);
            clone.querySelector(".product-quantity").textContent = item.quantity;
            const addButton = clone.querySelector(".quantity-add");
            const subtractButton = clone.querySelector(".quantity-subtract");
            const removeButton = clone.querySelector(".product-remove");
            addButton.addEventListener("click", () => {
                item.quantity++;
                displayCart();
            });
            subtractButton.addEventListener("click", () => {
                item.quantity--;
                if (item.quantity === 0) {
                    cart = cart.filter(cartItem => cartItem.id !== item.id);
                }
                displayCart()
            });
            removeButton.addEventListener("click", () => {
                cart = cart.filter(cartItem => cartItem.id !== item.id);
                displayCart();
            });
            cartContainer.appendChild(clone);
            totalItems += item.quantity;
            totalPrice += product.price * item.quantity;
        });
        totalItemCount.textContent = totalItems;
        totalPrices.forEach(price => {
            price.textContent = totalPrice.toFixed(2);
        });
        // Save updated cart to local storage
        localStorage.setItem("cart", JSON.stringify(cart)); 
    }
    

    // Handles checkout navigation 
    const proceedButton = document.querySelector("#proceed-checkout");
    proceedButton.addEventListener("click", () => {
            window.location.href = "index-order.html";
    });
    const selectButtons = document.querySelectorAll(".select");
    selectButtons.forEach(button => {
        button.addEventListener("click", () => {
            const productID = button.dataset.product;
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
            // console.log(cart);
            displayCart();
        });
    });
    // display the saved card when the page loads 
    displayCart();