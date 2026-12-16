"use strict";

const STORAGE_KEY = "santaiorder";

const CATEGORIES = [
    ["semua", "Semua menu"],
    ["ayam", "Ayam"],
    ["tongseng", "Tongseng"],
    ["ikan", "Ikan"],
    ["seafood", "Seafood"],
    ["sayur-tumis", "Sayur & Tumis"],
    ["nasi-mie", "Nasi dan Mie"],
    ["cemilan", "Cemilan"],
    ["coffee", "Coffee"],
    ["tea", "Tea"],
    ["milk", "Milk"],
    ["mocktail", "Mocktail"],
    ["ice-cream", "Ice Cream"],
    ["lain-lain", "Lain-lain"]
];

// Format: [id, nama, harga, kategori, pathGambar, deskripsi]
const MENU_DATA = [
    // AYAM
    [1, "Ayam Cabe Ijo", 18000, "ayam", "AYAM/ayam_cabe_ijo.jpg", "Ayam goreng gurih dengan sambal cabe ijo khas PonSai."],
    [2, "Ayam Penyet", 18000, "ayam", "AYAM/ayam_penyet.jpg", "Ayam penyet empuk lengkap dengan sambal pedas mantap."],
    [3, "Ayam Bakar", 18000, "ayam", "AYAM/ayam_bakar.jpg", "Ayam bakar bumbu kecap manis gurih."],
    [4, "Ayam Goreng", 16000, "ayam", "AYAM/ayam_goreng.jpg", "Ayam goreng renyah di luar, lembut di dalam."],
    [5, "Sop Ayam", 16000, "ayam", "AYAM/sop_ayam.jpg", "Sop ayam kuah bening hangat dan segar."],
    [6, "Ati Ampela Goreng", 10000, "ayam", "AYAM/ati_ampela_goreng.jpg", "Ati ampela bumbu kuning digoreng gurih."],
    [7, "Ati Ampela Bakar", 12000, "ayam", "AYAM/ati_ampela_bakar.jpg", "Ati ampela bakar oles kecap manis."],
    // TONGSENG
    [8, "Tongseng Ayam", 20000, "tongseng", "TONGSENG/tongseng_ayam.jpg", "Tongseng ayam kuah rempah gurih manis."],
    [9, "Tongseng Daging", 25000, "tongseng", "TONGSENG/tongseng_daging.jpg", "Tongseng daging sapi empuk kaya rempah."],
    // IKAN & SEAFOOD
    [10, "Ikan Selar", 16000, "ikan", "IKAN/ikan_selar.jpg", "Ikan selar goreng/bakar gurih."],
    [11, "Ikan Lebam", 22000, "ikan", "IKAN/ikan_lebam.jpg", "Ikan lebam bakar/goreng segar."],
    [12, "Ikan Putih", 22000, "ikan", "IKAN/ikan putih.jpg", "Ikan putih bumbu khas PonSai."],
    [13, "Ikan Pari", 20000, "ikan", "IKAN/ikan_pari.jpg", "Ikan pari bakar bumbu pedas manis."],
    [14, "Cumi Bakar", 25000, "seafood", "SEAFOOD/cumi_bakar.jpg", "Cumi bakar empuk dengan olesan bumbu spesial."],
    // SAYUR & TUMIS
    [15, "Cah Kangkung", 12000, "sayur-tumis", "SAYUR & TUMIS/cah_kangkung.jpg", "Tumis kangkung segar bawang putih."],
    // NASI DAN MIE
    [16, "Nasi Putih", 5000, "nasi-mie", "NASI DAN MIE/nasi_putih.jpg", "Nasi putih hangat pulen."],
    [17, "Nasi Goreng", 15000, "nasi-mie", "NASI DAN MIE/nasi_goreng.jpg", "Nasi goreng spesial ala PonSai."],
    [18, "Nasi Goreng Kampung", 16000, "nasi-mie", "NASI DAN MIE/nasi_goreng_kampung.jpg", "Nasi goreng kampung gurih pedas."],
    [19, "Nasi Goreng Seafood", 20000, "nasi-mie", "NASI DAN MIE/nasi_goreng_seafood.jpg", "Nasi goreng dengan topping aneka seafood."],
    [20, "Mie Goreng", 15000, "nasi-mie", "NASI DAN MIE/mie_goreng.jpg", "Mie goreng bumbu gurih lengkap dengan sayuran."],
    [21, "Mie Rebus", 15000, "nasi-mie", "NASI DAN MIE/mie_rebus.jpg", "Mie rebus kuah kental hangat."],
    [22, "Kwetiau Basah", 16000, "nasi-mie", "NASI DAN MIE/kwetiau_basah.jpg", "Kwetiau kuah kental gurih."],
    [23, "Kwetiau Kering", 16000, "nasi-mie", "NASI DAN MIE/kwetiau_kering.jpg", "Kwetiau goreng smokey gurih."],
    [24, "Soto Medan", 18000, "nasi-mie", "NASI DAN MIE/soto_medan.jpg", "Soto Medan kuah santan rempah khas."],
    [25, "Tekwan", 15000, "nasi-mie", "NASI DAN MIE/tekwan.jpg", "Tekwan ikan kuah kaldu udang segar."],
    [26, "Bakso Daging", 16000, "nasi-mie", "NASI DAN MIE/bakso_daging.jpg", "Bakso daging sapi kenyal dengan kuah kaldu."],
    [27, "Bakso Ikan", 15000, "nasi-mie", "NASI DAN MIE/bakso_ikan.jpg", "Bakso ikan lembut dengan kuah segar."],
    // CEMILAN
    [28, "Pisang Keju", 12000, "cemilan", "CEMILAN/pisang_keju.jpg", "Pisang goreng krispi tabur keju dan susu."],
    [29, "Kentang Goreng", 12000, "cemilan", "CEMILAN/kentang_goreng.jpg", "Kentang goreng renyah teman nongkrong."],
    [30, "Cireng", 10000, "cemilan", "CEMILAN/cireng.jpg", "Cireng renyah dengan bumbu rujak/sambal."],
    [31, "Tela-Tela", 10000, "cemilan", "CEMILAN/tela_tela.jpg", "Singkong goreng renyah dengan bumbu tabur."],
    [32, "Bakwan", 10000, "cemilan", "CEMILAN/bakwan.jpg", "Bakwan sayur hangat renyah."],
    [33, "Tahu Tempe Goreng", 10000, "cemilan", "CEMILAN/tahu_tempe_goreng.jpg", "Tahu dan tempe goreng gurih."],
    [34, "Sosis Bakar", 12000, "cemilan", "CEMILAN/sosis bakar.jpg", "Sosis bakar saus pedas manis."],
    [35, "Bakso Bakar", 12000, "cemilan", "CEMILAN/bakso_bakar.jpg", "Bakso bakar bumbu kecap pedas."],
    [36, "Kerupuk Emping", 8000, "cemilan", "CEMILAN/kerupuk_emping.jpg", "Kerupuk emping melinjo renyah."],
    // COFFEE
    [37, "Kopi O", 8000, "coffee", "COFFEE/Kopi_O.jpeg", "Kopi hitam klasik khas kedai kopi."],
    [38, "Kopi Susu Panas", 10000, "coffee", "COFFEE/Kopi_Susu_Panas.jpeg", "Kopi susu hangat manis pas."],
    [39, "Kopi Susu Dingin", 12000, "coffee", "COFFEE/Kopi_Susu_Dingin.jpg", "Es kopi susu segar."],
    [40, "Kopi Milo Panas", 12000, "coffee", "COFFEE/Kopi_Milo_Panas.jpg", "Perpaduan kopi dan Milo hangat."],
    [41, "Kopi Milo Dingin", 14000, "coffee", "COFFEE/Kopi_Milo_Dingin.jpg", "Es kopi campur Milo dingin nikmat."],
    [42, "Cappucino Panas", 12000, "coffee", "COFFEE/Cappucino_Panas.jpg", "Cappucino hangat lembut."],
    [43, "Cappucino Dingin", 13000, "coffee", "COFFEE/Cappucino_Dingin.jpg", "Es cappucino segar."],
    [44, "Coffemix Panas", 9000, "coffee", "COFFEE/Coffemix_Panas.jpg", "Kopi krimer hangat."],
    [45, "Coffemix Dingin", 10000, "coffee", "COFFEE/Coffemix_Dingin.jpg", "Es coffemix segar."],
    [46, "Dalgona", 15000, "coffee", "COFFEE/Dalgona.jpg", "Susu segar dengan krim kopi dalgona lembut."],
    [47, "Cocopandan Coffee", 15000, "coffee", "COFFEE/Cocopandan_Coffee.jpeg", "Es kopi susu dengan aroma sirup cocopandan."],
    [48, "Melon Coffee", 15000, "coffee", "COFFEE/Melon_Coffee.jpg", "Kombinasi unik es kopi dan rasa melon."],
    // TEA
    [49, "Teh Tawar", 5000, "tea", "TEA/Teh_Tawar.jpg", "Teh tawar hangat atau es."],
    [50, "Teh O", 7000, "tea", "TEA/Teh_O.jpg", "Teh manis hangat."],
    [51, "Teh O Gelas Besar", 10000, "tea", "TEA/Teh_O_Gelas_Besaar.png", "Teh manis porsi jumbo."],
    [52, "Teh Obeng", 8000, "tea", "TEA/Teh_Obeng.jpg", "Es teh manis segar."],
    [53, "Teh Tarik Panas", 10000, "tea", "TEA/Teh_Tarik_Panas.jpg", "Teh tarik hangat berbusa lembut."],
    [54, "Teh Tarik Dingin", 12000, "tea", "TEA/Teh_Tarik_Dingin.jpg", "Es teh tarik creamy."],
    [55, "Teh Susu Hangat", 10000, "tea", "TEA/Teh_Susu_Hangat.png", "Teh susu manis hangat."],
    [56, "Teh Susu Dingin", 12000, "tea", "TEA/Teh_Susu_Dingin.png", "Es teh susu segar."],
    [57, "Teh Hijau Dingin", 12000, "tea", "TEA/Teh_Hijau_Dingin.jpg", "Es green tea segar."],
    [58, "Lemontea Panas", 10000, "tea", "TEA/Lemontea_Panas.jpg", "Teh lemon hangat menyegarkan."],
    [59, "Lemontea Dingin", 12000, "tea", "TEA/Lemontea_Dingin.jpg", "Es teh lemon segar."],
    [60, "Teh Botol", 7000, "tea", "TEA/Teh_Botol.jpg", "Teh Botol Sosro dingin."],
    [61, "Teh Pucuk", 7000, "tea", "TEA/Teh_Pucuk.jpg", "Teh Pucuk Harum dingin."],
    // MILK
    [62, "Susu Putih Panas", 9000, "milk", "MILK/Susu_Putih_Panas.jpg", "Susu putih manis hangat."],
    [63, "Susu Putih Dingin", 10000, "milk", "MILK/Susu_Putih_Dingin.jpg", "Es susu putih segar."],
    [64, "Milo Panas", 10000, "milk", "MILK/Milo_Panas.png", "Susu cokelat Milo hangat."],
    [65, "Milo Dingin", 12000, "milk", "MILK/Milo_Dingin.jpg", "Es Milo dingin nikmat."],
    [66, "Milo Coffee Latte", 15000, "milk", "MILK/Milo_Coffee_Latte.png", "Perpaduan susu, kopi latte, dan Milo."],
    [67, "Chocolatos", 12000, "milk", "MILK/Chocolatos.jpg", "Minuman cokelat Chocolatos pekat."],
    [68, "Chocolatos Macha", 13000, "milk", "MILK/Chocolatos_Macha.jpg", "Minuman matcha creamy Chocolatos."],
    [69, "Macha Latte", 15000, "milk", "MILK/Macha_Latte.jpg", "Es matcha latte creamy."],
    [70, "Mocha Lava", 15000, "milk", "MILK/Mocha_Lava.jpg", "Es susu dengan lelehan saus mocha."],
    [71, "Green Lava", 15000, "milk", "MILK/Green_Lava.jpg", "Es susu dengan lelehan saus green tea."],
    [72, "Choco Oreo", 15000, "milk", "MILK/Choco_Oreo.jpg", "Es cokelat susu dengan remahan Oreo."],
    [73, "Beng-Beng", 14000, "milk", "MILK/Beng_Beng.jpg", "Minuman cokelat karamel ala Beng-Beng."],
    [74, "Red Velvet", 14000, "milk", "MILK/Red_Velvet.jpg", "Es susu rasa red velvet lembut."],
    [75, "Taro", 14000, "milk", "MILK/Taro.jpg", "Es susu rasa talas taro manis."],
    [76, "Bubblegum", 14000, "milk", "MILK/Bubblegum.jpg", "Es susu rasa permen karet manis."],
    [77, "Cappucino Milk", 13000, "milk", "MILK/Cappucino.jpg", "Susu creamy rasa cappucino."],
    [78, "Avocado Milk", 14000, "milk", "MILK/Alvocado.jpg", "Es susu rasa alpukat lembut."],
    [79, "Choco Avocado", 15000, "milk", "MILK/Choco_Alvocado.jpg", "Perpaduan rasa cokelat dan alpukat."],
    [80, "Coffee Avocado", 15000, "milk", "MILK/Coffee_Avocado.jpg", "Perpaduan kopi dan alpukat creamy."],
    [81, "Mango Milk", 14000, "milk", "MILK/Mango.jpg", "Es susu segar rasa mangga."],
    [82, "Strawberry Milk", 14000, "milk", "MILK/Strawberry_Milk.jpg", "Es susu segar rasa stroberi."],
    [83, "Durian Milk", 14000, "milk", "MILK/Durian.jpg", "Es susu rasa durian manis."],
    // MOCKTAIL
    [84, "Melon Squash", 14000, "mocktail", "MOCKTAIL/Melon_squash.jpg", "Mocktail soda segar rasa melon."],
    [85, "Cocopandan Squash", 14000, "mocktail", "MOCKTAIL/Cocopandan_squash.jpg", "Mocktail soda manis rasa cocopandan."],
    [86, "Florida Orange", 14000, "mocktail", "MOCKTAIL/Florida_orange.jpg", "Mocktail jeruk segar."],
    [87, "Blue Ocean", 15000, "mocktail", "MOCKTAIL/Blue_ocean.jpg", "Mocktail biru segar rasa citrus."],
    [88, "Blue Lagoon", 15000, "mocktail", "MOCKTAIL/Blue_lagoon.jpg", "Mocktail soda biru menyegarkan."],
    [89, "Rainbow Mocktail", 15000, "mocktail", "MOCKTAIL/Rainbow.jpg", "Mocktail gradasi warna manis segar."],
    [90, "Melon Madu", 14000, "mocktail", "MOCKTAIL/Melon_madu.jpg", "Minuman segar melon dan madu."],
    [91, "Madu Kurma", 15000, "mocktail", "MOCKTAIL/Masu_kurma.jpg", "Minuman segar madu dan sari kurma."],
    [92, "Mango Mocktail", 14000, "mocktail", "MOCKTAIL/Mango.jpg", "Mocktail buah mangga segar."],
    [93, "Strawberry Mocktail", 14000, "mocktail", "MOCKTAIL/Strawberry.jpg", "Mocktail stroberi asam manis segar."],
    [94, "Semangka Mocktail", 14000, "mocktail", "MOCKTAIL/Semangka.jpg", "Mocktail semangka dingin menyegarkan."],
    // ICE CREAM
    [95, "Melon Float", 15000, "ice-cream", "ICE CREAM/melon_float.jpg", "Minuman melon dengan topping es krim."],
    [96, "Watermelon Float", 15000, "ice-cream", "ICE CREAM/watermelon_float.jpg", "Minuman semangka dengan topping es krim."],
    [97, "Mango Float", 15000, "ice-cream", "ICE CREAM/mango_float.jpg", "Minuman mangga dengan topping es krim."],
    [98, "Strawberry Float", 15000, "ice-cream", "ICE CREAM/strawberry_float.jpg", "Minuman stroberi dengan topping es krim."],
    [99, "Avocado Float", 16000, "ice-cream", "ICE CREAM/avocado_float.jpg", "Minuman alpukat dengan topping es krim."],
    [100, "Cocopandan Float", 15000, "ice-cream", "ICE CREAM/cocopandan_float.jpg", "Minuman cocopandan dengan topping es krim."],
    [101, "Mocca Float", 15000, "ice-cream", "ICE CREAM/mocca_float.jpg", "Minuman mocca dengan topping es krim."],
    [102, "Taro Float", 15000, "ice-cream", "ICE CREAM/taro_float.jpg", "Minuman taro dengan topping es krim."],
    [103, "Red Velvet Float", 15000, "ice-cream", "ICE CREAM/red_velvet_float.jpg", "Minuman red velvet dengan topping es krim."],
    [104, "Matcha Float", 16000, "ice-cream", "ICE CREAM/matcha_float.jpg", "Minuman matcha dengan topping es krim."],
    [105, "Blue Lagoon Float", 16000, "ice-cream", "ICE CREAM/blue_lagon_float.jpg", "Minuman blue lagoon dengan topping es krim."],
    // LAIN-LAIN
    [106, "Kelapa Murni", 10000, "lain-lain", "Lain Lain/Kelapa_murni.jpg", "Air kelapa muda murni segar."],
    [107, "Es Kelapa Murni", 11000, "lain-lain", "Lain Lain/Es_kelapa_murni.jpg", "Es kelapa muda segar tanpa sirup."],
    [108, "Kelapa Sirup", 12000, "lain-lain", "Lain Lain/Kelapa_sirup.jpg", "Es kelapa muda dengan sirup manis."],
    [109, "Kelapa Sirup Susu", 13000, "lain-lain", "Lain Lain/Kelapa_sirup_susu.jpg", "Es kelapa muda sirup dan susu kental manis."],
    [110, "Jeruk Peras Panas", 10000, "lain-lain", "Lain Lain/Jeruk_peras_panas.jpg", "Jeruk peras asli hangat."],
    [111, "Jeruk Peras Dingin", 11000, "lain-lain", "Lain Lain/Jeruk_peras_dingin.jpg", "Es jeruk peras asli segar."],
    [112, "Nipis Madu", 12000, "lain-lain", "Lain Lain/Nipis_Madu.jpg", "Perasan jeruk nipis segar dengan madu."],
    [113, "Coca-Cola", 8000, "lain-lain", "Lain Lain/Coca_cola.jpg", "Coca-Cola dingin."],
    [114, "Coca-Cola Susu", 11000, "lain-lain", "Lain Lain/Coca_cola_susu.jpg", "Es Coca-Cola campur susu creamy."],
    [115, "Sprite", 8000, "lain-lain", "Lain Lain/Sprite.jpg", "Sprite dingin segar."],
    [116, "Sprite Susu", 11000, "lain-lain", "Lain Lain/Sprite_susu.jpg", "Es Sprite campur susu segar."],
    [117, "Fanta", 8000, "lain-lain", "Lain Lain/Fanta.jpg", "Fanta dingin segar."],
    [118, "Fanta Susu", 11000, "lain-lain", "Lain Lain/Fanta_susu.jpg", "Es Fanta merah campur susu."],
    [119, "Extra Joss", 7000, "lain-lain", "Lain Lain/Extra_joss.jpg", "Es Extra Joss segar."],
    [120, "Extra Joss Susu", 10000, "lain-lain", "Lain Lain/Extra_joss_susu.jpg", "Es Extra Joss campur susu."],
    [121, "Fruit Tea", 7000, "lain-lain", "Lain Lain/Fruit_tea.jpg", "Fruit Tea dingin rasa buah."],
    [122, "Tebs Botol Besar", 10000, "lain-lain", "Lain Lain/Tebs_botol_besar.jpg", "Tebs soda teh botol besar dingin."],
    [123, "Redbull", 12000, "lain-lain", "Lain Lain/Redbull.jpg", "Minuman berenergi Redbull dingin."],
    [124, "Sanford", 5000, "lain-lain", "Lain Lain/Sanford.jpg", "Air mineral Sanford."]
];

