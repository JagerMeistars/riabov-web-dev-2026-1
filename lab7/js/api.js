// Пустой адрес означает, что сайт и API работают на одном сервере.
const API_URL = "";
let dishes = [];

async function loadDishes() {
    try {
        const response = await fetch(API_URL + "/labs/api/dishes");
        if (!response.ok) {
            throw new Error("Меню недоступно");
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
            throw new Error("Некорректный ответ сервера");
        }
        const categories = ["soup", "main", "salad", "drink", "dessert"];
        for (const dish of data) {
            if (dish.category === "main-course") {
                dish.category = "main";
            }
            if (dish.category === "beverages") {
                dish.category = "drink";
            }
            if (!categories.includes(dish.category) ||
                !dish.keyword || !dish.name || !dish.image ||
                !dish.kind || !dish.count || !Number.isFinite(dish.price)) {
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
