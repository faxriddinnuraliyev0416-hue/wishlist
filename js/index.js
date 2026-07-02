let wishlist = JSON.parse(localStorage.getItem("wishlist"))||[]
let allProducts = []
const ProductsContainer = document.querySelector(".ProductsContainer")
const API = "https://fakestoreapi.com/products?limit=20"

async function fetchProducts(){
    try {
        const response = await fetch(API);
        const data = await response.json()
        allProducts = data
        renderProducts(data)
    } catch (error) {
        console.log(error);
        
    }
}
fetchProducts()
function renderProducts(Products){
    ProductsContainer.innerHTML = ""
    Array.isArray(Products) && Products.forEach(Product => {
        
        const card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML =`
        <img src="${Product.image}"
        alt="${Product.title}">

        <h3>${Product.title}</h3>
  <p>${Product.price}$</p>
  <button onclick="addToWishlist(${Product.id})">
    Add to Wishlist
  </button>
        `;
        ProductsContainer.appendChild(card)


        });
}
renderProducts()
async function addToWishlist(id){
try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
const data = await response.json()
const exists = wishlist.find(item => item.id === data.id)
if(exists) {
    alert("already added");
    return;
}
wishlist.push(data)

localStorage.setItem("wishlist", JSON.stringify(wishlist))
renderProducts(allProducts)
}catch (error){
    console.log(error);
    
}
}