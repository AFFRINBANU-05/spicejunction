const menuItems = [
  {
    id:1,
    name:"Paneer Tikka",
    price:180,
    category:"Starters",
    description:"Spicy grilled paneer cubes",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
  },

  {
    id:2,
    name:"Chicken 65",
    price:220,
    category:"Starters",
    description:"Crispy spicy chicken",
    isVeg:false,
    image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
  },

  {
    id:3,
    name:"Butter Chicken",
    price:280,
    category:"Main Course",
    description:"Creamy chicken curry",
    isVeg:false,
    image:"https://images.unsplash.com/photo-1603893662172-99ed0cea2a08?w=500"
  },

  {
    id:4,
    name:"Veg Korma",
    price:210,
    category:"Main Course",
    description:"Mixed vegetable curry",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
  },

  {
    id:5,
    name:"Hyderabadi Biryani",
    price:320,
    category:"Biryani",
    description:"Traditional dum biryani",
    isVeg:false,
    image:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500"
  },

  {
    id:6,
    name:"Veg Biryani",
    price:250,
    category:"Biryani",
    description:"Flavorful veg biryani",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500"
  },

  {
    id:7,
    name:"Gulab Jamun",
    price:120,
    category:"Desserts",
    description:"Soft sweet dumplings",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
  },

  {
    id:8,
    name:"Ice Cream",
    price:100,
    category:"Desserts",
    description:"Vanilla delight",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
  },

  {
    id:9,
    name:"Mango Lassi",
    price:90,
    category:"Beverages",
    description:"Refreshing mango drink",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=500"
  },

  {
    id:10,
    name:"Cold Coffee",
    price:110,
    category:"Beverages",
    description:"Creamy chilled coffee",
    isVeg:true,
    image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500"
  },

  {
    id:11,
    name:"Fish Fry",
    price:260,
    category:"Starters",
    description:"Crispy fish fry",
    isVeg:false,
    image:"https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
  },

  {
    id:12,
    name:"Tandoori chicken",
    price:280,
    category:"Starters",
    description:"Fresh tandoori chicken",
    isVeg:false,
    image:"https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500"
  }
];

const menuGrid = document.getElementById("menuGrid");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

let cart = {};

function renderMenu(items){

  menuGrid.innerHTML = "";

  items.forEach(item => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div class="card-content">

        <div class="top-row">

          <h3>${item.name}</h3>

          <div class="${item.isVeg ? 'veg' : 'nonveg'}"></div>

        </div>

        <p class="price">₹${item.price}</p>

        <p>${item.description}</p>

        <button class="add-btn" onclick="addToCart(${item.id}, this)">
          Add to Cart
        </button>

      </div>
    `;

    menuGrid.appendChild(card);
  });
}

function addToCart(id, button){

  const item = menuItems.find(item => item.id === id);

  if(cart[id]){
    cart[id].quantity++;
  }else{
    cart[id] = {
      item:item,
      quantity:1
    };
  }

  updateCart();

  button.textContent = "Added!";

  setTimeout(() => {
    button.textContent = "Add to Cart";
  },1000);
}

function updateCart(){

  let totalItems = 0;

  let totalAmount = 0;

  for(let id in cart){

    totalItems += cart[id].quantity;

    totalAmount += cart[id].quantity * cart[id].item.price;
  }

  cartCount.textContent = totalItems;

  cartTotal.textContent = totalAmount;
}

renderMenu(menuItems);

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    document
      .querySelector(".filter-btn.active")
      .classList.remove("active");

    button.classList.add("active");

    const category = button.dataset.category;

    if(category === "All"){

      renderMenu(menuItems);

    }else{

      const filteredItems = menuItems.filter(item =>
        item.category === category
      );

      renderMenu(filteredItems);
    }
  });
});