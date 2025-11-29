let pr = document.querySelector('.pro')
let cartBtn = document.querySelector('#cartBtn')
let cartModal = document.querySelector('#cartModal')
let closeCart = document.querySelector('#closeCart')
let cartItems = document.querySelector('#cartItems')
let cartTotal = document.querySelector('#cartTotal')

function milk(pro, index) {
   return `
     <div class="pro-card">
          <img src="${pro.img}" class="pro-img" />
          <p class="pro-title">${pro.title}</p>
          <span class="pro-price">${pro.som} сом</span>
          <span class="pro-gramm">${pro.gram} gr</span>
          <button class="pro-btn" data-index='${index}' onclick="clickPro(event)">В корзину</button>
          <button class="fav-btn" onclick="addToFav(${index})">♥</button>
     </div> 
   `
}


function retu(menu) {
   let a = []
   menu.map((el, index) => {
      a.push(milk(el, index))
   })
   pr.innerHTML = a.join('')
}

retu(product)

let cart = []

function clickPro(event) {
   let index = Number(event.target.getAttribute('data-index'))
   addCart(index)
}

function addCart(index) {
   let secondPro = product[index]
   cart.push(secondPro)
   renderCart()
}

function renderCart() {
   if (cart.length === 0) {
      cartItems.innerHTML = '<p>Корзина пусто</p>'
      cartTotal.innerHTML = '<p>Итого: 0 сом</p>'
      return
   }

   let count = 0
   cartItems.innerHTML = cart.map((el, index) => {
      count += el.som
      return `
         <div class="cart-item">
            <p>${el.title} - ${el.som} сом, ${el.gram} гр</p>
            <button class="cart-btn" onclick="removeItem(${index})">&times;</button>
         </div>
      `
   }).join('')

   cartTotal.innerHTML = `<p>Итого: ${count} сом</p>`
}

cartBtn.addEventListener('click', () => {
   cartModal.style.display = 'block'
})

closeCart.addEventListener('click', () => {
   cartModal.style.display = 'none'
})
function removeItem(index) {
   cart.splice(index, 1)
   renderCart()
}


