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

async function requestOrders(method, id, data) {
    let url = API_URL + "/labs/api/orders";
    if (id !== null) {
        url += "/" + id;
    }
    url += "?api_key=" + encodeURIComponent(API_KEY);
    const options = {method: method};
    if (data) {
        options.headers = {"Content-Type": "application/json"};
        options.body = JSON.stringify(data);
    }
    let response;
    let result;
    try {
        response = await fetch(url, options);
        result = await response.json();
    } catch {
        throw new Error("Не удалось получить ответ сервера");
    }
    if (!result) {
        throw new Error("Нет ответа с данными заказа");
    }
    if (!response.ok || result.error) {
        throw new Error(result.error || "Ошибка при работе с заказами");
    }
    if (method === "POST" && !Number.isInteger(result.id)) {
        throw new Error("Сервер не подтвердил создание заказа");
    }
    if (id !== null && result.id !== id) {
        throw new Error("Сервер не подтвердил изменение заказа");
    }
    return result;
}
