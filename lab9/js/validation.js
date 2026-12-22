function getComboError(order) {
    if (!order.soup && !order.main && !order.salad &&
        !order.drink && !order.dessert) {
        return "Ничего не выбрано. Выберите блюда для заказа";
    }
    if (order.soup && !order.main && !order.salad) {
        return "Выберите главное блюдо/салат/стартер";
    }
    if (order.salad && !order.soup && !order.main) {
        return "Выберите суп или главное блюдо";
    }
    if (!order.soup && !order.main && !order.salad) {
        return "Выберите главное блюдо";
    }
    if (!order.drink) {
        return "Выберите напиток";
    }
    return "";
}

function showNotification(message) {
    const dialog = document.createElement("dialog");
    dialog.className = "notification";
    dialog.setAttribute("aria-label", "Уведомление");
    const text = document.createElement("p");
    text.textContent = message;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Окей";
    button.addEventListener("click", function() {
        dialog.close();
    });
    dialog.addEventListener("close", function() {
        dialog.remove();
    });
    dialog.append(text, button);
    document.body.append(dialog);
    dialog.showModal();
}

function prepareDeliveryTime(form) {
    const time = form.elements.delivery_time;
    const byTime = form.elements.delivery_type.value === "by_time";
    time.disabled = !byTime;
    time.required = byTime;
    time.setCustomValidity("");
    const now = new Date().toTimeString().slice(0, 5);
    if (byTime && time.value && time.value < now) {
        time.setCustomValidity("Укажите время не раньше текущего");
    }
}

function getDeliveryData(form) {
    const fields = form.elements;
    const data = {
        full_name: fields.full_name.value,
        email: fields.email.value,
        phone: fields.phone.value,
        delivery_address: fields.delivery_address.value,
        delivery_type: fields.delivery_type.value,
        comment: fields.comment.value
    };
    if (data.delivery_type === "by_time") {
        data.delivery_time = fields.delivery_time.value;
    }
    return data;
}
