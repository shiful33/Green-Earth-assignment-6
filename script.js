// All Functionality Start Here ------

const state = {
    allPlants: [],
    currentCategory: ""
};

const normalize = (s) => (s || "").toString().trim().toLowerCase();

// Categories API Integration ------

const loadCategories = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then((res) => res.json())
        .then((data) => {
          displayCategory(data.categories);
        });
};

const displayCategory = (categories) => {
    const levelContainer = document.getElementById("level-container");
     levelContainer.innerHTML = "";

    for (const category of categories) {
        
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
            <button id="category-btn-${category.category_name}" onclick="loadLevelPlant('${category.category_name}')" class="w-full active-button p-2 text-left rounded-sm cursor-pointer category-btn text-[17px] hover:bg-[#15803D] text-black hover:text-white">${category.category_name}</button>
        `;
        levelContainer.append(btnDiv);
    };
};

loadCategories();


// All Plant with categories API Integration ------

const removeActive = () => {
  const buttons = document.querySelectorAll(".active-button");
  buttons.forEach((btn) => btn.classList.remove("active"));
};

  const loadAllPlants = () => {
    manageLoading(true);
     fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
        state.allPlants = Array.isArray(data.plants) ? data.plants: [];
        displayLevelPlant(state.allPlants.slice(0, 6));
    });
    
  };

  window.loadLevelPlant = (category_name) => {
    state.currentCategory = category_name;

    removeActive();
    const clickBtn = document.getElementById(`category-btn-${category_name}`);
    if (clickBtn) {
      clickBtn.classList.add("active");
    }

    const filtered = state.allPlants
    .filter((plant) => normalize(plant.category) === normalize(category_name))
    .slice(0, 3);

    displayLevelPlant(filtered);
  };

const displayLevelPlant = (plants) => {
    const plantContainer = document.getElementById("plant-container");
    plantContainer.innerHTML = "";

    plants.forEach((plant) => {
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="your-cart-box w-full md:w-[344px] p-4 bg-white rounded-sm shadow-sm">
              <div>
                <div><img src="${plant.image}" class="w-full md:w-[311.33px] h-[187px] object-cover mb-3 bg-gray-200 rounded-sm" alt=""></div>
                <h2 onclick="loadPlantDetails(${plant.id})" class="text-[20px] font-medium mb-2 cursor-pointer">${plant.name}</h2>
                <p class="text-[13px] font-normal mb-2">${plant.description}</p>
                <div class="flex items-center justify-between mb-2">
                    <h3 class="text-[15px] font-normal bg-[#DCFCE7] px-3 py-1 rounded-full">${plant.category}</h3>
                    <h3 class="text-[16px] font-medium">ট${plant.price}</h3>
                </div>
                <button onclick="cart_modal.showModal()" class="cart-button btn bg-[#15803D] w-full rounded-full text-white text-[16px] font-normal text-center" data-id="${plant.id}">Add to Cart</button>
              </div>
            </div>
        `;
        plantContainer.append(card);
    });
    manageLoading(false);
};

document.addEventListener("DOMContentLoaded", () => {
    loadCategories();
    loadAllPlants();
});


// Tree name on a card opens functionality ------

const loadPlantDetails = async(id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  
  const res = await fetch(url);
  const details = await res.json();
  displayPlantDetails(details.plants);
};

const displayPlantDetails = (plant) => {
  // console.log(plant);
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
                <div class="md:w-[320px]">
                    <h2 onclick="loadPlantDetails(${plant.id})" class="text-[20px] font-semibold mb-2 cursor-pointer">${plant.name}</h2>
                <div>
                    <img src="${plant.image}" class="w-full md:w-[311.33px] h-[187px] object-cover mb-3 bg-gray-200 rounded-sm" alt="">
                </div>
                
                <div class="mb-3">
                    <h3 class="text-[15px] font-normal mb-3"><span class="text-[17px] font-semibold">Category:</span> ${plant.category}</h3>
                    <h3 class="text-[16px] font-medium"><span class="text-[17px] font-semibold">Price:</span> ট${plant.price}</h3>
                </div>
                <p class="text-[13px] font-normal mb-2"><span class="text-[17px] font-semibold">Description:</span> ${plant.description}</p>
                <div class="modal-action">
                   <form method="dialog">
                   <!-- if there is a button in form, it will close the modal -->
                   <button class="btn">Close</button>
                   </form>
                </div>
              </div>`;

  document.getElementById("plant_details_modal").showModal();
};

// Loading spinner functionality ------

const manageLoading = (status) => {
  if (status == true) {
    document.getElementById("loading").classList.remove("hidden");
    document.getElementById("plant-container").classList.add("hidden");
  }
  else {
    document.getElementById("plant-container").classList.remove("hidden");
    document.getElementById("loading").classList.add("hidden");
  }
};



// Add to cart with alert functionality ------
  
const cartModal = document.getElementById("cart_modal");
const cartMessage = document.getElementById("cart-message");
const cartList = document.getElementById("cart-list");
const okCart = document.getElementById("ok-cart");
const cartTotal = document.getElementById("cart-total");

let itemData = null;
let cart = {};

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("cart-button")) {
     
    const card = e.target.closest(".your-cart-box");
    const treeName = card.querySelector("h2").textContent.trim();
    const priceText = card.querySelector("div.flex h3:last-child").textContent.trim();
    const price = parseInt(priceText.replace("ট", "").replace("ট", "").trim());

    itemData = {name: treeName, price};

    cartMessage.textContent = `${treeName} has been added to cart`;

    // pendingItem = {treeName, price};
    cartModal.showModal();
  }
});

  /* if ( e.target.tagName === "BUTTON" && e.target.textContent.trim() === "OK") {
    if (pendingItem) {
      const li = document.createElement("li");
      li.textContent = `${pendingItem.treeName} - ${pendingItem.price}`;
      cartList.appendChild(li);

      pendingItem = null;
    }
  } */

    okCart.addEventListener("click", () => {
      if (itemData) {
        if (cart[itemData.name]) {
          cart[itemData.name].quantity += 1;
        }
        else {
          cart[itemData.name] = {price: itemData.price, quantity: 1};
        }

        updateCartUI();
        itemData = null;
      }
    });

        function updateCartUI() {
          cartList.innerHTML = "";
          let total = 0;

          Object.entries(cart).forEach(([name, {price, quantity}]) => {
            const li = document.createElement("li");
            li.className = "flex justify-between item-center";
            li.innerHTML = `
              <span>${name} (${quantity}) - ট${price * quantity}</span>
              <button class="remove-item text-red-500 font-bold cursor-pointer" data-name="${name}">✖</button>
            `;

            // li.textContent = `${name} ${quantity} = ট${price * quantity}`;
            cartList.appendChild(li);
            total += price * quantity;
          });

          cartTotal.textContent = `ট ${total}`;
        }

        cartList.addEventListener("click", (e) => {
          if (e.target.classList.contains("remove-item")) {
            const name = e.target.getAttribute("data-name");
            delete cart[name];
            updateCartUI();
          }
        });
        
     


  