const initialMenu = MENU_DATA.map(([id, name, price, category, image, description]) => ({
    id,
    name,
    price,
    category,
    available: true,
    image: `Gambar Menu/${image}`,
    description
}));

const credentials = { kasir: "kasir123", pengelola: "pengelola123" };
const roleNames = { pelanggan: "Pelanggan", kasir: "Kasir", pengelola: "Pengelola" };
const roleConfig = {
    kasir: {
        title: "Dashboard kasir",
        description: "Konfirmasi pembayaran, proses pesanan, dan atur ketersediaan menu.",
        tabs: ["Pesanan masuk", "Pesanan aktif", "Ketersediaan menu"]
    },
    pengelola: {
        title: "Rekap transaksi",
        description: "Pantau transaksi dan unduh laporan penjualan.",
        tabs: ["Ringkasan transaksi"]
    }
};

// HELPER DOM & FORMAT
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => `Rp ${Number(value).toLocaleString("id-ID")}`;
const escapeHTML = value => {
    const div = document.createElement("div");
    div.textContent = value ?? "";
    return div.innerHTML;
};

function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, val]) => {
        if (val == null) return;
        if (key === "className") node.className = val;
        else if (key === "textContent") node.textContent = val;
        else if (key.startsWith("data-")) node.setAttribute(key, val);
        else node[key] = val;
    });
    node.append(...children.filter(Boolean));
    return node;
}

