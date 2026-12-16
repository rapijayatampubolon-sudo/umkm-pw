"use strict";

const STORAGE_KEY = "santaiorder";

// ==================================================
// DAFTAR MENU PONSAI
// TAMBAHKAN MENU BARU DENGAN MENYALIN SATU OBJEK MENU
// ==================================================

const initialMenu = [
  // Makanan
  // AYAM
    {
        id: 1,
        name: "Ayam Bakar",
        price: 25000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/ayam_bakar.jpg",
        description: "Harga sudah termasuk nasi"
    },
    {
        id: 2,
        name: "Ayam Sambal Hijau",
        price: 25000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/ayam_cabe_ijo.jpg",
        description: "Harga sudah termasuk nasi"
    },
    {
        id: 3,
        name: "Ayam Goreng",
        price: 25000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/ayam_goreng.jpg",
        description: "Harga sudah termasuk nasi"
    },
    {
        id: 4,
        name: "Ayam Penyet",
        price: 25000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/ayam_penyet.jpg",
        description: "Harga sudah termasuk nasi"
    },
    {
        id: 5,
        name: "Ati Ampela Bakar",
        price: 20000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/ati_ampela_bakar.jpg",
        description: "Harga sudah termasuk nasi"
    },
    {
        id: 6,
        name: "Ati Ampela Goreng",
        price: 20000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/ati_ampela_goreng.jpg",
        description: "Harga sudah termasuk nasi"
    },
    {
        id: 7,
        name: "Sop Ayam",
        price: 25000,
        category: "makanan",
        available: true,
        image: "gambar/AYAM/sop_ayam.jpg",
        description: "Harga sudah termasuk nasi"
    },
    // Nasi dan Mie 
    {
        id: 8,
        name: "Nasi Putih",
        price: 6000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/nasi_putih.jpg",
    },

    {
        id: 9,
        name: "Nasi Goreng",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/nasi_goreng.jpg",
    },
    {
        id: 10,
        name: "Nasi Goreng Kampung",
        price: 20000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/nasi_goreng_kampung.jpg",
    },
    {
        id: 11,
        name: "Nasi Goreng Seafood",
        price: 25000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/nasi_goreng_seafood.jpg",
    },
    {
        id: 12,
        name: "Kwetiau Basah",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/kwetiau_basah.jpg",
    },
    {
        id: 13,
        name: "Kwetiau Kering",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/kwetiau_kering.jpg",
    },
    {
        id: 14,
        name: "Mie Rebus",
        price: 12000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/mie_rebus.jpg",
    },
    {
        id: 15,
        name: "Mie Goreng",
        price: 12000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/mie_goreng.jpg",
    },
    {
        id: 16,
        name: "Bakso Ikan",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/bakso_ikan.jpg",
    },
    {
        id: 17,
        name: "Bakso Daging",
        price: 20000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/bakso_daging.jpg",
    },
    {
        id: 18,
        name: "Tekwan",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/tekwan.jpg",
    },
    {
        id: 19,
        name: "Soto Medan",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/NASI DAN MIE/soto_medan.jpg",
    },
    // IKAN
        {
        id: 20,
        name: "Ikan Lebam",
        price: 0 /Ukuran,
        category: "makanan",
        available: true,
        image: "gambar/IKAN/ikan_lebam.jpg",
        description: "Harga berdasarkan ukuran ikan, sudah termasuk nasi"
    },
        {
        id: 21,
        name: "Ikan Pari",
        price: 0 /Ukuran,
        category: "makanan",
        available: true,
        image: "gambar/IKAN/ikan_pari.jpg",
        description: "Harga berdasarkan ukuran ikan, sudah termasuk nasi"
    },
        {
        id: 22,
        name: "Ikan Putih",
        price:  0 /Ukuran,
        category: "makanan",
        available: true,
        image: "gambar/IKAN/ikan putih.jpg",
        description: "Harga berdasarkan ukuran ikan, sudah termasuk nasi"
    },
        {
        id: 23,
        name: "Ikan Selar",
        price: 0 /Ukuran,
        category: "makanan",
        available: true,
        image: "gambar/IKAN/ikan_selar.jpg",
        description: "Harga berdasarkan ukuran ikan, sudah termasuk nasi"
    },
    // TONGSENG
        {
        id: 24,
        name: "Tongseng Ayam",
        price: 30000,
        category: "makanan",
        available: true,
        image: "gambar/TONGSENG/tongseng_ayam.jpg",
        description: "Harga sudah termasuk nasi"
    },
        {
        id: 25,
        name: "Tongseng Daging",
        price: 40000,
        category: "makanan",
        available: true,
        image: "gambar/TONGSENG/tongseng_daging.jpg",
        description: "Harga sudah termasuk nasi"
    },
    // Sayur dan Tumis
        {
        id: 26,
        name: "Cah Kangkung",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/SAYUR & TUMIS/cah_kangkung.jpg",
    },
    // Seafood
        {
        id: 27,
        name: "Cumi Bakar",
        price: 45000,
        category: "makanan",
        available: true,
        image: "gambar/SEAFOOD/cumi_bakar.jpg",
        description: "Harga sudah termasuk nasi"
    },
    // Cemilan
        {
        id: 28,
        name: "Bakwan",
        price: 12000,
        category: "makanan",
        available: true,
        image: "gambar/CEMINAL/bakwan.jpg",
    },
        {
        id: 29,
        name: "Tahu / Tempe Goreng",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/tahu_tempe_goreng.jpg",
    },
        {
        id: 30,
        name: "Bakso Bakar",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/bakso_bakar.jpg",
    },
        {
        id: 31,
        name: "Pisang Keju",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/pisang_keju.jpg",
    },
        {
        id: 32,
        name: "Tela Tela",
        price: 12000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/tela_tela.jpg",
    },
        {
        id: 33,
        name: "Kentang Goreng",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/kentang_goreng.jpg",
    },
        {
        id: 34,
        name: "Sosis Bakar",
        price: 15000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/sosis bakar.jpg",
    },
        {
        id: 35,
        name: "Cireng",
        price: 12000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/cireng.jpg",
    },
        {
        id: 36,
        name: "Kerupuk Emping",
        price: 10000,
        category: "makanan",
        available: true,
        image: "gambar/CEMILAN/kerupuk_emping.jpg",
    },

    // >>> DUPLIKASI BAGIAN MENU DI BAWAH INI UNTUK MENAMBAHKAN MENU BARU <<<
    // Salin satu objek { ... }, tempel sebelum penutup array, lalu ubah id (unik),
    // name, price, category ("makanan"/"minuman"), emoji, image, dan description.
    // Pastikan koma setelah objek sebelumnya. Jangan menduplikasi template HTML.
    // minuman
    {
        id: 9,
        name: "Nama Minuman",
        price: 10000,
        category: "minuman",
        available: true,
        emoji: "🥤",
        image: "images/minuman-1.jpg",
        description: "Deskripsi minuman"
    }
    
];
const credentials = { kasir: "kasir123", pengelola: "pengelola123" };
const roleNames = { pelanggan: "Pelanggan", kasir: "Kasir", pengelola: "Pengelola" };
const roleConfig = {
  kasir: { title: "Dashboard kasir", description: "Konfirmasi pembayaran, proses pesanan, dan atur ketersediaan menu.", tabs: ["Pesanan masuk", "Pesanan aktif", "Ketersediaan menu"] },
  pengelola: { title: "Rekap transaksi", description: "Pantau transaksi dan unduh laporan penjualan.", tabs: ["Ringkasan transaksi"] }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => `Rp ${Number(value).toLocaleString("id-ID")}`;
const freshDatabase = () => ({ menu: initialMenu.map(item => ({ ...item })), orders: [], seq: 1 });

let database = loadDatabase();
let currentRole = "pelanggan";
let cart = {};
let currentTable = 1;
let paymentMethod = "Tunai";
let activeStaffTab = 0;
let activeCategory = "semua";


function loadDatabase() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (saved && Array.isArray(saved.menu) && Array.isArray(saved.orders)) {

      // Simpan data menu lama berdasarkan ID
      const savedById = new Map(
        saved.menu.map(item => [Number(item.id), item])
      );

      // Sinkronkan menu terbaru dari initialMenu
      const syncedMenu = initialMenu.map(original => {
        const stored = savedById.get(Number(original.id));

        savedById.delete(Number(original.id));

        return {
          ...(stored || {}),
          ...original,
          id: Number(original.id),
          available: stored?.available ?? original.available
        };
      });

      // Pertahankan menu lama yang tidak ada di initialMenu
      const oldMenus = [...savedById.values()];

      saved.menu = [...syncedMenu, ...oldMenus];

      return saved;
    }

  } catch (error) {
    console.warn(
      "Data SantaiOrder tidak dapat dibaca.",
      error
    );
  }

  return freshDatabase();
}

