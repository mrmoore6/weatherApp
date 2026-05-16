const city = document.getElementById("city");
const state = document.getElementById("state");
const weatherData = document.getElementById("weather-data");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const weatherImg = document.getElementById("weather-img");
searchBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const cityInput = encodeURIComponent(city.value);
  const stateInput = encodeURIComponent(state.value);
  const weatherUrl = `https://wttr.in/${cityInput},${stateInput}?format=j1`;

  weatherData.textContent = "loading...";
  weatherData.classList.add("loading");

  fetch(weatherUrl)
    .then((response) => response.json())
    .then((data) => {
      const currentTime = new Date();
      const currentHour = currentTime.getHours();
      const highTemp = data.weather[0].maxtempF;
      const lowTemp = data.weather[0].mintempF;
      const current = data.current_condition[0].temp_F;
      const weatherDesc = data.current_condition[0].weatherDesc[0].value;
      if (weatherDesc.includes("Sunny") || weatherDesc.includes("Clear")) {
        if (currentHour >= 6 && currentHour < 18) {
          weatherImg.src = "sunimage.jpg";
        } else {
          weatherImg.src = "moon.jpeg";
        }
      } else if (weatherDesc.includes("Rain")) {
        if (currentHour >= 6 && currentHour < 18) {
          weatherImg.src = "rainimg.jpg";
        } else {
          weatherImg.src = "rainingmoon.jpg";
        }
      } else if (
        weatherDesc.includes("Cloud") ||
        weatherDesc.includes("Partly cloudy") ||
        weatherDesc.includes("Overcast")
      ) {
        if (currentHour >= 6 && currentHour < 18) {
          weatherImg.src = "cloud.jpg";
        } else {
          weatherImg.src = "cloudmoon.jpeg";
        }
      } else if (weatherDesc.includes("Snow")) {
        if (currentHour >= 6 && currentHour < 18) {
          weatherImg.src = "snowimg.jpg";
        } else {
          weatherImg.src = "snowingmoon.jpeg";
        }
      } else {
        weatherImg.src = " ";
      }
      weatherData.classList.remove("loading");
      weatherData.textContent = `Today: ${highTemp}\u00B0 F | Tonight: ${lowTemp}\u00B0 F | Current: ${current}\u00B0 F | ${weatherDesc}`;
    })

    .catch((error) => {
      weatherData.classList.remove("loading");
      weatherData.textContent = "Not Valid Location";
    });
});

clearBtn.addEventListener("click", () => {
  city.value = "";
  state.value = "";
});