const freshDatabase = () => ({ menu: initialMenu.map(item => ({ ...item })), orders: [], seq: 1 });

let database = loadDatabase();
let currentRole = "pelanggan";
let cart = {};
let currentTable = 1;
let paymentMethod = "Tunai";
let activeStaffTab = 0;
let activeCategory = "semua";

// DATABASE LOKAL
function loadDatabase() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved && Array.isArray(saved.menu) && Array.isArray(saved.orders)) {
            saved.menu = initialMenu.map(base => {
                const existing = saved.menu.find(item => item.id === base.id);
                return existing ? { ...base, available: existing.available } : { ...base };
            });
            return saved;
        }
    } catch (error) {
        console.warn("Membuat database baru.", error);
    }
    return freshDatabase();
}

function saveDatabase() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
    } catch {
        window.alert("Penyimpanan browser tidak tersedia.");
    }
}

// NAVIGASI & PERAN
function showView(viewId) {
    $$(".view, .login-view").forEach(view => view.classList.add("hidden"));
    $(viewId).classList.remove("hidden");
}

function updateHeader() {
    $("#role-indicator").textContent = roleNames[currentRole];
    $("#switch-role").textContent = currentRole === "pelanggan" ? "Ganti akses" : "Keluar";
}

function openLogin() {
    currentRole = "pelanggan";
    cart = {};
    updateHeader();
    showView("#login-view");
    $("#login-error").textContent = "";
    $("#staff-password").value = "";
}