function saveDatabase() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
  } catch (error) {
    console.error("Data tidak dapat disimpan di browser ini.", error);
    window.alert("Penyimpanan browser tidak tersedia. Coba gunakan browser biasa dan pastikan mode privat tidak membatasi penyimpanan.");
  }
}

function showView(viewId) {
  document.querySelectorAll(".view, .login-view").forEach(view => view.classList.add("hidden"));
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
  const password = $("#staff-password").value;
  if (credentials[role] !== password) {
    $("#login-error").textContent = "Kata sandi tidak sesuai. Silakan periksa kembali.";
    return;
  }
  enterRole(role);
}

function renderCustomer() {
  renderMenu();
  renderCart();
  $("#table-number").value = currentTable;
  $("#payment-method").value = paymentMethod;
  renderCustomerTracking();
}

function renderMenu() {
  const container = $("#menu-grid");
  container.replaceChildren();
  const template = $("#menu-card-template");
  /* RENDER KARTU MENU: satu kartu dibuat untuk setiap object pada database.menu. */
  const visibleMenu = activeCategory === "semua"
    ? database.menu
    : database.menu.filter(item => item.category === activeCategory);
  visibleMenu.forEach(item => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.category = item.category || "makanan";
    card.dataset.menuId = item.id;
    const foodImage = $(".food-image", card);

    foodImage.src = item.image || "";
    foodImage.alt = item.name || "Gambar menu";
    $(".food-status", card).textContent = item.available ? "Tersedia" : "Habis";
    $(".food-status", card).classList.toggle("unavailable", !item.available);
    $("h3", card).textContent = item.name;
    $(".menu-price", card).textContent = money(item.price);
    $(".menu-description", card).textContent = item.description || "Menu pilihan PonSai.";
    $(".availability", card).textContent = item.available ? "● Tersedia" : "● Stok habis";
    $(".availability", card).classList.toggle("unavailable", !item.available);
    const addButton = $(".add-menu", card);
    addButton.disabled = !item.available;
    addButton.addEventListener("click", () => updateCart(item.id, 1));
    container.append(card);
  });
}

