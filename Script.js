const buttons = document.querySelectorAll(".box button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Item added to cart (Demo)");
    });
});
