const products = [
  {
    id: 1,
    name: "iPhone 13",
    price: 800,
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a",
    description: "Premium Apple smartphone with high performance camera."
  },
  {
    id: 2,
    name: "Gaming Laptop",
    price: 1500,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    description: "High-performance laptop for gaming and work."
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 200,
    // image: "https://images.unsplash.com/photo-1518444027563-1b9cdb3c1e2b",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=1200&q=80",
    description: "Noise cancelling over-ear headphones."
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 250,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=80",
    description: "Track fitness, heart rate and notifications."
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 120,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=80",
    description: "RGB mechanical keyboard for gaming."
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 60,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=80",
    description: "Ergonomic wireless mouse for daily use."
  },  {
    id: 7,
    name: "Gaming Controller",
    price: 45,
    image: " https://images.unsplash.com/photo-1593118247619-e2d6f056869e?auto=format&fit=crop&w=1200&q=80",
    description: "Ergonomic wireless controller for smooth gaming."
  },  {
    id: 8,
    name: "Desktop Computer",
    price: 850,
    image: " https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=80",
    description:" High performance desktop for multitasking work.",
  }
];

/* DISPLAY PRODUCTS */
const container = document.getElementById("product-list") || document.getElementById("featured");

if(container){
  products.forEach(p=>{
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="viewDetails(${p.id})">Details</button>
        <button onclick="addToCart(${p.id})">Add to cart</button>
      </div>
    `;
  });
}

/* DETAILS */
function viewDetails(id){
  localStorage.setItem("productId", id);
  window.location.href = "product.html";
}

/* CART LOGIC (SECURE STRUCTURE) */
function addToCart(id){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find(p=>p.id===id);

  if(item){
    item.qty++;
  } else {
    cart.push({id:id, qty:1});
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added!");
}