// Dark Mode
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Affiliate products (replace these links with your own)
const products = [
  {
    name: "Wireless Headphones",
    description: "Great sound and long battery life.",
    image: "https://via.placeholder.com/200",
    link: "https://www.amazon.com/dp/B08K2S1P5?tag=YOURAFFILIATEID"
  },
  {
    name: "Gaming Mouse",
    description: "Fast and comfortable.",
    image: "https://via.placeholder.com/200",
    link: "https://www.amazon.com/dp/B07X9Y8F5?tag=YOURAFFILIATEID"
  },
  {
    name: "Smart Watch",
    description: "Track your fitness and notifications.",
    image: "https://via.placeholder.com/200",
    link: "https://www.amazon.com/dp/B07YF5R5?tag=YOURAFFILIATEID"
  }
];

const container = document.getElementById("products");

products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <a href="${product.link}" target="_blank">Buy Now</a>
  `;
  container.appendChild(div);
});
