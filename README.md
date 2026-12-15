# Основы веб-технологий

Food Construct — учебный сайт доставки бизнес-ланчей в Москве.
Каждая папка содержит отдельную версию сайта для соответствующей лабораторной.
Использованы HTML, CSS и JavaScript. В ЛР10 используется Bootstrap 5.

| ЛР | Тема | Код | Сайт |
|---|---|---|---|
| 1 | Главная страница | [lab1](lab1/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab1/) |
| 2 | Меню, Grid и Flexbox | [lab2](lab2/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab2/menu.html) |
| 3 | HTML-форма заказа | [lab3](lab3/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab3/menu.html) |
| 4 | Динамическое меню и выбор блюд | [lab4](lab4/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab4/menu.html) |
| 5 | Категории и фильтры | [lab5](lab5/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab5/menu.html) |
| 6 | Комбо и уведомления | [lab6](lab6/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab6/menu.html) |
| 7 | Загрузка меню из API | [lab7](lab7/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab7/menu.html) |
| 8 | Сохранение выбора и оформление | [lab8](lab8/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab8/menu.html) |
| 9 | История и управление заказами | [lab9](lab9/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab9/orders.html) |
| 10 | Адаптивный лендинг на Bootstrap | [lab10](lab10/) | [Открыть](https://jagermeistars.github.io/riabov-web-dev-2026-1/lab10/) |

## Запуск

Для просмотра статических страниц из корня проекта можно запустить
`python -m http.server 8000` и перейти на [localhost](http://localhost:8000/).

В работах 3–7 форма отправляется на `https://httpbin.org/post`.
Для проверки используйте вымышленные данные.

Для работ 7–9 нужен сервер с API из [материалов курса](https://online.mospolytech.ru/mod/resource/view.php?id=581873).
Меню загружается по пути `/labs/api/dishes`, заказы — `/labs/api/orders`.
GitHub Pages и обычный статический сервер эти запросы не обрабатывают.

Если сайт и API размещены вместе, оставьте `API_URL` пустым.
Если сервер отдельный, укажите его адрес без конечного слеша в
`js/api.js` соответствующей работы. Значение `demo` в работах 8 и 9
предназначено для локального эмулятора. Личные ключи в репозиторий не добавляйте.

Фотографии и значки взяты из заданий курса. В работе 10 подключён
[Bootstrap 5](lab10/css/LICENSE-bootstrap.txt). Форма обратной связи
проверяет поля в браузере.
