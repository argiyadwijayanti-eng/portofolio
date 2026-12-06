// mode gelap
const tombolGelap = document.getElementById("darkMode");

tombolGelap.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    // ganti ikon tombol
    if (document.body.classList.contains("dark")) {
        tombolGelap.innerHTML = "☀";
    } else {
        tombolGelap.innerHTML = "☾";
    }
});


// perbesar sertifikat
const preview = document.getElementById("preview");
const gambarBesar = document.getElementById("gambarBesar");
const tombolTutup = document.getElementById("tutupPreview");
const tombolPerbesar = document.querySelectorAll(".btn-perbesar");

// klik tombol Perbesar -> tampilkan gambar
tombolPerbesar.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        const gambar = tombol.parentElement.querySelector("img");
        gambarBesar.src = gambar.src;
        preview.classList.add("show");
    });
});

// tutup lewat tombol X
tombolTutup.addEventListener("click", function () {
    preview.classList.remove("show");
});

// tutup kalau klik area gelap di luar gambar
preview.addEventListener("click", function (e) {
    if (e.target === preview) {
        preview.classList.remove("show");
    }
});

// tutup pakai tombol Esc
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        preview.classList.remove("show");
    }
});


// perbesar screenshot food stock
const gambarSlide = document.querySelectorAll(".app-preview .carousel-item img");

gambarSlide.forEach(function (gambar) {
    gambar.addEventListener("click", function () {
        gambarBesar.src = gambar.src;
        preview.classList.add("show");
    });
});


// sertifikat depan belakang (cuma kartu yang punya data-belakang)
document.querySelectorAll(".certificate-card[data-belakang]").forEach(function (kartu) {
    const img = kartu.querySelector("img");
    const srcDepan = img.getAttribute("src");
    const srcBelakang = kartu.dataset.belakang;

    // bikin tombol Depan dan Belakang
    const toggle = document.createElement("div");
    toggle.className = "cert-toggle";
    toggle.innerHTML =
        '<button type="button" class="aktif" data-sisi="depan">Depan</button>' +
        '<button type="button" data-sisi="belakang">Belakang</button>';
    img.after(toggle);

    // klik tombol -> ganti gambar
    toggle.querySelectorAll("button").forEach(function (tombol) {
        tombol.addEventListener("click", function () {
            const belakang = tombol.dataset.sisi === "belakang";
            img.src = belakang ? srcBelakang : srcDepan;

            toggle.querySelectorAll("button").forEach(function (b) {
                b.classList.remove("aktif");
            });
            tombol.classList.add("aktif");
        });
    });
});


// menu di hp nutup sendiri setelah diklik
document.querySelectorAll("#navbarMenu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
        const menu = document.getElementById("navbarMenu");
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});