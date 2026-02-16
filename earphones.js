const cardCount = document.querySelector('.card-count');
const iconCard = document.querySelector('.icon-card');
const amountProduct = document.querySelector('.amount-product');
const cardAddedProduct = document.querySelector('.card-added-product')
const addCard = document.querySelector('.add-card')
const minus = document.querySelector('.minus');
const plus = document.querySelector('.plus')
const nameProduct = document.querySelector('.name-product')
plus.addEventListener('click', ()=>{
  amountProduct.innerHTML= +amountProduct.innerHTML +1
})
minus.addEventListener('click', ()=>{
  if(+amountProduct.innerHTML>0){
    amountProduct.innerHTML= +amountProduct.innerHTML -1
  }
  
})
iconCard.addEventListener('click', ()=>{
  cardCount.classList.toggle('hide')
})
const getJson = async () =>{
  const response = await fetch('./data.json')
  const data = await response.json();
  console.log(data);
  const seen = new Set();
  let bool = false;
  addCard.addEventListener('click', ()=>{
    const currentProduct = data.find(e => e.name === nameProduct.innerText);
    
    if(!seen.has(currentProduct)){
      cardAddedProduct.insertAdjacentHTML('beforeend', `
      <div class="card-inf-box flex justify-between items-center">
      <div class="flex gap-2">
          <img width="60px" height="auto" src="${currentProduct.image.desktop}" alt="">
          <div class="flex flex-col">
            <span>${currentProduct.name}</span>
            <span>$ ${currentProduct.price}</span>
          </div>
        </div>
        
        <div
              class="flex items-center gap-7 bg-gray-400 w-fit px-3 py-1 h-full"
            >
              <img class="minus-in-card" src="minus-sign.png" alt="" />
              <span class="amount-product-in-card">${amountProduct.innerText}</span>
              
              <img class="plus-in-card" src="add.png" alt="" />
            </div>
      </div>
      
      `);
      amountProduct.innerText = 1;
      bool = true;
      

    }
    else if(bool){
      const amountProductInCard = document.querySelector('.amount-product-in-card');
      
      amountProductInCard.innerText = +amountProductInCard.innerText + +amountProduct.innerText;
      let bool = false;

    }
    seen.add(currentProduct)
   

    
    
})
cardCount.addEventListener('click', (e)=>{
  if(e.target.classList.contains('minus-in-card')){
    const box = e.target.closest('.card-inf-box');
    const amountEl = box.querySelector('.amount-product-in-card');

    amountEl.innerText = +amountEl.innerText - 1;

    if(+amountEl.innerText < 1){
      box.remove();
      if(cardAddedProduct.children.length === 0){
        seen.clear()
      }
    }
  }

  if(e.target.classList.contains('plus-in-card')){
    const box = e.target.closest('.card-inf-box');
    const amountEl = box.querySelector('.amount-product-in-card');

    amountEl.innerText = +amountEl.innerText + 1;
  }
})

}

getJson()