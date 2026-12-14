"use strict";

const STORAGE_KEY = "santaiorder_demo_v1";
const initialMenu = [
  { id: 1, name: "Nasi Goreng", price: 18000, available: true, emoji: "🍛", description: "Nasi goreng spesial dengan bumbu pilihan." },
  { id: 2, name: "Ayam Penyet", price: 22000, available: true, emoji: "🍗", description: "Ayam gurih dengan sambal dan lalapan." },
  { id: 3, name: "Mie Goreng", price: 16000, available: true, emoji: "🍜", description: "Mie goreng hangat dengan topping pilihan." },
  { id: 4, name: "Es Teh", price: 5000, available: true, emoji: "🥤", description: "Teh segar untuk menemani santaimu." },
  { id: 5, name: "Kopi Susu", price: 12000, available: true, emoji: "☕", description: "Perpaduan kopi dan susu yang lembut." }
];
const credentials = { kasir: "kasir123", dapur: "dapur123", pengelola: "pengelola123" };
const roleNames = { pelanggan: "Pelanggan", kasir: "Kasir", dapur: "Dapur", pengelola: "Pengelola" };
const roleConfig = {
  kasir: { title: "Konfirmasi pembayaran", description: "Periksa pesanan dan konfirmasi pembayaran pelanggan.", tabs: ["Pesanan masuk"] },
  dapur: { title: "Monitor dapur", description: "Kelola proses pesanan dan ketersediaan menu.", tabs: ["Pesanan aktif", "Ketersediaan menu"] },
  pengelola: { title: "Rekap transaksi", description: "Pantau transaksi dan unduh laporan penjualan.", tabs: ["Ringkasan transaksi"] }
};

const $ = (selector, root = document) => root.querySelector(selector);
const money = value => `Rp ${Number(value).toLocaleString("id-ID")}`;
const freshDatabase = () => ({ menu: initialMenu.map(item => ({ ...item })), orders: [], seq: 1 });

let database = loadDatabase();
let currentRole = "pelanggan";
let cart = {};
let currentTable = 1;
let paymentMethod = "Tunai";
let activeStaffTab = 0;

function loadDatabase() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.menu) && Array.isArray(saved.orders)) {
      // Menambahkan atribut visual bila data berasal dari versi demo sebelumnya.
      saved.menu = saved.menu.map(item => {
        const original = initialMenu.find(menu => menu.id === item.id) || {};
        return { ...original, ...item };
      });
      return saved;
    }
  } catch (error) {
    console.warn("Data SantaiOrder tidak dapat dibaca. Data demo baru dibuat.", error);
  }
  return freshDatabase();
}

function saveDatabase() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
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
}

function renderMenu() {
  const container = $("#menu-grid");
  container.replaceChildren();
  const template = $("#menu-card-template");
  database.menu.forEach(item => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.menuId = item.id;
    $(".food-emoji", card).textContent = item.emoji || "🍽️";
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

function updateCart(menuId, change) {
  const item = database.menu.find(menu => menu.id === menuId);
  if (!item || !item.available) return;
  cart[menuId] = Math.max(0, (cart[menuId] || 0) + change);
  if (cart[menuId] === 0) delete cart[menuId];
  renderCart();
}

function renderCart() {
  const container = $("#cart-items");
  container.replaceChildren();
  const selectedItems = database.menu.filter(item => cart[item.id] > 0 && item.available);
  let totalQuantity = 0;
  let totalPrice = 0;

  if (selectedItems.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-cart";
    empty.textContent = "Keranjang masih kosong. Yuk, pilih menu!";
    container.append(empty);
  }

  selectedItems.forEach(item => {
    const quantity = cart[item.id];
    totalQuantity += quantity;
    totalPrice += quantity * item.price;
    const row = $("#cart-item-template").content.firstElementChild.cloneNode(true);
    row.dataset.menuId = item.id;
    $(".cart-item-name", row).textContent = item.name;
    $(".cart-item-price", row).textContent = money(item.price * quantity);
    $(".cart-item-qty", row).textContent = quantity;
    container.append(row);
  });

  $("#cart-count").textContent = totalQuantity;
  $("#cart-total").textContent = money(totalPrice);
  $("#place-holder").disabled = totalPrice === 0;
}

function createOrder() {
  const items = database.menu
    .filter(item => item.available && cart[item.id] > 0)
    .map(item => ({ name: item.name, qty: cart[item.id], price: item.price }));
  if (!items.length) return;

  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const tableNumber = Math.max(1, Math.min(100, Number(currentTable) || 1));
  database.orders.push({
    id: database.seq++,
    table: tableNumber,
    items,
    total,
    method: paymentMethod,
    paid: false,
    status: "Menunggu pembayaran",
    date: new Date().toISOString()
  });
  saveDatabase();
  cart = {};
  renderCustomer();
  window.alert("Pesanan berhasil dicatat. Silakan lakukan pembayaran kepada kasir.");
}