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

document.querySelectorAll(".menu-section").forEach(function(section) {
    const buttons = section.querySelectorAll(".filters button");
    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            const active = section.querySelector(".filters .active");
            if (active) {
                active.classList.remove("active");
            }
            const reset = active === button;
            if (!reset) {
                button.classList.add("active");
            }
            const cards = section.querySelectorAll(".dish");
            cards.forEach(function(card) {
                const dish = getDish(card);
                card.hidden = !reset && dish.kind !== button.dataset.kind;
            });
        });
    });
});
