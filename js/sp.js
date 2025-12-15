/* =========================
   DROPDOWN MENU (SẢN PHẨM)
========================= */
document.querySelectorAll("nav li").forEach(item => {
    const dropdown = item.querySelector(".dropdown");
    if (!dropdown) return;

    item.addEventListener("mouseenter", () => {
        dropdown.style.display = "block";
    });

    item.addEventListener("mouseleave", () => {
        dropdown.style.display = "none";
    });
});


/* =========================
   HOVER SẢN PHẨM (IMAGE)
========================= */
document.querySelectorAll(".product-card img").forEach(img => {
    img.style.transition = "0.3s";

    img.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.05)";
    });

    img.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
    });
});


/* =========================
   VIEW MODE (BẢNG / DANH SÁCH)
========================= */
const gridBtn = document.querySelector(".filter-bar button:nth-child(2)");
const listBtn = document.querySelector(".filter-bar button:nth-child(3)");
const productGrid = document.querySelector(".product-grid");

if (gridBtn && listBtn && productGrid) {
    gridBtn.onclick = () => {
        productGrid.style.gridTemplateColumns = "repeat(4, 1fr)";
    };

    listBtn.onclick = () => {
        productGrid.style.gridTemplateColumns = "1fr";
    };
}


/* =========================
   SORT GIÁ (TĂNG / GIẢM)
========================= */
const sortSelect = document.querySelector(".filter-bar select");

if (sortSelect) {
    sortSelect.onchange = () => {
        const cards = Array.from(document.querySelectorAll(".product-card"));

        cards.sort((a, b) => {
            const priceA = parseInt(
                a.querySelector(".new").innerText.replace(/\D/g, "")
            );
            const priceB = parseInt(
                b.querySelector(".new").innerText.replace(/\D/g, "")
            );

            if (sortSelect.value.includes("giảm")) {
                return priceB - priceA;
            }
            return priceA - priceB;
        });

        cards.forEach(card => productGrid.appendChild(card));
    };
}


/* =========================
   CLICK SẢN PHẨM (DEMO)
========================= */
document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
        alert("Chuyển sang trang chi tiết sản phẩm");
    });
});
