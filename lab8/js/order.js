function updateOrder() {
    let total = 0;
    const chosen = [];
    for (const category in selectedDishes) {
        const dish = selectedDishes[category];
        if (dish) {
            chosen.push(dish.keyword);
            total += dish.price;
        }
    }

    document.getElementById("checkout-panel").hidden = chosen.length === 0;
    const link = document.getElementById("checkout-link");
    if (getComboError(selectedDishes)) {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
    } else {
        link.href = "checkout.html";
        link.removeAttribute("aria-disabled");
    }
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
            saveSelectedDishes();
            updateOrder();
        });
    });
}

window.addEventListener("pageshow", async function() {
    if (dishes.length === 0) {
        const data = await loadDishes();
        if (!data) {
            return;
        }
        dishes = data;
        renderDishes();
        addDishButtons();
    }
    restoreSelectedDishes();
    updateOrder();
});
