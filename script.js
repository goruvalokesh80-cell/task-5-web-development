"use strict";

/* =========================
   DARK MODE
========================= */

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    const darkMode =
        document.body.classList.contains("dark");

    themeBtn.textContent =
        darkMode ? "☀️" : "🌙";

    localStorage.setItem(
        "theme",
        darkMode ? "dark" : "light"
    );
});


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("open");

});


document.querySelectorAll("#navMenu a")
    .forEach(function (link) {

        link.addEventListener("click", function () {
            navMenu.classList.remove("open");
        });

    });


/* =========================
   WEATHER APP
========================= */

const cityInput =
    document.getElementById("cityInput");

const weatherBtn =
    document.getElementById("weatherBtn");

const weatherError =
    document.getElementById("weatherError");

const cityName =
    document.getElementById("cityName");

const temperature =
    document.getElementById("temperature");

const weatherCondition =
    document.getElementById("weatherCondition");

const weatherIcon =
    document.getElementById("weatherIcon");

const humidity =
    document.getElementById("humidity");

const wind =
    document.getElementById("wind");

const feelsLike =
    document.getElementById("feelsLike");


function getWeatherInfo(code) {

    const weather = {

        0: ["Clear Sky", "☀️"],
        1: ["Mainly Clear", "🌤️"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Cloudy", "☁️"],

        45: ["Foggy", "🌫️"],
        48: ["Foggy", "🌫️"],

        51: ["Light Drizzle", "🌦️"],
        53: ["Drizzle", "🌦️"],
        55: ["Heavy Drizzle", "🌧️"],

        61: ["Light Rain", "🌦️"],
        63: ["Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],

        71: ["Light Snow", "🌨️"],
        73: ["Snow", "❄️"],
        75: ["Heavy Snow", "❄️"],

        80: ["Rain Showers", "🌦️"],
        81: ["Rain Showers", "🌧️"],
        82: ["Heavy Showers", "⛈️"],

        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm", "⛈️"],
        99: ["Thunderstorm", "⛈️"]

    };

    return weather[code] ||
        ["Unknown", "🌤️"];
}


async function searchWeather() {

    const city =
        cityInput.value.trim();

    weatherError.textContent = "";

    if (!city) {

        weatherError.textContent =
            "Please enter a city name.";

        return;
    }

    weatherBtn.disabled = true;
    weatherBtn.textContent = "Loading...";


    try {

        const locationResponse =
            await fetch(
                "https://geocoding-api.open-meteo.com/v1/search?name=" +
                encodeURIComponent(city) +
                "&count=1&language=en&format=json"
            );


        if (!locationResponse.ok) {
            throw new Error("Location service unavailable.");
        }


        const locationData =
            await locationResponse.json();


        if (!locationData.results ||
            locationData.results.length === 0) {

            throw new Error(
                "City not found. Please try another city."
            );

        }


        const location =
            locationData.results[0];


        const weatherResponse =
            await fetch(
                "https://api.open-meteo.com/v1/forecast?" +
                "latitude=" + location.latitude +
                "&longitude=" + location.longitude +
                "&current=" +
                "temperature_2m," +
                "relative_humidity_2m," +
                "apparent_temperature," +
                "weather_code," +
                "wind_speed_10m" +
                "&timezone=auto"
            );


        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable.");
        }


        const data =
            await weatherResponse.json();


        const current =
            data.current;


        const weather =
            getWeatherInfo(
                current.weather_code
            );


        cityName.textContent =
            location.name +
            ", " +
            location.country_code;


        temperature.textContent =
            Math.round(
                current.temperature_2m
            ) + "°C";


        weatherCondition.textContent =
            weather[0];


        weatherIcon.textContent =
            weather[1];


        humidity.textContent =
            current.relative_humidity_2m +
            "%";


        wind.textContent =
            Math.round(
                current.wind_speed_10m
            ) + " km/h";


        feelsLike.textContent =
            Math.round(
                current.apparent_temperature
            ) + "°C";


    } catch (error) {

        weatherError.textContent =
            error.message;

    } finally {

        weatherBtn.disabled = false;
        weatherBtn.textContent = "Search";

    }

}


weatherBtn.addEventListener(
    "click",
    searchWeather
);


cityInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            searchWeather();
        }

    }
);


/* =========================
   TODO APP
========================= */

const taskForm =
    document.getElementById("taskForm");

const taskInput =
    document.getElementById("taskInput");

const taskList =
    document.getElementById("taskList");

const emptyText =
    document.getElementById("emptyText");

const totalTasks =
    document.getElementById("totalTasks");

const completedTasks =
    document.getElementById("completedTasks");

const pendingTasks =
    document.getElementById("pendingTasks");


let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];


function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


function updateStats() {

    const completed =
        tasks.filter(
            function (task) {
                return task.completed;
            }
        ).length;


    totalTasks.textContent =
        tasks.length;

    completedTasks.textContent =
        completed;

    pendingTasks.textContent =
        tasks.length - completed;

}


function renderTasks() {

    taskList.innerHTML = "";

    emptyText.style.display =
        tasks.length === 0
            ? "block"
            : "none";


    tasks.forEach(function (task) {

        const li =
            document.createElement("li");

        li.className = "task";


        if (task.completed) {
            li.classList.add("completed");
        }


        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;


        checkbox.addEventListener(
            "change",
            function () {

                task.completed =
                    checkbox.checked;

                saveTasks();
                renderTasks();

            }
        );


        const text =
            document.createElement("span");

        text.className = "task-text";
        text.textContent = task.text;


        const deleteButton =
            document.createElement("button");

        deleteButton.className =
            "delete-btn";

        deleteButton.textContent =
            "Delete";


        deleteButton.addEventListener(
            "click",
            function () {

                tasks =
                    tasks.filter(
                        function (item) {
                            return item.id !== task.id;
                        }
                    );

                saveTasks();
                renderTasks();

            }
        );


        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


    updateStats();

}


taskForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const text =
            taskInput.value.trim();


        if (!text) {
            return;
        }


        tasks.push({

            id: Date.now(),

            text: text,

            completed: false

        });


        saveTasks();

        taskInput.value = "";

        renderTasks();

        taskInput.focus();

    }
);


renderTasks();


/* =========================
   FOOTER YEAR
========================= */

document.getElementById("year")
    .textContent =
    new Date().getFullYear();