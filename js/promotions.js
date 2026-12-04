// select all reedem buttons
const redeemButtons = document.querySelectorAll(".redeem-voucher");

// retrieve previously redeemed vouchers
let redeemedVouchers = JSON.parse(localStorage.getItem("redeemedVouchers")) || [];




redeemButtons.forEach(button => {
    button.addEventListener("click", () => {
        const voucherCode = button.dataset.voucher;
        const expirationDate = button.dataset.expiration;
        const voucherMessage = button.nextElementSibling;
        const today = new Date().toISOString().split("T")[0];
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