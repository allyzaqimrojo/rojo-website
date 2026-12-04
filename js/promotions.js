// select all reedem buttons
const redeemButtons = document.querySelectorAll(".redeem-voucher");

// retrieve previously redeemed vouchers and retain voucher button state
let redeemedVouchers = JSON.parse(localStorage.getItem("redeemedVouchers")) || [];
redeemButtons.forEach(button => {
    const voucherCode = button.dataset.voucher;
    const alreadyRedeemed = redeemedVouchers.some(voucher => voucher.code === voucherCode);
    if (alreadyRedeemed) {
        button.textContent = "Voucher already redeemed";
        button.disabled = true;
    }
});


redeemButtons.forEach(button => {
    button.addEventListener("click", () => {
        const voucherCode = button.dataset.voucher;
        const expirationDate = button.dataset.expiration;
        const today = new Date().toLocaleDateString("en-CA", {
            timeZone: "Asia/Manila"
        });
        if (today > expirationDate) {
            button.textContent = "Voucher Expired";
            button.disabled = true;
            return;
        }
        const alreadyRedeemed = redeemedVouchers.some(voucher => voucher.code === voucherCode);
        if (alreadyRedeemed) {
            button.textContent = "Voucher already redeemed";
            button.disabled = true;
            return;
        }
        redeemedVouchers.push ({
            code: voucherCode,
            expiration: expirationDate
        });
        localStorage.setItem("redeemedVouchers", JSON.stringify(redeemedVouchers));
        button.textContent = "Voucher redeemed successfully!";
        button.disabled = true;
    });
})