function enterRole(role) {
    currentRole = role;
    cart = {};
    activeStaffTab = 0;
    activeCategory = "semua";
    updateHeader();
    if (role === "pelanggan") {
        showView("#customer-view");
        renderCustomer();
    } else {
        showView("#staff-view");
        renderStaff();
    }
}

function handleLogin(event) {
    event.preventDefault();
    const role = $("#staff-role").value;
    if (credentials[role] !== $("#staff-password").value) {
        $("#login-error").textContent = "Kata sandi tidak sesuai. Silakan periksa kembali.";
        return;
    }
    enterRole(role);
}

// TAMPILAN PELANGGAN
function renderCustomer() {
    renderCategoryPills();
    renderMenu();
    renderCart();
    $("#table-number").value = currentTable;
    $("#payment-method").value = paymentMethod;
    renderCustomerTracking();
}

function renderCategoryPills() {
    const container = $("#category-pills");
    container.replaceChildren(
        ...CATEGORIES.map(([key, label]) => {
            const active = key === activeCategory;
            return el("button", {
                type: "button",
                className: `category-pill${active ? " active" : ""}`,
                "data-category": key,
                ariaPressed: String(active),
                textContent: label
            });
        })
    );
}

function renderMenu() {
    const container = $("#menu-grid");
    const template = $("#menu-card-template");
    const items = activeCategory === "semua"
        ? database.menu
        : database.menu.filter(item => item.category === activeCategory);

    container.replaceChildren(
        ...items.map(item => {
            const card = template.content.firstElementChild.cloneNode(true);
            const img = $(".food-image", card);
            img.src = item.image;
            img.alt = item.name;

            const badge = $(".food-status", card);
            badge.textContent = item.available ? "Tersedia" : "Habis";
            badge.classList.toggle("unavailable", !item.available);

            $(".menu-name", card).textContent = item.name;
            $(".menu-price", card).textContent = money(item.price);
            $(".menu-description", card).textContent = item.description;

            const avail = $(".availability", card);
            avail.textContent = item.available ? "● Tersedia" : "● Stok habis";
            avail.classList.toggle("unavailable", !item.available);

            const btn = $(".add-menu", card);
            btn.disabled = !item.available;
            btn.addEventListener("click", () => updateCart(item.id, 1));
            return card;
        })
    );
}

