const burger = document.getElementById("burgerBtn");
const mobileMenu = document.getElementById("mobileMenu");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    mobileMenu.classList.toggle("active");
});

// ----------------------------
const faqItems = document.querySelectorAll('.faq__item');

faqItems.forEach(item => {
    const btn = item.querySelector('.faq__question');

    btn.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// --------------------------
const items = document.querySelectorAll('.event-info__item');

items.forEach(item => {
    const header = item.querySelector('.event-info__header');

    header.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// -------------------------
document.querySelectorAll('.side-menu__btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        item.classList.toggle('active');
    });
});

// -------------------------
document.addEventListener("DOMContentLoaded", () => {

    const banner = document.getElementById("cookieBanner");
    const btnAccept = document.getElementById("cookieAccept");
    const btnDecline = document.getElementById("cookieDecline");

    if (!localStorage.getItem("cookiesChoice")) {
        banner.style.display = "block";
    }

    btnAccept.addEventListener("click", () => {
        localStorage.setItem("cookiesChoice", "accepted");
        banner.style.display = "none";
    });

    btnDecline.addEventListener("click", () => {
        localStorage.setItem("cookiesChoice", "essential-only");
        banner.style.display = "none";
    });

});

// -------------------------
const overlay = document.getElementById("ageOverlay");
const btnYes = document.getElementById("ageConfirm");
const btnNo = document.getElementById("ageDecline");

if (!localStorage.getItem("ageVerified")) {
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
}

btnYes.addEventListener("click", () => {
    localStorage.setItem("ageVerified", "true");
    overlay.style.display = "none";
    document.body.style.overflow = "auto";
});

btnNo.addEventListener("click", () => {
    window.location.href = "https://google.com";
});