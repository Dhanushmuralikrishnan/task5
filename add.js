const products = [
  { name: "Mobile", category: "electronics", price: 15000, rating: 4.5 },
  { name: "Jeans", category: "fashion", price: 999, rating: 4.2 },
  // more...
];

function displayProducts(data) {
  const container = document.getElementById("productContainer");
  container.innerHTML = data.map(p => `
    <div>
      <h4>${p.name}</h4>
      <p>₹${p.price} | ⭐${p.rating}</p>
    </div>
  `).join('');
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  displayProducts(filtered);
}

function sortProducts() {
  const sortBy = document.getElementById("sortFilter").value;
  const sorted = [...products].sort((a, b) => a[sortBy] - b[sortBy]);
  displayProducts(sorted);
}

displayProducts(products);
