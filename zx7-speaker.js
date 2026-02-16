const cardCount = document.querySelector('.card-count');
const iconCard = document.querySelector('.icon-card');
const amountProduct = document.querySelector('.amount-product');
const cardAddedProduct = document.querySelector('.card-added-product');
const addCard = document.querySelector('.add-card');
const minus = document.querySelector('.minus');
const plus = document.querySelector('.plus');
const nameProduct = document.querySelector('.name-product');

plus.addEventListener('click', ()=>{
  amountProduct.innerHTML = +amountProduct.innerHTML + 1;
});

minus.addEventListener('click', ()=>{
  if(+amountProduct.innerHTML > 0){
    amountProduct.innerHTML = +amountProduct.innerHTML - 1;
  }
});

iconCard.addEventListener('click', ()=>{
  cardCount.classList.toggle('hide');
});



function getCart(){
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart){
  localStorage.setItem('cart', JSON.stringify(cart));
}



function renderSavedCart(){
  const cart = getCart();

  cart.forEach(p=>{
    cardAddedProduct.insertAdjacentHTML('beforeend', `
      <div class="card-inf-box flex justify-between items-center">
        <div class="flex gap-2">
          <img width="60px" src="${p.image}">
          <div class="flex flex-col">
            <span>${p.name}</span>
            <span>$ ${p.price}</span>
          </div>
        </div>

        <div class="flex items-center gap-7 bg-gray-400 px-3 py-1">
          <img class="minus-in-card" src="minus-sign.png">
          <span class="amount-product-in-card">${p.amount}</span>
          <img class="plus-in-card" src="add.png">
        </div>
      </div>
    `);
  });
}

renderSavedCart();


const getJson = async () =>{
  const response = await fetch('./data.json');
  const data = await response.json();

  const seen = new Set();

  addCard.addEventListener('click', ()=>{

    const currentProduct = data.find(e => e.name === nameProduct.innerText);

  
    let cart = getCart();

    const existing = cart.find(p => p.name === currentProduct.name);

    if(existing){
      existing.amount += +amountProduct.innerText;
    } else {
      cart.push({
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.image.desktop,
        amount: +amountProduct.innerText
      });
    }

    saveCart(cart);

  
    if(!seen.has(currentProduct)){
      cardAddedProduct.insertAdjacentHTML('beforeend', `
      <div class="card-inf-box flex justify-between items-center">
        <div class="flex gap-2">
          <img width="60px" src="${currentProduct.image.desktop}">
          <div class="flex flex-col">
            <span>${currentProduct.name}</span>
            <span>$ ${currentProduct.price}</span>
          </div>
        </div>

        <div class="flex items-center gap-7 bg-gray-400 px-3 py-1">
          <img class="minus-in-card" src="minus-sign.png">
          <span class="amount-product-in-card">${amountProduct.innerText}</span>
          <img class="plus-in-card" src="add.png">
        </div>
      </div>
      `);

      amountProduct.innerText = 1;
    }

    seen.add(currentProduct);
  });


  cardCount.addEventListener('click', (e)=>{

    let cart = getCart();

    if(e.target.classList.contains('minus-in-card')){
      const box = e.target.closest('.card-inf-box');
      const amountEl = box.querySelector('.amount-product-in-card');
      const name = box.querySelector('span').innerText;

      amountEl.innerText = +amountEl.innerText - 1;

      const item = cart.find(p => p.name === name);
      if(item) item.amount--;

      if(+amountEl.innerText < 1){
        box.remove();
        cart = cart.filter(p => p.name !== name);
      }

      saveCart(cart);
    }

    if(e.target.classList.contains('plus-in-card')){
      const box = e.target.closest('.card-inf-box');
      const amountEl = box.querySelector('.amount-product-in-card');
      const name = box.querySelector('span').innerText;

      amountEl.innerText = +amountEl.innerText + 1;

      const item = cart.find(p => p.name === name);
      if(item) item.amount++;

      saveCart(cart);
    }
  });

}

getJson();
