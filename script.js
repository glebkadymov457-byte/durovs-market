const products = [
  {name: "Premium 1 Month", price: 2.7},
  {name: "Premium 3 Months", price: 8.1},
  {name: "Premium 1 Year", price: 34},
  {name: "50 Stars", price: 0.7},
  {name: "100 Stars", price: 1.4},
  {name: "250 Stars", price: 3.5},
  {name: "500 Stars", price: 7},
  {name: "1000 Stars", price: 14},
  {name: "5000 Stars", price: 70},
  {name: "10000 Stars", price: 140},
];

const container = document.getElementById('products');

products.forEach(product => {
  const card = document.createElement('div');
  card.classList.add('card');
  card.innerHTML = `
    <h3>${product.name}</h3>
    <p>${product.price} TON</p>
    <button onclick="buy('${product.name}', ${product.price})">Buy</button>
  `;
  container.appendChild(card);
});

function buy(name, price){
  // Здесь можно подключить API криптоплатежей
  alert(`Покупка: ${name} за ${price} TON`);
}