// KERANJANG & PESANAN
function ensureCartEntry(menuId) {
    if (!cart[menuId]) cart[menuId] = { qty: 0, notes: [], customNote: "" };
    return cart[menuId];
}

function updateCart(menuId, change) {
    const item = database.menu.find(menu => menu.id === menuId);
    if (!item || !item.available) return;
    const entry = ensureCartEntry(menuId);
    entry.qty = Math.max(0, entry.qty + change);
    if (entry.qty === 0) delete cart[menuId];
    renderCart();
}

function renderCart() {
    const container = $("#cart-items");
    const selected = database.menu.filter(item => item.available && (cart[item.id]?.qty || 0) > 0);
    let totalQty = 0;
    let totalPrice = 0;

    if (!selected.length) {
        container.replaceChildren(el("p", { className: "empty-cart", textContent: "Keranjang masih kosong. Yuk, pilih menu!" }));
    } else {
        const template = $("#cart-item-template");
        container.replaceChildren(
            ...selected.map(item => {
                const entry = ensureCartEntry(item.id);
                totalQty += entry.qty;
                totalPrice += entry.qty * item.price;

                const row = template.content.firstElementChild.cloneNode(true);
                row.dataset.menuId = item.id;
                $(".cart-item-name", row).textContent = item.name;
                $(".cart-item-price", row).textContent = money(item.price * entry.qty);
                $(".cart-item-qty", row).textContent = entry.qty;
                $$(".note-choices input", row).forEach(cb => { cb.checked = entry.notes.includes(cb.value); });
                $(".custom-note", row).value = entry.customNote;
                return row;
            })
        );
    }

    $("#cart-count").textContent = totalQty;
    $("#cart-total").textContent = money(totalPrice);
    $("#place-holder").disabled = totalPrice === 0;
}

function createOrder() {
    const items = database.menu
        .filter(item => item.available && (cart[item.id]?.qty || 0) > 0)
        .map(item => {
            const entry = cart[item.id];
            return {
                menuId: item.id,
                name: item.name,
                qty: entry.qty,
                price: item.price,
                notes: [...entry.notes],
                customNote: entry.customNote.trim()
            };
        });
    if (!items.length) return;

    const order = {
        id: database.seq++,
        table: Math.max(1, Math.min(100, Number(currentTable) || 1)),
        items,
        total: items.reduce((sum, item) => sum + item.qty * item.price, 0),
        method: paymentMethod,
        paid: false,
        status: "Menunggu pembayaran",
        date: new Date().toISOString()
    };

    database.orders.push(order);
    saveDatabase();
    cart = {};
    renderCustomer();
    showPaymentModal(order);
}

