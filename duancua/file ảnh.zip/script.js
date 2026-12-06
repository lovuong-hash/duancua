document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const expanded = toggle.getAttribute("aria-expanded") === "true";
            toggle.setAttribute("aria-expanded", String(!expanded));
            nav.classList.toggle("open");
        });
    }

    document.querySelectorAll("[data-year]").forEach((el) => {
        el.textContent = new Date().getFullYear();
    });

    // Giup kiem tra neu co file anh nao chua dat dung ten hoac khac thu muc
    document.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => {
            const expectedName = img.getAttribute("src");
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = "1";
            const msg = encodeURIComponent(`Thieu file anh:\n${expectedName}\nHay dat cung thu muc voi file HTML`);
            img.src = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'><rect width='600' height='360' fill='%23f1f5f9'/><rect x='12' y='12' width='576' height='336' rx='8' fill='none' stroke='%23cbd5e1' stroke-width='2' stroke-dasharray='8 6'/><text x='300' y='155' font-family='Arial, sans-serif' font-size='18' font-weight='bold' fill='%230b2c4d' text-anchor='middle'>Chua tim thay file anh trong cung thu muc</text><text x='300' y='190' font-family='Arial, sans-serif' font-size='15' fill='%23dc2626' text-anchor='middle'>${expectedName}</text><text x='300' y='225' font-family='Arial, sans-serif' font-size='13' fill='%2364748b' text-anchor='middle'>Kiem tra lai ten file va vi tri luu cung index.html</text></svg>`;
        }, { once: false });
    });

    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = form.querySelector("#name")?.value.trim() || "";
            const phone = form.querySelector("#phone")?.value.trim() || "";
            const product = form.querySelector("#product")?.value || "";
            const location = form.querySelector("#location")?.value.trim() || "";
            const message = form.querySelector("#message")?.value.trim() || "";

            const subject = encodeURIComponent(`Yêu cầu tư vấn cửa nhôm kính - ${name}`);
            const body = encodeURIComponent(
                `Họ tên: ${name}\nSố điện thoại: ${phone}\nSản phẩm quan tâm: ${product}\nKhu vực: ${location}\nNội dung: ${message}`
            );
            const status = form.querySelector(".form-status");
            if (status) {
                status.textContent = "Đang mở ứng dụng email với nội dung yêu cầu của bạn...";
            }
            window.location.href = `mailto:Thuanwindow@gmail.com?subject=${subject}&body=${body}`;
        });
    }
});