function cartQuantity(menuId) {
  const value = cart[menuId];
  return typeof value === "number" ? value : (value?.qty || 0);
}

function ensureCartEntry(menuId) {
  if (typeof cart[menuId] === "number") cart[menuId] = { qty: cart[menuId], notes: [], customNote: "" };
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
  container.replaceChildren();
  const selectedItems = database.menu.filter(item => cartQuantity(item.id) > 0 && item.available);
  let totalQuantity = 0;
  let totalPrice = 0;

  if (selectedItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Keranjang masih kosong. Yuk, pilih menu!";
    container.append(empty);
  }

  selectedItems.forEach(item => {
    const entry = ensureCartEntry(item.id);
    const quantity = entry.qty;
    totalQuantity += quantity;
    totalPrice += quantity * item.price;
    const row = $("#cart-item-template").content.firstElementChild.cloneNode(true);
    row.dataset.menuId = item.id;
    $(".cart-item-name", row).textContent = item.name;
    $(".cart-item-price", row).textContent = money(item.price * quantity);
    $(".cart-item-qty", row).textContent = quantity;
    $$(".note-choices input", row).forEach(input => { input.checked = entry.notes.includes(input.value); });
    $(".custom-note", row).value = entry.customNote || "";
    container.append(row);
  });

  $("#cart-count").textContent = totalQuantity;
  $("#cart-total").textContent = money(totalPrice);
  $("#place-holder").disabled = totalPrice === 0;
}