// STRUK & MODAL PEMBAYARAN
function receiptMarkup(order, cashierView = false) {
    const rows = order.items.map(item => {
        const notes = [...(item.notes || []), item.customNote].filter(Boolean).join(", ");
        return `<div class="receipt-item"><div><strong>${item.qty} × ${escapeHTML(item.name)}</strong><small>${notes ? `Catatan: ${escapeHTML(notes)}` : "Tanpa catatan"}</small></div><span>${money(item.qty * item.price)}</span></div>`;
    }).join("");

    return `
        <div class="receipt">
            <div class="receipt-brand">PONSAI</div>
            <p class="receipt-subtitle">Bukti pemesanan</p>
            <div class="receipt-meta">
                <span>No. Pesanan</span><strong>#${order.id}</strong>
                <span>Nomor meja</span><strong>${order.table}</strong>
                <span>Waktu</span><strong>${new Date(order.date).toLocaleString("id-ID")}</strong>
                <span>Pembayaran</span><strong>${escapeHTML(order.method)}</strong>
                <span>Status</span><strong>${order.paid ? "LUNAS" : "MENUNGGU PEMBAYARAN"}</strong>
            </div>
            <hr>${rows}<hr>
            <div class="receipt-total"><span>Total</span><strong>${money(order.total)}</strong></div>
            <p class="receipt-foot">${cashierView ? "Salinan kasir · Simpan sebagai bukti transaksi." : "Terima kasih telah memesan di PonSai."}</p>
        </div>`;
}

