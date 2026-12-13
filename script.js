const faqItem = document.querySelectorAll(".answer-img");

faqItem.forEach(item => {
    item.addEventListener("click", () => {
        item.parentElement.classList.toggle("active");
    });
});