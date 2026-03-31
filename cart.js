const products = [
  {id:1,name:"iPhone 13",price:800},
  {id:2,name:"Gaming Laptop",price:1500},
  {id:3,name:"Wireless Headphones",price:200},
  {id:4,name:"Smart Watch",price:250},
  {id:5,name:"Mechanical Keyboard",price:120},
  {id:6,name:"Wireless Mouse",price:60},
  {id:7,name:"Gaming Controller",price:45},
  {id:8,name:" Desktop Computer",price:850}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-items");

function render(){
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item,index)=>{
    const p = products.find(x=>x.id===item.id);
    let itemTotal = p.price * item.qty;
    total += itemTotal;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <h3>${p.name}</h3>
          <p>$${p.price}</p>
          <p>Qty: ${item.qty}</p>
        </div>

        <div>
          <button onclick="inc(${index})">+</button>
          <button onclick="dec(${index})">-</button>
      <button class="remove-btn" onclick="remove(${index})">
      <i class="fas fa-times"></i>
         </button>        </div>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}

function inc(i){
  cart[i].qty++;
  save();
}

function dec(i){
  cart[i].qty--;
  if(cart[i].qty<=0) cart.splice(i,1);
  save();
}

function remove(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  render();
}

function save(){
  localStorage.setItem("cart", JSON.stringify(cart));
  render();
}

render();