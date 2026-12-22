const form = document.getElementById("feedback-form");
form.querySelector("button").disabled = false;

form.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("feedback-result").textContent =
        "Поля заполнены верно. Сообщение не отправлено.";
});
