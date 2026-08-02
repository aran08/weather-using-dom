import { APIKEY } from "./apiKey.js";
const searchArea = document.querySelector("#search");
const searchButton = document.querySelector(".search-button");

searchButton.addEventListener("click", handleSearch);

async function handleSearch() {
  const searchText = searchArea.value;
  try {
    const response = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=${searchText}&limit=1&appid=${APIKEY}`,
    );
    const data = await response.json();
    handleWeatherSearch(data[0].lat, data[0].lon);
  } catch (error) {
    console.log("Error", error);
  }
}

async function handleWeatherSearch(lat, lon) {
  try {
    const response = await fetch(`
            https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${APIKEY}`);
    const data = await response.json();
    const weather = {
      humid: data.main.humidity,
      temp: Number((data.main.temp - 273.15).toFixed(2)),
      wind: data.wind.speed,
    };

    createDisplaySection(weather);
  } catch (error) {
    console.log("Error", error);
  }
}

function createDisplaySection(weatherData) {
  const parentDiv = document.querySelector(".display-section");
  const mainPage = document.querySelector(".main-page");

  const temp = document.querySelector(".temp");
  const humidity = document.querySelector(".humidity");
  const wind = document.querySelector(".wind");

  temp.textContent = weatherData.temp;
  humidity.textContent = weatherData.humid;
  wind.textContent = weatherData.wind;

  parentDiv.style.display = "block";
  mainPage.style.height = "80vh";
}
