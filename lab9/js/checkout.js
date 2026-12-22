const orderForm = document.getElementById("order-form");
orderForm.noValidate = true;

function updateOrder() {
    const container = document.getElementById("order-dishes");
    container.textContent = "";
    let total = 0;
    for (const category in selectedDishes) {
        const dish = selectedDishes[category];
        const line = document.getElementById(category + "-order");
        if (!dish) {
            line.textContent = category === "main"
                ? "Не выбрано" : "Не выбран";
            continue;
        }
        line.textContent = dish.name + " " + dish.price + " ₽";
        total += dish.price;
        const card = createDishCard(dish, "Удалить");
        const button = card.querySelector("button");
        button.addEventListener("click", function() {
            selectedDishes[category] = null;
            saveSelectedDishes();
            updateOrder();
        });
        container.append(card);
    }
    const empty = document.getElementById("empty-order");
    empty.hidden = container.children.length > 0;
    document.getElementById("total-price").textContent = total + " ₽";
}

orderForm.addEventListener("change", function() {
    prepareDeliveryTime(orderForm);
});

orderForm.addEventListener("reset", function() {
    const time = orderForm.elements.delivery_time;
    time.disabled = true;
    time.required = false;
    time.setCustomValidity("");
});

orderForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    const message = getComboError(selectedDishes);
    if (message) {
        showNotification(message);
        return;
    }
    prepareDeliveryTime(orderForm);
    if (!orderForm.reportValidity()) {
        return;
    }

    const data = getDeliveryData(orderForm);
    data.subscribe = orderForm.elements.subscribe.checked ? 1 : 0;
    for (const category in selectedDishes) {
        const dish = selectedDishes[category];
        if (dish) {
            const field = category === "main" ? "main_course" : category;
            data[field + "_id"] = dish.id;
        }
    }
    const button = orderForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
        await requestOrders("POST", null, data);
        localStorage.removeItem(ORDER_STORAGE_KEY);
        for (const category in selectedDishes) {
            selectedDishes[category] = null;
        }
        orderForm.reset();
        updateOrder();
        showNotification("Заказ успешно оформлен");
    } catch (error) {
        showNotification(error.message);
    }
    button.disabled = false;
});

prepareDeliveryTime(orderForm);
window.addEventListener("pageshow", async function() {
    if (dishes.length === 0) {
        const data = await loadDishes();
        if (!data) {
            return;
        }
        dishes = data;
    }
    restoreSelectedDishes();
    updateOrder();
});
