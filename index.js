const apiKey = "95c903b50646f96ddc5987822e083eb8";

const btn = document.getElementById("btn");
const big = document.getElementById("big");
const daysBox = document.getElementById("days");
const cityInput = document.getElementById("city");
const cityName = document.getElementById("cityName");
const backBtn = document.getElementById("backBtn");

const weekDays = [
    "Вс",
    "Пн",
    "Вт",
    "Ср",
    "Чт",
    "Пт",
    "Сб"
];

btn.onclick = function () {
    const city = document.getElementById("city").value;
    if (city === "") return;

    fetch(
        "https://api.openweathermap.org/data/2.5/forecast?q=" +
        city +
        "&units=metric&lang=ru&appid=" +
        apiKey
    )
    .then(res => res.json())
    .then(data => {
        if (data.cod !== "200") return;

        document.querySelector('.header').style.display = 'none';
        backBtn.style.display = 'block';
        cityName.innerText = data.city.name;
        daysBox.innerHTML = "";
        daysBox.className = "days";

        const days = [];
        for (let i = 0; i < data.list.length; i += 8) {
            days.push(data.list[i]);
        }

        showBig(days[0]);

        days.forEach(day => {
            const date = new Date(day.dt_txt);
            const icon = day.weather[0].icon;

            const div = document.createElement("div");
            div.className = "day";
            div.innerHTML =
                weekDays[date.getDay()] + " " + date.getDate() + "." + (date.getMonth() + 1) + "<br>" +
                "<img class='icon-small' src='https://openweathermap.org/img/wn/" + icon + "@2x.png'><br>" +
                Math.round(day.main.temp) + "°C";

            div.onclick = function () {
                showBig(day);
            };

            daysBox.appendChild(div);
        });
    });
};

backBtn.onclick = function() {
    document.querySelector('.header').style.display = 'block';
    backBtn.style.display = 'none';
    cityName.innerText = 'Город';
    big.innerHTML = '';
    daysBox.innerHTML = '';
    daysBox.className = '';
    cityInput.value = '';
};

function showBig(day) {
    const date = new Date(day.dt_txt);
    const icon = day.weather[0].icon;
    const main = day.weather[0].main.toLowerCase();

    setBackground(main, icon);

    big.innerHTML =
        "<img class='icon-big' src='https://openweathermap.org/img/wn/" + icon + "@2x.png'>" +
        "<div class='temp'>" + Math.round(day.main.temp) + "°C</div>" +
        "<div>" + weekDays[date.getDay()] + "</div>" +
        "<div>" + day.weather[0].description + "</div>";
}

function setBackground(main, icon) {
    document.body.className = "";

    if (icon.includes("n")) {
        document.body.classList.add("night");
    } else if (main === "clear") {
        document.body.classList.add("clear");
    } else if (main === "clouds") {
        document.body.classList.add("clouds");
    } else if (main === "rain") {
        document.body.classList.add("rain");
    } else if (main === "snow") {
        document.body.classList.add("snow");
    }
}