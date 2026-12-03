// select all reedem buttons
const redeemButtons = document.querySelectorAll(".redeem-voucher");

redeemButtons.forEach(button => {
    button.addEventListener("click", () => {
        const voucherCode = button.dataset.voucher;
        const expirationDate = button.dataset.expiration;
    })
})