function createOrder() {
  const items = database.menu
    .filter(item => item.available && cartQuantity(item.id) > 0)
    .map(item => {
      const entry = ensureCartEntry(item.id);
      return {
        menuId: item.id, name: item.name, qty: entry.qty, price: item.price,
        notes: [...(entry.notes || [])], customNote: (entry.customNote || "").trim()
      };
    });
  if (!items.length) return;

  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const tableNumber = Math.max(1, Math.min(100, Number(currentTable) || 1));
  const order = {
    id: database.seq++, table: tableNumber, items, total, method: paymentMethod,
    paid: false, status: "Menunggu pembayaran", date: new Date().toISOString()
  };
  database.orders.push(order);
  saveDatabase();
  cart = {};
  renderCustomer();
  showPaymentModal(order);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function receiptMarkup(order, cashierView = false) {
  const itemRows = order.items.map(item => {
    const notes = [...(item.notes || []), item.customNote].filter(Boolean).join(", ");
    return `<div class="receipt-item"><div><strong>${escapeHTML(item.qty)} × ${escapeHTML(item.name)}</strong><small>${notes ? `Catatan: ${escapeHTML(notes)}` : "Tanpa catatan"}</small></div><span>${money(item.qty * item.price)}</span></div>`;
  }).join("");
  return `<div class="receipt" id="receipt-print"><div class="receipt-brand">PONSAI</div><p class="receipt-subtitle">Bukti pemesanan</p><div class="receipt-meta"><span>No. Pesanan</span><strong>#${order.id}</strong><span>Nomor meja</span><strong>${order.table}</strong><span>Waktu</span><strong>${new Date(order.date).toLocaleString("id-ID")}</strong><span>Pembayaran</span><strong>${escapeHTML(order.method)}</strong><span>Status pembayaran</span><strong>${order.paid ? "LUNAS" : "MENUNGGU PEMBAYARAN"}</strong></div><hr>${itemRows}<hr><div class="receipt-total"><span>Total</span><strong>${money(order.total)}</strong></div><p class="receipt-foot">${cashierView ? "Salinan kasir · Simpan sebagai bukti transaksi." : "Terima kasih telah memesan di PonSai."}</p></div>`;
}


function showPaymentModal(order) {
  const content = $("#payment-modal-content");
  const isQR = order.method === "QRIS";

  content.innerHTML = `
    <h2 id="payment-modal-title">
      ${isQR ? "Pembayaran QRIS" : "Pembayaran tunai"}
    </h2>

    <p class="muted">
      Pesanan #${order.id} · Meja ${order.table}
    </p>

    ${
      isQR
        ? `
          <div class="qr-demo">
            <div class="qr-placeholder" aria-label="Ilustrasi QR demo">
              <span>PON<br>SAI</span>
            </div>

            <strong>${money(order.total)}</strong>

            <p>QRIS pembayaran PonSai.</p>
          </div>
        `
        : `
          <div class="cash-instruction">
            <span class="cash-icon">💵</span>

            <strong>Silakan bayar ke kasir</strong>

            <p>
              Tunjukkan nomor pesanan dan struk berikut kepada kasir.
              Pesanan diproses setelah kasir mengonfirmasi pembayaran.
            </p>
          </div>
        `
    }

    <h3>Struk pesanan</h3>

    ${receiptMarkup(order)}

    <div class="modal-actions">

      <button
        class="button button-outline"
        type="button"
        data-modal-action="print">
        Download struk
      </button>

      <button
        class="button button-primary"
        type="button"
        data-modal-action="close">
        Keluar
      </button>

    </div>
  `;

  openPaymentModal();
}

function openPaymentModal() {
  $("#payment-modal").classList.remove("hidden");
  document.body.classList.add("modal-open");
}
function closePaymentModal() {
  $("#payment-modal").classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function printReceipt(order) {

  const receiptHTML = `
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8">
      <title>Struk PonSai #${order.id}</title>

      <style>
        body {
          font-family: Arial, sans-serif;
          padding: 20px;
          color: #333;
          background: #fff;
        }

        .receipt {
          max-width: 340px;
          margin: auto;
        }

        .receipt-brand {
          text-align: center;
          font-size: 24px;
          font-weight: bold;
        }

        .receipt-subtitle,
        .receipt-foot {
          text-align: center;
        }

        .receipt-meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 7px;
        }

        .receipt-item,
        .receipt-total {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 8px 0;
          border-bottom: 1px dashed #bbb;
        }

        .receipt-item small {
          display: block;
          margin-top: 4px;
        }

        .receipt-total {
          font-size: 18px;
          font-weight: bold;
        }
      </style>
    </head>

    <body>
      ${receiptMarkup(order)}
    </body>
    </html>
  `;

  const blob = new Blob(
    [receiptHTML],
    { type: "text/html;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = `Struk-PonSai-${order.id}.html`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}


function renderCustomerTracking() {
  const list = $("#customer-tracking-list");
  if (!list) return;
  list.replaceChildren();
  const orders = database.orders.filter(order => order.paid).slice().reverse();
  if (!orders.length) { list.append(emptyState("Belum ada pesanan yang dapat dilacak. Selesaikan pembayaran terlebih dahulu.")); return; }
  orders.forEach(order => {
    const card = document.createElement("article"); card.className = "tracking-card";
    const title = document.createElement("strong"); title.textContent = `Pesanan #${order.id} · Meja ${order.table}`;
    const status = document.createElement("span"); status.className = "status-badge"; status.textContent = order.status;
    const details = document.createElement("p"); details.textContent = order.items.map(item => `${item.qty} × ${item.name}`).join(" · ");
    const total = document.createElement("strong"); total.textContent = money(order.total);
    const receipt = document.createElement("button"); receipt.className = "button button-outline button-small"; receipt.type = "button"; receipt.textContent = "Lihat struk"; receipt.addEventListener("click", () => { $("#payment-modal-content").innerHTML = `<h2 id="payment-modal-title">Struk pesanan</h2>${receiptMarkup(order)}<div class="modal-actions"><button class="button button-outline" data-modal-action="print" type="button">Cetak struk</button><button class="button button-primary" data-modal-action="close" type="button">Tutup</button></div>`; openPaymentModal(); });
    card.append(title, status, details, total, receipt); list.append(card);
  });
}

/* ORANG 6 - DASHBOARD KASIR, DAPUR, PENGELOLA, LAPORAN, DAN EVENT */
function createOrderCard(order, actionLabel, actionName) {
  const card = $("#order-card-template").content.firstElementChild.cloneNode(true);
  $(".order-number", card).textContent = `PESANAN #${order.id}`;
  $(".order-title", card).textContent = `Meja ${order.table}`;
  const badge = $(".status-badge", card);
  badge.textContent = order.status;
  badge.classList.toggle("done", order.status === "Selesai" || order.paid);
  $(".order-items", card).innerHTML = order.items.map(item => {
    const notes = [...(item.notes || []), item.customNote].filter(Boolean).join(", ");
    return `<div class="staff-order-item"><strong>${escapeHTML(item.qty)} × ${escapeHTML(item.name)}</strong>${notes ? `<small>Catatan: ${escapeHTML(notes)}</small>` : ""}</div>`;
  }).join("");
  $(".order-total", card).textContent = money(order.total);
  $(".order-method", card).textContent = order.method;
  if (actionLabel) {
    const button = document.createElement("button");
    button.className = "button button-primary";
    button.type = "button";
    button.textContent = actionLabel;
    button.dataset.action = actionName;
    button.dataset.orderId = order.id;
    $(".order-actions", card).append(button);
  }
  return card;
}

function renderStaff() {
  const config = roleConfig[currentRole];
  $("#staff-eyebrow").textContent = `PONSAI · ${roleNames[currentRole].toUpperCase()}`;
  $("#staff-title").textContent = config.title;
  $("#staff-description").textContent = config.description;
  $("#dashboard-tag").textContent = roleNames[currentRole];
  renderStaffTabs();
  renderStaffContent();
}

function renderStaffTabs() {
  const tabs = $("#staff-tabs");
  tabs.replaceChildren();
  roleConfig[currentRole].tabs.forEach((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `staff-tab${activeStaffTab === index ? " active" : ""}`;
    button.textContent = label;
    button.addEventListener("click", () => {
      activeStaffTab = index;
      renderStaffTabs();
      renderStaffContent();
    });
    tabs.append(button);
  });
}

function renderStaffContent() {
  const content = $("#staff-content");
  content.replaceChildren();
  if (currentRole === "kasir") {
    // Ringkasan selalu tampil tepat di bawah navbar, pada semua tab kasir.
    renderCashierStats(content);
    if (activeStaffTab === 0) renderCashier(content);
    else if (activeStaffTab === 1) renderKitchen(content);
    else renderStock(content);
  }
  if (currentRole === "pengelola") renderReport(content);
}

// =========================================================
// RINGKASAN DASHBOARD KASIR
// Menghitung data dari pesanan yang tersimpan di database.
// =========================================================
function isToday(value) {
  if (!value) return false;
  const date = new Date(value);
  const now = new Date();
  return date.getFullYear() === now.getFullYear()
    && date.getMonth() === now.getMonth()
    && date.getDate() === now.getDate();
}

function renderCashierStats(container) {
  const orders = database.orders;
  const waiting = orders.filter(order => !order.paid).length;
  const processing = orders.filter(order => order.paid && order.status !== "Selesai").length;
  const completedToday = orders.filter(order => order.status === "Selesai" && isToday(order.completedAt || order.paidAt || order.date)).length;
  const revenueToday = orders
    .filter(order => order.paid && isToday(order.paidAt || order.date))
    .reduce((total, order) => total + Number(order.total || 0), 0);

  const stats = [
    ["Menunggu konfirmasi", waiting],
    ["Sedang diproses", processing],
    ["Selesai hari ini", completedToday],
    ["Pendapatan hari ini", money(revenueToday)]
  ];
  const grid = document.createElement("section");
  grid.className = "cashier-stats-grid";
  grid.setAttribute("aria-label", "Ringkasan aktivitas kasir hari ini");
  stats.forEach(([label, value]) => {
    const card = document.createElement("article");
    card.className = "cashier-stat-card";
    const title = document.createElement("span");
    title.textContent = label;
    const number = document.createElement("strong");
    number.textContent = value;
    card.append(title, number);
    grid.append(card);
  });
  container.append(grid);
}

function renderCashier(container) {
  const notice = document.createElement("div");
  notice.className = "notice";
  notice.textContent = "Pastikan uang tunai atau pembayaran QRIS benar-benar diterima sebelum menekan tombol konfirmasi pembayaran.";
  container.append(notice);
  const orders = database.orders.filter(order => !order.paid);
  if (!orders.length) {
    container.append(emptyState("Belum ada pesanan yang menunggu pembayaran."));
    return;
  }
  const grid = document.createElement("div");
  grid.className = "orders-grid";
  orders.forEach(order => {
    const card = createOrderCard(order, "Konfirmasi pembayaran", "confirm-payment");
    const receiptButton = document.createElement("button"); receiptButton.type = "button"; receiptButton.className = "button button-outline"; receiptButton.textContent = "Lihat / cetak struk"; receiptButton.dataset.action = "cashier-receipt"; receiptButton.dataset.orderId = order.id;
    $(".order-actions", card).append(receiptButton);
    grid.append(card);
  });
  container.append(grid);
}

function renderKitchen(container) {
  const activeOrders = database.orders.filter(order => order.paid && order.status !== "Selesai");
  const heading = document.createElement("h2");
  heading.textContent = "Pesanan aktif";
  container.append(heading);
  if (!activeOrders.length) {
    container.append(emptyState("Tidak ada pesanan aktif untuk diproses."));
    return;
  }
  const grid = document.createElement("div");
  grid.className = "orders-grid";
  activeOrders.forEach(order => {
    const label = order.status === "Menunggu diproses" ? "Mulai proses" : "Selesaikan pesanan";
    grid.append(createOrderCard(order, label, "advance-order"));
  });
  container.append(grid);
}

function renderStock(container) {
  const panel = document.createElement("section");
  panel.className = "content-panel";
  const heading = document.createElement("h2");
  heading.textContent = "Ketersediaan menu";
  panel.append(heading);
  const list = document.createElement("div");
  list.className = "stock-list";
  database.menu.forEach(item => {
    const row = document.createElement("div");
    row.className = "stock-row";
    const info = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const price = document.createElement("small");
    price.textContent = money(item.price);
    info.append(name, price);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "stock-toggle";
    button.dataset.action = "toggle-stock";
    button.dataset.menuId = item.id;
    button.textContent = item.available ? "Tersedia · Ubah" : "Habis · Ubah";
    row.append(info, button);
    list.append(row);
  });
  panel.append(list);
  container.append(panel);
}

function renderReport(container) {
  const paidOrders = database.orders.filter(order => order.paid);
  const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);
  const stats = document.createElement("div");
  stats.className = "stats-grid";
  [
    ["Total transaksi lunas", paidOrders.length],
    ["Total pendapatan", money(revenue)],
    ["Pesanan keseluruhan", database.orders.length]
  ].forEach(([label, value]) => {
    const card = document.createElement("div");
    card.className = "stat-card";
    const caption = document.createElement("span");
    caption.textContent = label;
    const number = document.createElement("strong");
    number.textContent = value;
    card.append(caption, number);
    stats.append(card);
  });
  container.append(stats);

  const tableWrap = document.createElement("div");
  tableWrap.className = "table-wrap";
  const table = document.createElement("table");
  table.innerHTML = "<thead><tr><th>Pesanan</th><th>Meja</th><th>Metode</th><th>Jumlah</th><th>Status</th><th>Tanggal</th></tr></thead>";
  const tbody = document.createElement("tbody");
  if (!paidOrders.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.className = "table-empty";
    cell.textContent = "Belum ada transaksi lunas.";
    row.append(cell);
    tbody.append(row);
  } else {
    paidOrders.forEach(order => {
      const row = document.createElement("tr");
      const values = [
        `#${order.id}`, order.table, order.method, money(order.total), order.status,
        new Date(order.paidAt || order.date).toLocaleString("id-ID")
      ];
      values.forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      tbody.append(row);
    });
  }
  table.append(tbody);
  tableWrap.append(table);
  container.append(tableWrap);

  const actions = document.createElement("div");
  actions.className = "report-actions";
  const exportButton = document.createElement("button");
  exportButton.className = "button button-primary";
  exportButton.textContent = "Ekspor laporan CSV";
  exportButton.dataset.action = "export-csv";
  const resetButton = document.createElement("button");
  resetButton.className = "button button-outline";
  resetButton.textContent = "Reset data demo";
  resetButton.dataset.action = "reset-data";
  actions.append(exportButton, resetButton);
  container.append(actions);
}

function emptyState(message) {
  const element = document.createElement("div");
  element.className = "empty-state";
  element.textContent = message;
  return element;
}

function confirmPayment(orderId) {
  const order = database.orders.find(item => item.id === orderId);
  if (!order || order.paid) return;
  order.paid = true;
  order.status = "Menunggu diproses";
  order.paidAt = new Date().toISOString();
  saveDatabase();
  renderStaffContent();
}

function advanceOrder(orderId) {
  const order = database.orders.find(item => item.id === orderId);
  if (!order || !order.paid) return;
  if (order.status === "Menunggu diproses") order.status = "Diproses";
  else if (order.status === "Diproses") {
    order.status = "Selesai";
    order.completedAt = new Date().toISOString();
  }
  saveDatabase();
  renderStaffContent();
}

function toggleStock(menuId) {
  const item = database.menu.find(menu => menu.id === menuId);
  if (!item) return;
  item.available = !item.available;
  if (!item.available) delete cart[item.id];
  saveDatabase();
  renderStaffContent();
}

function exportCSV() {
  const rows = [["Pesanan", "Meja", "Metode", "Jumlah", "Status", "Tanggal"]];
  database.orders.filter(order => order.paid).forEach(order => {
    rows.push([order.id, order.table, order.method, order.total, order.status, order.paidAt || order.date]);
  });
  const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "rekap-santaiorder.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function resetDemo() {
  if (!window.confirm("Hapus seluruh transaksi dan kembalikan menu ke data awal?")) return;
  database = freshDatabase();
  saveDatabase();
  renderStaff();
}

function handleStaffActions(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const orderId = Number(button.dataset.orderId);
  const menuId = Number(button.dataset.menuId);
  switch (button.dataset.action) {
    case "confirm-payment": confirmPayment(orderId); break;
    case "cashier-receipt": { const order = database.orders.find(item => item.id === orderId); if (order) { $("#payment-modal-content").innerHTML = `<h2 id="payment-modal-title">Struk untuk kasir</h2>${receiptMarkup(order, true)}<div class="modal-actions"><button class="button button-outline" data-modal-action="print" type="button">Cetak struk</button><button class="button button-primary" data-modal-action="close" type="button">Tutup</button></div>`; openPaymentModal(); } break; }
    case "advance-order": advanceOrder(orderId); break;
    case "toggle-stock": toggleStock(menuId); break;
    case "export-csv": exportCSV(); break;
    case "reset-data": resetDemo(); break;
  }
}

function bindEvents() {
  /* FILTER KATEGORI MENU: tombol Semua menu / Makanan / Minuman. */
  $(".category-pills").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    $$(".category-pill").forEach(pill => {
      const selected = pill === button;
      pill.classList.toggle("active", selected);
      pill.setAttribute("aria-pressed", String(selected));
    });
    renderMenu();
  });

  $("#staff-login").addEventListener("submit", handleLogin);
  $("#switch-role").addEventListener("click", openLogin);
  $("#staff-content").addEventListener("click", handleStaffActions);
  $("#cart-items").addEventListener("click", event => {
    const button = event.target.closest("[data-qty]");
    if (!button) return;
    const row = button.closest("[data-menu-id]");
    updateCart(Number(row.dataset.menuId), Number(button.dataset.qty));
  });
  $("#cart-items").addEventListener("change", event => {
    const row = event.target.closest("[data-menu-id]"); if (!row) return;
    const entry = ensureCartEntry(Number(row.dataset.menuId));
    if (event.target.matches('.note-choices input')) {
      entry.notes = $$('.note-choices input:checked', row).map(input => input.value);
    } else if (event.target.matches('.custom-note')) { entry.customNote = event.target.value.slice(0, 160); }
  });
  $("#close-payment-modal").addEventListener("click", closePaymentModal);
  $("#payment-modal").addEventListener("click", event => {
    if (event.target.id === "payment-modal") closePaymentModal();
    const action = event.target.closest('[data-modal-action]')?.dataset.modalAction;
    if (action === "close") closePaymentModal();
    if (action === "print") { const orderId = Number($("#payment-modal-content .receipt-meta strong")?.textContent?.replace("#", "")); const order = database.orders.find(item => item.id === orderId) || database.orders.at(-1); if (order) printReceipt(order); }
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closePaymentModal(); });
  $("#table-number").addEventListener("change", event => {
    currentTable = Math.max(1, Math.min(100, Number(event.target.value) || 1));
    event.target.value = currentTable;
  });
  $("#payment-method").addEventListener("change", event => { paymentMethod = event.target.value; });
  $("#place-holder").addEventListener("click", createOrder);
  $('[data-action="enter-customer"]').addEventListener("click", () => enterRole("pelanggan"));
  $('[data-action="home"]').addEventListener("click", event => {
    event.preventDefault();
    if (currentRole === "pelanggan") enterRole("pelanggan");
    else openLogin();
  });
  window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY && event.newValue) {
      try {
        database = JSON.parse(event.newValue);
        if (currentRole === "pelanggan") renderCustomer();
        else renderStaffContent();
      } catch (error) { console.warn("Sinkronisasi data gagal.", error); }
    }
  });
}

bindEvents();
updateHeader();
showView("#login-view");