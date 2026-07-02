let wishlist =JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistContainer = document.querySelector(".wishlistContainer");
function renderWishlist(){
    wishlistContainer.innerHTML = ""
    wishlist.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML= `
          <img src="${product.image}"
        alt="${product.title}">

        <h3>${product.title}</h3>
  <p>${product.price}$</p>
  <button onclick="removeItem(${product.id})">
    Remove
  </button>`;
  wishlistContainer.appendChild(card);
    });
}
renderWishlist()
function removeItem(id){

    wishlist = wishlist.filter(item => item.id !==id)
    localStorage.setItem("wishlist", JSON.stringify(wishlist))
    renderWishlist()
}
