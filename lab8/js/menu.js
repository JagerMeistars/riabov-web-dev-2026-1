function createDishCard(dish, buttonText) {
    const card = document.createElement("div");
    card.className = "dish";
    card.dataset.dish = dish.keyword;
    const image = document.createElement("img");
    image.src = dish.image;
    image.alt = dish.name;
    const price = document.createElement("p");
    price.className = "dish-price";
    price.textContent = dish.price + " ₽";
    const name = document.createElement("p");
    name.className = "dish-name";
    name.textContent = dish.name;
    const count = document.createElement("p");
    count.className = "dish-count";
    count.textContent = dish.count;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = buttonText;
    card.append(image, price, name, count, button);
    return card;
}

function renderDishes() {
    dishes.sort(function(first, second) {
        return first.name.localeCompare(second.name, "ru");
    });

    dishes.forEach(function(dish) {
        const section = document.querySelector(
            `[data-category="${dish.category}"]`);
        const container = section.querySelector(".dishes");
        const card = createDishCard(dish, "Добавить");
        const active = section.querySelector(".filters .active");
        if (active && active.dataset.kind !== dish.kind) {
            card.hidden = true;
        }
        container.append(card);
    });
}

function getDish(card) {
    return dishes.find(function(dish) {
        return dish.keyword === card.dataset.dish;
    });
}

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
