import {menuArray} from './data.js'
const{name,ingredients,id,price,emoji} = menuArray
const items = document.getElementById("items")
const orderPad = document.getElementById("order-pad")
const orderList = document.getElementById("order-list")
let totalAmount = 0
const totalPrice = document.getElementById("total-price")
const cardDetails = document.getElementById("card-details")
const username = document.getElementById("name")
const cardNum = document.getElementById("card-num")
const cvv = document.getElementById("cvv")
const confirmedMessage = document.getElementById("confirmed-msg")
items.innerHTML = menuArray.map( (item)=>{
    return `<div class="item">
                    <div><p class="item-icon zeromargin">${item.emoji}</p></div>
                        <div class="item-desc">
                            <h2 class="item-name" id="${item.id}">${item.name}</h2> <button class="add" data-add="${item.id}">+</button>
                            <p class="item-ingredients">${item.ingredients}</p>
                            <h2>$${item.price}</h2>
                        </div>   
                </div>`
}).join('')
document.addEventListener('click',function(e){
    
    if(e.target.dataset.add){
        if(orderPad.classList.contains("hide")){ 
            orderPad.classList.toggle("hide")
        }
        const itemId=Number(e.target.dataset.add)
        const targetItem = menuArray.find(item => item.id === itemId); 
        orderList.innerHTML += `<div class="selections ">
                        <p class="selected-item zeromargin" id="selected${targetItem.id}">${targetItem.name} <a href="#" class="remove-btn" data-remove="selected${targetItem.id}">remove</a></p>
                        <p class="selected-price zeromargin">$<span id="priceselected${targetItem.id}">${targetItem.price}</span></p>
                    </div>`
        totalAmount +=targetItem.price
        renderTotal()

    }
    if(e.target.dataset.remove){
        e.preventDefault()
        const itemId = e.target.dataset.remove
        const selectedItem = document.getElementById(itemId)
        const selectedPrice = Number(document.getElementById(`price${itemId}`).textContent)
        selectedItem.parentElement.remove()
        totalAmount -= selectedPrice
        renderTotal()
        if (totalAmount === 0) {
            orderPad.classList.toggle('hide');
        }
    }
    if(e.target.id === "order-button" || e.target.id === "order-button-text"){
        cardDetails.classList.toggle( "hide")

    }
    if(e.target.id === "close-btn"){
        cardDetails.classList.toggle("hide")
    }
    if(e.target.id === "pay"){
        e.preventDefault ()
        if(username.value && cardNum.value && cvv.value){
            const pay=document.getElementById("pay")
            pay.textContent= "Paying"
            setTimeout(function(){
                confirmedMessage.innerHTML=`<p>Thanks, ${username.value}! Your order is on its way!</p>`
            orderPad. classList.toggle("hide")
            confirmedMessage.classList.toggle("hide")
            cardDetails.classList.toggle("hide")
            }, 1500)
            
        }

    }   
})


function renderTotal(){
    totalPrice.innerHTML = `$${totalAmount}`
}