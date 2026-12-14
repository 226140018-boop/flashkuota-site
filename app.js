const packages = [
  { operator: "Telkomsel", name: "Telkomsel 5 GB / 28 Hari", detail: "Kuota Utama Nasional 24 Jam", price: 25000 },
  { operator: "Telkomsel", name: "Telkomsel 15 GB / 28 Hari", detail: "Kuota Internet + Nelpon Sepuasnya", price: 52000 },
  { operator: "Indosat", name: "Indosat Freedom 10 GB / 28 Hari", detail: "Full Kuota Utama 24 Jam", price: 30000 },
  { operator: "Indosat", name: "Indosat Freedom 25 GB / 28 Hari", detail: "Kuota Besar Anti-Lemot", price: 55000 },
  { operator: "XL / Axis", name: "XL Xtra Combo 12 GB / 28 Hari", detail: "Kuota Utama + Bonus Aplikasi", price: 34000 },
  { operator: "XL / Axis", name: "Axis Bronet 8 GB / 28 Hari", detail: "Kuota 24 Jam Semua Jaringan", price: 24000 },
  { operator: "Tri / Smartfren", name: "Tri Happy 14 GB / 28 Hari", detail: "Kuota Full 24 Jam Nasional", price: 32000 },
  { operator: "Tri / Smartfren", name: "Smartfren Unlimited / 28 Hari", detail: "Akses Internet Tanpa Batas 24 Jam", price: 45000 }
];

const operatorFilters = ["Semua Operator", "Telkomsel", "Indosat", "XL / Axis", "Tri / Smartfren"];
const filters = document.getElementById("filters");
const packageList = document.getElementById("packages");
const emptyMessage = document.getElementById("empty");
let activeFilter = "Semua Operator";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);
}

function renderFilters() {
  filters.replaceChildren();
  operatorFilters.forEach((operator) => {
    const button = document.createElement("button");
    button.className = "filter";
    button.type = "button";
    button.textContent = operator;
    button.setAttribute("aria-pressed", String(operator === activeFilter));
    button.addEventListener("click", () => {
      activeFilter = operator;
      renderFilters();
      renderPackages();
    });
    filters.append(button);
  });
}

function renderPackages() {
  packageList.replaceChildren();
  const visiblePackages = packages.filter((item) => activeFilter === "Semua Operator" || item.operator === activeFilter);
  emptyMessage.hidden = visiblePackages.length > 0;

  visiblePackages.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const operator = document.createElement("span");
    operator.className = "operator";
    operator.textContent = item.operator;
    const title = document.createElement("h3");
    title.textContent = item.name;
    const detail = document.createElement("p");
    detail.textContent = item.detail;
    const price = document.createElement("div");
    price.className = "price";
    price.textContent = formatPrice(item.price);
    const order = document.createElement("a");
    order.className = "button";
    order.textContent = "Tanyakan paket ini";
    order.href = `https://wa.me/6281378549942?text=${encodeURIComponent(`Halo Admin FlashKuota, saya ingin mengecek ketersediaan ${item.name} dengan harga tercantum ${formatPrice(item.price)}. Mohon konfirmasi detail pemesanan.`)}`;
    order.target = "_blank";
    order.rel = "noopener noreferrer";

    card.append(operator, title, detail, price, order);
    packageList.append(card);
  });
}

renderFilters();
renderPackages();
