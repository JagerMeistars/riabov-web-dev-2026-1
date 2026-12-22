const selectedDishes = {
    soup: null,
    main: null,
    salad: null,
    drink: null,
    dessert: null
};

function updateOrder() {
    let total = 0;
    const chosen = [];
    for (const category in selectedDishes) {
        const dish = selectedDishes[category];
        const name = document.getElementById(category + "-order");
        const input = document.getElementById(category + "-input");
        if (dish) {
            name.textContent = dish.name + " " + dish.price + " ₽";
            input.value = dish.keyword;
            chosen.push(dish.keyword);
            total += dish.price;
        } else {
            name.textContent = category === "drink"
                ? "Напиток не выбран" : "Блюдо не выбрано";
            input.value = "";
        }
    }

    document.getElementById("empty-order").hidden = chosen.length > 0;
    document.getElementById("chosen-dishes").hidden = chosen.length === 0;
    document.getElementById("order-total").hidden = chosen.length === 0;
    document.getElementById("total-price").textContent = total + " ₽";
    document.querySelectorAll(".dish").forEach(function(card) {
        const selected = chosen.includes(card.dataset.dish);
        card.classList.toggle("selected", selected);
    });
}

function addDishButtons() {
    document.querySelectorAll(".dish").forEach(function(card) {
        const button = card.querySelector("button");
        button.addEventListener("click", function() {
            const dish = getDish(card);
            selectedDishes[dish.category] = dish;
            updateOrder();
        });
    });
}

document.getElementById("order-form").addEventListener("reset", function() {
    for (const category in selectedDishes) {
        selectedDishes[category] = null;
    }
    updateOrder();
});

loadDishes().then(function(data) {
    if (data) {
        dishes = data;
        renderDishes();
        addDishButtons();
        updateOrder();
    }
});
