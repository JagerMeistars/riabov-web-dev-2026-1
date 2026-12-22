function renderDishes() {
    dishes.sort(function(first, second) {
        return first.name.localeCompare(second.name, "ru");
    });

    dishes.forEach(function(dish) {
        const section = document.querySelector(
            `[data-category="${dish.category}"]`);
        const container = section.querySelector(".dishes");
        container.insertAdjacentHTML("beforeend", `
            <div class="dish" data-dish="${dish.keyword}">
                <img src="${dish.image}" alt="${dish.name}">
                <p class="dish-price">${dish.price} ₽</p>
                <p class="dish-name">${dish.name}</p>
                <p class="dish-count">${dish.count}</p>
                <button type="button">Добавить</button>
            </div>
        `);
    });
}

function getDish(card) {
    return dishes.find(function(dish) {
        return dish.keyword === card.dataset.dish;
    });
}

renderDishes();
