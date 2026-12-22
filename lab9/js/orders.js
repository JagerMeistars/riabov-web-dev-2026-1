let orders = [];
const orderFields = ["soup_id", "main_course_id", "salad_id", "drink_id",
    "dessert_id"];
const editFields = ["full_name", "email", "phone", "delivery_address",
    "delivery_type", "comment"];
const editForm = document.getElementById("edit-order-form");
editForm.noValidate = true;

const categoryNames = {
    soup: "Суп",
    main: "Основное блюдо",
    salad: "Салат/стартер",
    drink: "Напиток",
    dessert: "Десерт"
};

function formatDate(date) {
    return new Date(date).toLocaleString("ru-RU", {
        dateStyle: "short",
        timeStyle: "short"
    });
}

function getOrderDishes(order) {
    const result = [];
    for (const field of orderFields) {
        const dish = dishes.find(function(item) {
            return item.id === order[field];
        });
        if (dish) {
            result.push(dish);
        }
    }
    return result;
}

function getDeliveryText(order) {
    return order.delivery_type === "now"
        ? "Как можно скорее (с 7:00 до 23:00)"
        : order.delivery_time.slice(0, 5);
}

function showComposition(order, container) {
    container.textContent = "";
    let total = 0;
    for (const dish of getOrderDishes(order)) {
        const paragraph = document.createElement("p");
        paragraph.className = "order-dish";
        const name = document.createElement("span");
        name.textContent = `${dish.name} (${dish.price} ₽)`;
        paragraph.append(categoryNames[dish.category], name);
        container.append(paragraph);
        total += dish.price;
    }
    const price = document.createElement("p");
    price.className = "order-price";
    price.textContent = `Стоимость: ${total} ₽`;
    container.append(price);
}

function showDetails(order) {
    const container = document.getElementById("details-content");
    container.textContent = "";
    document.getElementById("details-created").textContent =
        formatDate(order.created_at);
    const fields = {
        "Имя получателя": order.full_name,
        "Адрес доставки": order.delivery_address,
        "Время доставки": getDeliveryText(order),
        "Телефон": order.phone,
        "Email": order.email
    };
    for (const label in fields) {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = fields[label];
        container.append(term, description);
    }
    document.getElementById("details-comment").textContent =
        order.comment || "Нет комментария";
    showComposition(order, document.getElementById("details-composition"));
    document.getElementById("details-dialog").showModal();
}

function showEdit(order) {
    for (const field of editFields) {
        editForm.elements[field].value = order[field] || "";
    }
    editForm.elements.delivery_time.value = order.delivery_time
        ? order.delivery_time.slice(0, 5) : "";
    document.getElementById("edit-created").textContent =
        formatDate(order.created_at);
    showComposition(order, document.getElementById("edit-composition"));
    prepareDeliveryTime(editForm);
    const dialog = document.getElementById("edit-dialog");
    dialog.dataset.id = order.id;
    dialog.showModal();
}

function showOrderDialog(event) {
    const button = event.currentTarget;
    const id = Number(button.dataset.id);
    const order = orders.find(function(item) {
        return item.id === id;
    });

    if (button.dataset.action === "details") {
        showDetails(order);
    } else if (button.dataset.action === "edit") {
        showEdit(order);
    } else {
        const dialog = document.getElementById("delete-dialog");
        dialog.dataset.id = id;
        dialog.showModal();
    }
}

function renderOrders() {
    const container = document.getElementById("orders-list");
    container.textContent = "";
    orders.sort(function(first, second) {
        return new Date(second.created_at) - new Date(first.created_at);
    });
    document.getElementById("orders-empty").hidden = orders.length > 0;
    for (let index = 0; index < orders.length; index++) {
        const order = orders[index];
        const composition = getOrderDishes(order);
        const names = [];
        let total = 0;
        for (const dish of composition) {
            names.push(dish.name);
            total += dish.price;
        }
        const row = document.createElement("tr");
        const values = [index + 1, formatDate(order.created_at),
            names.join(", "), `${total} ₽`, getDeliveryText(order)];
        for (const value of values) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
        }
        const actions = document.createElement("td");
        const captions = {details: "Подробнее", edit: "Редактирование",
            delete: "Удаление"};
        for (const action in captions) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = captions[action];
            button.dataset.action = action;
            button.dataset.id = order.id;
            button.addEventListener("click", showOrderDialog);
            actions.append(button);
        }
        row.append(actions);
        container.append(row);
    }
}

for (const button of document.querySelectorAll("[data-close]")) {
    button.addEventListener("click", function() {
        document.getElementById(button.dataset.close).close();
    });
}

editForm.addEventListener("change", function() {
    prepareDeliveryTime(editForm);
});

editForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    prepareDeliveryTime(editForm);
    if (!editForm.reportValidity()) {
        return;
    }
    const dialog = document.getElementById("edit-dialog");
    const id = Number(dialog.dataset.id);
    const data = getDeliveryData(editForm);
    const button = editForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
        const result = await requestOrders("PUT", id, data);
        const index = orders.findIndex(function(order) {
            return order.id === id;
        });
        orders[index] = result;
        renderOrders();
        dialog.close();
        showNotification("Заказ успешно изменён");
    } catch (error) {
        showNotification(error.message);
    } finally {
        button.disabled = false;
    }
});

document.getElementById("confirm-delete").addEventListener("click",
    async function(event) {
        const button = event.currentTarget;
        const dialog = document.getElementById("delete-dialog");
        const id = Number(dialog.dataset.id);
        button.disabled = true;
        try {
            await requestOrders("DELETE", id);
            orders = orders.filter(function(order) {
                return order.id !== id;
            });
            renderOrders();
            dialog.close();
            showNotification("Заказ успешно удалён");
        } catch (error) {
            showNotification(error.message);
        } finally {
            button.disabled = false;
        }
    });

async function loadOrders() {
    try {
        const result = await requestOrders("GET", null);
        if (!Array.isArray(result)) {
            throw new Error("Некорректный список заказов");
        }
        for (const order of result) {
            if (!order || !Number.isInteger(order.id) || !order.created_at ||
                !["now", "by_time"].includes(order.delivery_type) ||
                (order.delivery_type === "by_time" && !order.delivery_time)) {
                throw new Error("Некорректные данные заказа");
            }
        }
        orders = result;
        renderOrders();
    } catch (error) {
        showNotification(error.message);
    }
}

window.addEventListener("pageshow", async function() {
    if (dishes.length === 0) {
        const data = await loadDishes();
        if (!data) {
            return;
        }
        dishes = data;
    }
    loadOrders();
});
