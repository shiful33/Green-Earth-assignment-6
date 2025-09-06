// All Functionality Start Here ------
// Categories data ------

const loadCategories = () => {
    fetch("https://openapi.programming-hero.com/api/categories") // Promise of responsive
        .then((res) => res.json()) // Promise of json data
        .then((json) => displayCategory(json.categories));
};

const displayCategory = (categories) => {
    const levelContainer = document.getElementById("level-container");

    //  levelContainer.innerHTML = " ";

    for (let category of categories) {
        
        const btnDiv = document.createElement("div");

        btnDiv.innerHTML = `
            <button class="w-full p-2 text-left rounded-xl cursor-pointer category-btn hover:bg-[#15803D] text-black hover:text-white">${category.category_name}</button>
        `;

        levelContainer.append(btnDiv);
    }
};

loadCategories();
