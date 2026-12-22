const API_URL = "";
const API_KEY = "demo";
let dishes = [];

async function loadDishes() {
    try {
        const response = await fetch(API_URL + "/labs/api/dishes");
        if (!response.ok) {
            throw new Error("Меню недоступно");
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
            throw new Error("Неверный формат меню");
        }
        const categories = ["soup", "main", "salad", "drink", "dessert"];
        for (const dish of data) {
            if (dish.category === "main-course") {
                dish.category = "main";
            } else if (dish.category === "beverages") {
                dish.category = "drink";
            }
            if (!categories.includes(dish.category) || !dish.keyword ||
                !dish.name || !dish.image || !dish.kind || !dish.count ||
                !Number.isFinite(dish.price) || !Number.isInteger(dish.id)) {
                throw new Error("Ошибка в данных блюда");
            }
            const image = new URL(dish.image, API_URL || location.origin);
            dish.image = image.href;
        }
        return data;
    } catch {
        showNotification("Не удалось загрузить меню. Попробуйте позже.");
        return null;
    }
}

async function sendOrder(data) {
    const key = encodeURIComponent(API_KEY);
    const url = API_URL + "/labs/api/orders?api_key=" + key;
    let response;
    let result;
    try {
        response = await fetch(url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });
        result = await response.json();
    } catch {
        throw new Error("Не удалось получить ответ сервера");
    }
    if (!result) {
        throw new Error("Нет ответа с данными заказа");
    }
    if (!response.ok || result.error) {
        throw new Error(result.error || "Не удалось оформить заказ");
    }
    if (!Number.isInteger(result.id)) {
        throw new Error("Сервер не подтвердил создание заказа");
    }
}
