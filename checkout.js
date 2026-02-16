const cardAddedProduct = document.querySelector('.card-added-product');
const pay = document.querySelector('.pay')

function getCart(){
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function renderCart(){
  const cart = getCart();

  cart.forEach(p=>{
    cardAddedProduct.insertAdjacentHTML('beforeend', `
      <div class="flex justify-between items-center">
        <div class="flex gap-3 items-center">
          <img width="60" src="${p.image}">
          <div>
            <div>${p.name}</div>
            <div>$${p.price}</div>
          </div>
        </div>
        <div>x${p.amount}</div>
      </div>
    `);
  });
}

renderCart();

pay.addEventListener("click", () => {
  localStorage.removeItem("cart"); 
  cardAddedProduct.innerHTML = ""; 
});


