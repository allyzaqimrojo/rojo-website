const cardFlavor = document.querySelectorAll(".flav-card");
const headGallery = document.querySelector(".gallery-head h3");
const mainGallery = document.querySelector(".gallery-main img");
const picsGallery = document.querySelectorAll(".gallery-pics img");

const prevButton = document.querySelector(".prev-btn");
const nextButton = document.querySelector(".next-btn");
const gallerySlider = document.querySelector(".gallery-flav");

// store flavor information 
const galleryFlavors = {
    ube: {
        name: "Ube Halaya Waffloat",
        mainImage: "images/ube-main.png",
        images: [
            "images/ube-gal1.png",
            "images/ube-gal2.png",
            "images/ube-gal3.png",
            "images/ube-gal4.png",
            "images/ube-gal5.png",
            "images/ube-gal6.png",
        ]
    },
    marshmallow: {
        name: "Marshmallow Waffloat", 
        mainImage : "images/marshmallow-main.png",
        images: [
            "images/mallow-gal1.png",
            "images/mallow-gal2.png",
            "images/mallow-gal3.png",
            "images/mallow-gal4.png",
            "images/mallow-gal5.png",
            "images/mallow-gal6.png",
        ]
    },
    cookies: {
        name: "Cookies and Cream",
        mainImage: "images/cnc-main.png",
        images: [
            "images/cnc-gal1.png",
            "images/cnc-gal2.png",
            "images/cnc-gal3.png",
            "images/cnc-gal4.png",
            "images/cnc-gal5.png",
            "images/cnc-gal6.png",
        ]
    },
    lemon: {
        name: "Lemon Delight Waffloat", 
        mainImage: "images/lemon-main.png",
        images: [
            "images/lemon-gal1.png",
            "images/lemon-gal2.png",
            "images/lemon-gal3.png",
            "images/lemon-gal4.png",
            "images/lemon-gal5.png",
            "images/lemon-gal6.png",
        ]
    },
    bukopandan: {
        name: "Buko Pandan Waffloat",
        mainImage: "images/buko-main.png",
        images: [
            "images/buko-gal1.png",
            "images/buko-gal2.png",
            "images/buko-gal3.png",
            "images/buko-gal4.png",
            "images/buko-gal5.png",
            "images/buko-gal6.png",
        ]
    },
    pineapple: {
        name: "Pineapple Waffloat", 
        mainImage: "images/pineapple-main.png",
        images: [
            "images/pineapple-gal1.png",
            "images/pineapple-gal2.png",
            "images/pineapple-gal3.png",
            "images/pineapple-gal4.png",
            "images/pineapple-gal5.png",
            "images/pineapple-gal6.png",
        ]
    }
};

// update featured gallery based on selected flavor 
function updateGallery(flavor) {
    const selectedFlavor = galleryFlavors[flavor];
    headGallery.textContent = selectedFlavor.name;
    mainGallery.src = selectedFlavor.mainImage;
    picsGallery.forEach((img, index) => {
        img.src = selectedFlavor.images[index];
    });
}

cardFlavor.forEach(card => {
    card.addEventListener("click", () => {
        const selectedFlavor = card.dataset.flavor;
        updateGallery(selectedFlavor);
        cardFlavor.forEach(card => {
            card.classList.remove("active");
        });
        card.classList.add("active");
        headGallery.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
    
});

updateGallery("ube");
cardFlavor[0].classList.add("active");

// move carousel 
nextButton.addEventListener("click", () => {
    gallerySlider.scrollBy({
        left: 230,
        behavior: "smooth"
    });
});

prevButton.addEventListener("click", () => {
    gallerySlider.scrollBy({
        left: -230,
        behavior: "smooth"
    });
});

