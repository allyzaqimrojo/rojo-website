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
            voucherMessage.textContent = "Voucher has expired";
            return;
        }
        const alreadyRedeemed = redeemedVouchers.some(voucher => voucher.code === voucherCode);
        if (alreadyRedeemed) {
            voucherMessage.textContent = "Voucher already redeeemed";
            return;
        }
        redeemedVouchers.push ({
            code: voucherCode,
            expiration: expirationDate
        });
        localStorage.setItem("redeemedVouchers", JSON.stringify(redeemedVouchers));
        voucherMessage.textContent = "Voucher redeemed successfully!";
    });
})