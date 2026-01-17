const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const drinkContainer = document.getElementById("drinkContainer");
const cartContainer = document.getElementById("cartContainer");
const cartList = document.getElementById("cartList");
const detailModal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.querySelector(".close");

let cartDrinks = [];

window.onload = () => {
    loadDrinksByLetter('a');
};

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) searchDrink(query);
});

function searchDrink(name) {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${name}`)
        .then(res => res.json())
        .then(data => {
            drinkContainer.innerHTML = "";
            if (data.drinks) displayDrinks(data.drinks);
            else drinkContainer.innerHTML = "<p>No result found ❌</p>";
        })
        .catch(err => console.error(err));
}

function loadDrinksByLetter(letter) {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${letter}`)
        .then(res => res.json())
        .then(data => {
            drinkContainer.innerHTML = "";
            if (data.drinks) displayDrinks(data.drinks);
        })
        .catch(err => console.error(err));
}

function displayDrinks(drinks) {
    drinks.forEach(drink => {
        const drinkCard = document.createElement("div");
        drinkCard.className = "drink-card";
        drinkCard.innerHTML = `
            <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
            <h4>${drink.strDrink}</h4>
            <p><b>Category:</b> ${drink.strCategory}</p>
            <p><b>Instructions:</b> ${drink.strInstructions.substring(0, 15)}...</p>
            <button onclick="addToCart('${drink.strDrink}', '${drink.idDrink}')">Add to Cart</button>
            <button onclick="showDetails('${drink.idDrink}')">Details</button>
        `;
        drinkContainer.appendChild(drinkCard);
    });
}

function addToCart(drinkName, drinkId) {
    if (cartDrinks.length >= 7) {
        alert("You cannot add more than 7 drinks to the cart.");
        return;
    }
    if (!cartDrinks.includes(drinkName)) {
        cartDrinks.push(drinkName);
        const listItem = document.createElement("li");
        listItem.textContent = drinkName;
        cartList.appendChild(listItem);
        updateCartCount();
    }
}

function updateCartCount() {
    const cartHeader = cartContainer.querySelector("h3");
    cartHeader.textContent = `My Cart (${cartDrinks.length}/7)`;
}

function showDetails(drinkId) {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${drinkId}`)
        .then(res => res.json())
        .then(data => {
            const drink = data.drinks[0];
            modalBody.innerHTML = `
                <h2>${drink.strDrink}</h2>
                <p><b>Category:</b> ${drink.strCategory}</p>
                <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>
                <p><b>Glass:</b> ${drink.strGlass}</p>
                <p><b>Instructions:</b> ${drink.strInstructions}</p>
                <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
            `;
            detailModal.style.display = "block";
        })
        .catch(err => console.error(err));
}

closeModal.onclick = () => { detailModal.style.display = "none"; };
window.onclick = (event) => { if(event.target == detailModal) detailModal.style.display = "none"; };
