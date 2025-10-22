// 🛍️ تخزين المنتجات في LocalStorage
let products = JSON.parse(localStorage.getItem('products')) || [];

// 📌 عرض المنتجات في صفحة المنتجات
const productList = document.getElementById('product-list');
if (productList) {
  renderProducts();
}

function renderProducts() {
  productList.innerHTML = '';
  products.forEach((product, index) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price} ل.س</p>
      <button onclick="addToCart(${index})" class="btn">أضف للسلة</button>
    `;
    productList.appendChild(div);
  });
}

// 🛒 عربة التسوق
let cart = [];

function addToCart(index) {
  cart.push(products[index]);
  alert('✅ تم إضافة المنتج إلى السلة');
}

// 🧑‍💻 إضافة منتج من صفحة الادمن
const productForm = document.getElementById('productForm');
if (productForm) {
  productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('productName').value;
    const price = document.getElementById('productPrice').value;
    const image = document.getElementById('productImage').value;

    products.push({ name, price, image });
    localStorage.setItem('products', JSON.stringify(products));
    alert('✅ تم إضافة المنتج بنجاح');
    productForm.reset();
  });
}
