document.addEventListener('DOMContentLoaded', () => {
    // قائمة الموبايل
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.innerHTML = navLinks.classList.contains('active') ? "✖" : "☰";
        });
    }

    // زر العروض
    const specialOfferBtn = document.getElementById('specialOfferBtn');
    if (specialOfferBtn) {
        specialOfferBtn.addEventListener('click', () => {
            const discounts = ["خصم 20% على البشرة ✨", "خصم 15% على الشعر 💇‍♀️", "جلسة مساج مجانية 🌸"];
            const random = discounts[Math.floor(Math.random() * discounts.length)];
            alert("مبروك! لقد حصلتِ على: " + random);
            specialOfferBtn.innerText = "تم تفعيل العرض ✅";
            specialOfferBtn.style.background = "#27ae60";
        });
    }
});