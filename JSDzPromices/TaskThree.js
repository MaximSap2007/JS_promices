// Дані про продукти
const products = [
    {
        id: 1,
        title: "Смартфон Samsung",
        description: "Новий флагман з потрійною камерою",
        price: 15999,
        category: "electronics",
        rating: "★★★★☆",
        dateAdded: "2024-01-15"
    },
    {
        id: 2,
        title: "Ноутбук Dell",
        description: "Потужний ноутбук для роботи та ігор",
        price: 25999,
        category: "electronics",
        rating: "★★★★★",
        dateAdded: "2024-01-10"
    },
    {
        id: 3,
        title: "Футболка чоловіча",
        description: "Зручна бавовняна футболка",
        price: 499,
        category: "clothing",
        rating: "★★★☆☆",
        dateAdded: "2024-01-20"
    },
    {
        id: 4,
        title: "Книга JavaScript",
        description: "Сучасний посібник з програмування",
        price: 899,
        category: "books",
        rating: "★★★★☆",
        dateAdded: "2024-01-05"
    },
    {
        id: 5,
        title: "Кава в зернах",
        description: "Ароматна кава з Бразилії",
        price: 349,
        category: "food",
        rating: "★★★★★",
        dateAdded: "2024-01-18"
    },
    {
        id: 6,
        title: "Кросівки спортивні",
        description: "Зручне взуття для бігу",
        price: 1299,
        category: "clothing",
        rating: "★★★★☆",
        dateAdded: "2024-01-12"
    }
];

// Категорії для фільтра
const categories = [
    { value: "", text: "Всі категорії" },
    { value: "electronics", text: "Електроніка" },
    { value: "clothing", text: "Одяг" },
    { value: "books", text: "Книги" },
    { value: "food", text: "Їжа" }
];

// Ініціалізація
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    renderProducts(products);
    setupEventListeners();
});

// Ініціалізація фільтрів
function initializeFilters() {
    const categoryFilter = document.getElementById('category-filter');
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category.value;
        option.textContent = category.text;
        categoryFilter.appendChild(option);
    });
}

// Рендер продуктів
function renderProducts(productsToRender) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const categoryText = categories.find(cat => cat.value === product.category)?.text || product.category;
        
        productCard.innerHTML = `
            <div class="product-category">${categoryText}</div>
            <div class="product-image">Зображення товару</div>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="rating">${product.rating}</div>
            <div class="product-price">${product.price} грн</div>
            <button class="delete-btn" onclick="deleteProduct(${product.id})">Видалити</button>
        `;
        
        container.appendChild(productCard);
    });
}

// Налаштування слухачів подій
function setupEventListeners() {
    const categoryFilter = document.getElementById('category-filter');
    const searchInput = document.getElementById('search-input');
    const sortOption = document.getElementById('sort-option');
    
    categoryFilter.addEventListener('change', applyFilters);
    searchInput.addEventListener('input', applyFilters);
    sortOption.addEventListener('change', applyFilters);
}

// Застосування фільтрів
function applyFilters() {
    const categoryValue = document.getElementById('category-filter').value;
    const searchValue = document.getElementById('search-input').value.toLowerCase();
    const sortValue = document.getElementById('sort-option').value;
    
    let filteredProducts = [...products];
    
    // Фільтрація по категорії
    if (categoryValue) {
        filteredProducts = filteredProducts.filter(product => product.category === categoryValue);
    }
    
    // Фільтрація по пошуку
    if (searchValue) {
        filteredProducts = filteredProducts.filter(product => 
            product.title.toLowerCase().includes(searchValue) || 
            product.description.toLowerCase().includes(searchValue)
        );
    }
    
    // Сортування
    filteredProducts = sortProducts(filteredProducts, sortValue);
    
    renderProducts(filteredProducts);
}

// Сортування продуктів
function sortProducts(products, sortType) {
    const sortedProducts = [...products];
    
    switch (sortType) {
        case 'price-asc':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'newest':
            return sortedProducts.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        case 'oldest':
            return sortedProducts.sort((a, b) => new Date(a.dateAdded) - new Date(b.dateAdded));
        default:
            return sortedProducts;
    }
}

// Видалення продукту
function deleteProduct(productId) {
    const index = products.findIndex(product => product.id === productId);
    if (index !== -1) {
        products.splice(index, 1);
        applyFilters();
    }
}