function openModal(html) {
    $("#payment-modal-content").innerHTML = html;
    $("#payment-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
}

function closeModal() {
    $("#payment-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
}

function showPaymentModal(order) {
    const isQR = order.method === "QRIS";
    const infoBox = isQR
        ? `<div class="qr-demo"><div class="qr-placeholder"><span>PON<br>SAI</span></div><strong>${money(order.total)}</strong><p>QRIS pembayaran PonSai.</p></div>`
        : `<div class="cash-instruction"><span class="cash-icon">💵</span><strong>Silakan bayar ke kasir</strong><p>Tunjukkan nomor pesanan dan struk berikut kepada kasir. Pesanan diproses setelah pembayaran dikonfirmasi.</p></div>`;

    openModal(`
        <h2 id="payment-modal-title">${isQR ? "Pembayaran QRIS" : "Pembayaran tunai"}</h2>
        <p class="muted">Pesanan #${order.id} · Meja ${order.table}</p>
        ${infoBox}
        <h3>Struk pesanan</h3>
        ${receiptMarkup(order)}
        <div class="modal-actions">
            <button class="button button-outline" type="button" data-modal-action="print" data-order-id="${order.id}">Download struk</button>
            <button class="button button-primary" type="button" data-modal-action="close">Tutup</button>
        </div>`);
}

function showReceiptOnly(order, cashierView = false) {
    openModal(`
        <h2 id="payment-modal-title">${cashierView ? "Struk untuk kasir" : "Struk pesanan"}</h2>
        ${receiptMarkup(order, cashierView)}
        <div class="modal-actions">
            <button class="button button-outline" type="button" data-modal-action="print" data-order-id="${order.id}">Download struk</button>
            <button class="button button-primary" type="button" data-modal-action="close">Tutup</button>
        </div>`);
}

function downloadReceipt(order) {
    const html = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Struk PonSai #${order.id}</title><style>body{font-family:Arial,sans-serif;padding:20px;color:#333}.receipt{max-width:340px;margin:auto}.receipt-brand{text-align:center;font-size:24px;font-weight:bold}.receipt-subtitle,.receipt-foot{text-align:center}.receipt-meta{display:grid;grid-template-columns:1fr 1fr;gap:6px}.receipt-item,.receipt-total{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed #bbb}.receipt-item small{display:block;margin-top:3px}.receipt-total{font-size:18px;font-weight:bold}</style></head><body>${receiptMarkup(order)}</body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const link = el("a", { href: url, download: `Struk-PonSai-${order.id}.html` });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// LACAK PESANAN PELANGGAN
function renderCustomerTracking() {
    const list = $("#customer-tracking-list");
    const paidOrders = database.orders.filter(order => order.paid).slice().reverse();

    if (!paidOrders.length) {
        list.replaceChildren(el("div", { className: "empty-state", textContent: "Belum ada pesanan yang dapat dilacak. Selesaikan pembayaran terlebih dahulu." }));
        return;
    }

    list.replaceChildren(
        ...paidOrders.map(order => {
            const btn = el("button", { className: "button button-outline button-small", type: "button", textContent: "Lihat struk" });
            btn.addEventListener("click", () => showReceiptOnly(order, false));

            return el("article", { className: "tracking-card" },
                el("div", { className: "tracking-info" },
                    el("div", { className: "tracking-heading" },
                        el("strong", { textContent: `Pesanan #${order.id} · Meja ${order.table}` }),
                        el("span", { className: `status-badge${order.status === "Selesai" ? " done" : ""}`, textContent: order.status })
                    ),
                    el("p", { className: "tracking-details", textContent: order.items.map(i => `${i.qty} × ${i.name}`).join(" · ") })
                ),
                el("div", { className: "tracking-actions" },
                    el("strong", { className: "tracking-total", textContent: money(order.total) }),
                    btn
                )
            );
        })
    );
}

// DASHBOARD STAF (KASIR & PENGELOLA)
function renderStaff() {
    const config = roleConfig[currentRole];
    $("#staff-eyebrow").textContent = `PONSAI · ${roleNames[currentRole].toUpperCase()}`;
    $("#staff-title").textContent = config.title;
    $("#staff-description").textContent = config.description;
    $("#dashboard-tag").textContent = roleNames[currentRole];

    $("#staff-tabs").replaceChildren(
        ...config.tabs.map((label, index) => {
            const tab = el("button", {
                type: "button",
                className: `staff-tab${activeStaffTab === index ? " active" : ""}`,
                textContent: label
            });
            tab.addEventListener("click", () => {
                activeStaffTab = index;
                renderStaff();
            });
            return tab;
        })
    );

    renderStaffContent();
}

function renderStaffContent() {
    const content = $("#staff-content");
    content.replaceChildren();

    if (currentRole === "kasir") {
        renderCashierStats(content);
        if (activeStaffTab === 0) renderCashier(content);
        else if (activeStaffTab === 1) renderKitchen(content);
        else renderStock(content);
    } else if (currentRole === "pengelola") {
        renderReport(content);
    }
}

function isToday(value) {
    if (!value) return false;
    const d = new Date(value), now = new Date();
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}

function renderCashierStats(container) {
    const { orders } = database;
    const stats = [
        ["Menunggu konfirmasi", orders.filter(o => !o.paid).length],
        ["Sedang diproses", orders.filter(o => o.paid && o.status !== "Selesai").length],
        ["Selesai hari ini", orders.filter(o => o.status === "Selesai" && isToday(o.completedAt || o.paidAt || o.date)).length],
        ["Pendapatan hari ini", money(orders.filter(o => o.paid && isToday(o.paidAt || o.date)).reduce((s, o) => s + o.total, 0))]
    ];

    container.append(
        el("section", { className: "cashier-stats-grid" },
            ...stats.map(([label, val]) =>
                el("article", { className: "cashier-stat-card" },
                    el("span", { textContent: label }),
                    el("strong", { textContent: val })
                )
            )
        )
    );
}

function createOrderCard(order, actionLabel, actionName) {
    const card = $("#order-card-template").content.firstElementChild.cloneNode(true);
    $(".order-number", card).textContent = `PESANAN #${order.id}`;
    $(".order-title", card).textContent = `Meja ${order.table}`;

    const badge = $(".status-badge", card);
    badge.textContent = order.status;
    badge.classList.toggle("done", order.status === "Selesai" || order.paid);

    $(".order-items", card).innerHTML = order.items.map(item => {
        const notes = [...(item.notes || []), item.customNote].filter(Boolean).join(", ");
        return `<div class="staff-order-item"><strong>${item.qty} × ${escapeHTML(item.name)}</strong>${notes ? `<small>Catatan: ${escapeHTML(notes)}</small>` : ""}</div>`;
    }).join("");

    $(".order-total", card).textContent = money(order.total);
    $(".order-method", card).textContent = order.method;

    if (actionLabel) {
        $(".order-actions", card).append(
            el("button", {
                className: "button button-primary",
                type: "button",
                textContent: actionLabel,
                "data-action": actionName,
                "data-order-id": order.id
            })
        );
    }
    return card;
}

function renderCashier(container) {
    container.append(el("div", { className: "notice", textContent: "Pastikan uang tunai atau pembayaran QRIS benar-benar diterima sebelum menekan tombol konfirmasi pembayaran." }));
    const waiting = database.orders.filter(o => !o.paid);

    if (!waiting.length) {
        container.append(el("div", { className: "empty-state", textContent: "Belum ada pesanan yang menunggu pembayaran." }));
        return;
    }

    container.append(
        el("div", { className: "orders-grid" },
            ...waiting.map(order => {
                const card = createOrderCard(order, "Konfirmasi pembayaran", "confirm-payment");
                $(".order-actions", card).append(
                    el("button", {
                        className: "button button-outline",
                        type: "button",
                        textContent: "Lihat / cetak struk",
                        "data-action": "cashier-receipt",
                        "data-order-id": order.id
                    })
                );
                return card;
            })
        )
    );
}

function renderKitchen(container) {
    const active = database.orders.filter(o => o.paid && o.status !== "Selesai");
    if (!active.length) {
        container.append(el("div", { className: "empty-state", textContent: "Tidak ada pesanan aktif untuk diproses." }));
        return;
    }
    container.append(
        el("div", { className: "orders-grid" },
            ...active.map(o => createOrderCard(o, o.status === "Menunggu diproses" ? "Mulai proses" : "Selesaikan pesanan", "advance-order"))
        )
    );
}

function renderStock(container) {
    container.append(
        el("section", { className: "content-panel" },
            el("h2", { textContent: "Ketersediaan menu" }),
            ...database.menu.map(item =>
                el("div", { className: "stock-row" },
                    el("div", {},
                        el("strong", { textContent: item.name }),
                        el("small", { textContent: money(item.price) })
                    ),
                    el("button", {
                        type: "button",
                        className: "stock-toggle",
                        "data-action": "toggle-stock",
                        "data-menu-id": item.id,
                        textContent: item.available ? "Tersedia · Ubah" : "Habis · Ubah"
                    })
                )
            )
        )
    );
}

function renderReport(container) {
    const paid = database.orders.filter(o => o.paid);
    const revenue = paid.reduce((s, o) => s + o.total, 0);

    const tbody = el("tbody", {},
        ...(paid.length
            ? paid.map(o => el("tr", {},
                ...[ `#${o.id}`, o.table, o.method, money(o.total), o.status, new Date(o.paidAt || o.date).toLocaleString("id-ID") ]
                    .map(text => el("td", { textContent: text }))
            ))
            : [el("tr", {}, el("td", { colSpan: 6, className: "table-empty", textContent: "Belum ada transaksi lunas." }))]
        )
    );

    container.append(
        el("div", { className: "stats-grid" },
            ...[ ["Total transaksi lunas", paid.length], ["Total pendapatan", money(revenue)], ["Pesanan keseluruhan", database.orders.length] ]
                .map(([label, val]) => el("div", { className: "stat-card" }, el("span", { textContent: label }), el("strong", { textContent: val })))
        ),
        el("div", { className: "table-wrap" },
            el("table", {},
                el("thead", {}, el("tr", {}, ...["Pesanan", "Meja", "Metode", "Jumlah", "Status", "Tanggal"].map(h => el("th", { textContent: h })))),
                tbody
            )
        ),
        el("div", { className: "report-actions" },
            el("button", { className: "button button-primary", type: "button", textContent: "Ekspor laporan CSV", "data-action": "export-csv" }),
            el("button", { className: "button button-outline", type: "button", textContent: "Reset data demo", "data-action": "reset-data" })
        )
    );
}

// AKSI STAF & EKSPOR
function handleStaffActions(event) {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const orderId = Number(btn.dataset.orderId);
    const menuId = Number(btn.dataset.menuId);

    switch (btn.dataset.action) {
        case "confirm-payment": {
            const order = database.orders.find(o => o.id === orderId);
            if (order && !order.paid) {
                order.paid = true;
                order.status = "Menunggu diproses";
                order.paidAt = new Date().toISOString();
                saveDatabase();
                renderStaffContent();
            }
            break;
        }
        case "cashier-receipt": {
            const order = database.orders.find(o => o.id === orderId);
            if (order) showReceiptOnly(order, true);
            break;
        }
        case "advance-order": {
            const order = database.orders.find(o => o.id === orderId);
            if (order && order.paid) {
                if (order.status === "Menunggu diproses") order.status = "Diproses";
                else if (order.status === "Diproses") {
                    order.status = "Selesai";
                    order.completedAt = new Date().toISOString();
                }
                saveDatabase();
                renderStaffContent();
            }
            break;
        }
        case "toggle-stock": {
            const item = database.menu.find(m => m.id === menuId);
            if (item) {
                item.available = !item.available;
                if (!item.available) delete cart[item.id];
                saveDatabase();
                renderStaffContent();
            }
            break;
        }
        case "export-csv": {
            const rows = [["Pesanan", "Meja", "Metode", "Jumlah", "Status", "Tanggal"],
                ...database.orders.filter(o => o.paid).map(o => [o.id, o.table, o.method, o.total, o.status, o.paidAt || o.date])];
            const csv = rows.map(r => r.map(v => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\r\n");
            const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
            const link = el("a", { href: url, download: "rekap-santaiorder.csv" });
            document.body.append(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);
            break;
        }
        case "reset-data": {
            if (window.confirm("Hapus seluruh transaksi dan kembalikan menu ke data awal?")) {
                database = freshDatabase();
                saveDatabase();
                renderStaff();
            }
            break;
        }
    }
}

// EVENT LISTENERS
function bindEvents() {
    $("#category-pills").addEventListener("click", event => {
        const btn = event.target.closest("[data-category]");
        if (!btn) return;
        activeCategory = btn.dataset.category;
        renderCategoryPills();
        renderMenu();
    });

    $("#staff-login").addEventListener("submit", handleLogin);
    $("#switch-role").addEventListener("click", openLogin);
    $("#staff-content").addEventListener("click", handleStaffActions);

    $("#cart-items").addEventListener("click", event => {
        const btn = event.target.closest("[data-qty]");
        if (btn) updateCart(Number(btn.closest("[data-menu-id]").dataset.menuId), Number(btn.dataset.qty));
    });

    $("#cart-items").addEventListener("change", event => {
        const row = event.target.closest("[data-menu-id]");
        if (!row) return;
        const entry = ensureCartEntry(Number(row.dataset.menuId));
        if (event.target.matches(".note-choices input")) {
            entry.notes = $$(".note-choices input:checked", row).map(cb => cb.value);
        } else if (event.target.matches(".custom-note")) {
            entry.customNote = event.target.value.slice(0, 160);
        }
    });

    $("#close-payment-modal").addEventListener("click", closeModal);
    $("#payment-modal").addEventListener("click", event => {
        if (event.target.id === "payment-modal") closeModal();
        const btn = event.target.closest("[data-modal-action]");
        if (!btn) return;
        if (btn.dataset.modalAction === "close") closeModal();
        if (btn.dataset.modalAction === "print") {
            const order = database.orders.find(o => o.id === Number(btn.dataset.orderId));
            if (order) downloadReceipt(order);
        }
    });

    document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
    $("#table-number").addEventListener("change", event => {
        currentTable = Math.max(1, Math.min(100, Number(event.target.value) || 1));
        event.target.value = currentTable;
    });
    $("#payment-method").addEventListener("change", event => { paymentMethod = event.target.value; });
    $("#place-holder").addEventListener("click", createOrder);
    $('[data-action="enter-customer"]').addEventListener("click", () => enterRole("pelanggan"));
    $('[data-action="home"]').addEventListener("click", event => {
        event.preventDefault();
        currentRole === "pelanggan" ? enterRole("pelanggan") : openLogin();
    });

    window.addEventListener("storage", event => {
        if (event.key === STORAGE_KEY && event.newValue) {
            try {
                database = JSON.parse(event.newValue);
                currentRole === "pelanggan" ? renderCustomer() : renderStaffContent();
            } catch { /* abaikan error sinkronisasi */ }
        }
    });
}

bindEvents();
updateHeader();
showView("#login-view");