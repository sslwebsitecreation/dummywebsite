const products = [
{ id: 1, name: "T-Shirt", price: 500 },
{ id: 2, name: "Shoes", price: 1500 },
{ id: 3, name: "Watch", price: 2000 }
];

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart");

let cart = [];

function renderProducts() {
products.forEach(p => {
const div = document.createElement("div");
div.className = "product";

```
div.innerHTML = `
  <h3>${p.name}</h3>
  <p>₹${p.price}</p>
  <button onclick="addToCart(${p.id})">Add</button>
`;

productList.appendChild(div);
```

});
}

function addToCart(id) {
const product = products.find(p => p.id === id);
cart.push(product);
renderCart();
}

function renderCart() {
cartList.innerHTML = "";
cart.forEach(item => {
const li = document.createElement("li");
li.textContent = `${item.name} - ₹${item.price}`;
cartList.appendChild(li);
});
}

renderProducts();
