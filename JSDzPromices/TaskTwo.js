let products = JSON.parse(localStorage.getItem("products")) || [];
  
const form = document.getElementById("product-form");
const nameInput = document.getElementById("name");
const priceInput = document.getElementById("price");
const list = document.getElementById("product-list");

// Збереження в localStorage
function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// Відображення карток
function renderProducts() {
  list.innerHTML = "";
  products.forEach((product, index) => {
    const card = document.createElement("div");
    card.style.border = "1px solid #ccc";
    card.style.borderRadius = "10px";
    card.style.padding = "10px";
    card.style.marginBottom = "10px";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";

    card.innerHTML = `
      <div>
        <strong>${product.name}</strong><br>
        <span>${product.price}₴</span>
      </div>
      <button onclick="deleteProduct(${index})" style="background:none; border:none; cursor:pointer; font-size:20px;">&#128465</button>
    `;
    list.appendChild(card);
  });
}

// Додавання товару
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const price = parseFloat(priceInput.value);

  if (!name || isNaN(price)) return;

  products.push({ name, price });
  saveProducts();
  renderProducts();

  form.reset();
});

// Видалення товару з підтвердженням
function deleteProduct(index) {
  const confirmDelete = confirm(`Ви дійсно хочете видалити продукт "${products[index].name}"?`);
  if (confirmDelete) {
    products.splice(index, 1);
    saveProducts();
    renderProducts();
  }
}

// Перший рендер
renderProducts();