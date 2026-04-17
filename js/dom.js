/**
 * Funciones para manipular el DOM y mostrar datos del clima
 */

const elements = {
  cityInput: document.getElementById("cityInput"),
  searchBtn: document.getElementById("searchBtn"),
  loading: document.getElementById("loading"),
  error: document.getElementById("error"),
  weatherContainer: document.getElementById("weatherContainer"),
  cityName: document.getElementById("cityName"),
  date: document.getElementById("date"),
  temp: document.getElementById("temp"),
  description: document.getElementById("description"),
  feelsLike: document.getElementById("feelsLike"),
  humidity: document.getElementById("humidity"),
  windSpeed: document.getElementById("windSpeed"),
  pressure: document.getElementById("pressure"),
  uvIndex: document.getElementById("uvIndex"),
  forecastContainer: document.getElementById("forecastContainer"),
  forecastList: document.getElementById("forecastList"),
};

/**
 * Muestra el contenedor de carga
 */
function showLoading() {
  hideAll();
  elements.loading.classList.remove("hidden");
}

/**
 * Oculta el contenedor de carga
 */
function hideLoading() {
  elements.loading.classList.add("hidden");
}

/**
 * Muestra un mensaje de error
 * @param {string} message - Mensaje de error a mostrar
 */
function showError(message) {
  hideAll();
  elements.error.textContent = message;
  elements.error.classList.remove("hidden");
}

/**
 * Oculta el mensaje de error
 */
function hideError() {
  elements.error.classList.add("hidden");
}

/**
 * Oculta todos los contenedores principales
 */
function hideAll() {
  hideLoading();
  hideError();
  elements.weatherContainer.classList.add("hidden");
  elements.forecastContainer.classList.add("hidden");
  clearForecast();
}

/**
 * Limpia el pronóstico de 5 días
 */
function clearForecast() {
  if (elements.forecastList) {
    elements.forecastList.innerHTML = "";
  }
}

/**
 * Renderiza el pronóstico de 5 días en la interfaz
 * @param {Array} forecast - Arreglo de pronóstico diario
 */
function displayForecast(forecast) {
  if (!forecast || !forecast.length) {
    elements.forecastContainer.classList.add("hidden");
    return;
  }

  elements.forecastList.innerHTML = "";

  forecast.forEach((day) => {
    const card = document.createElement("div");
    card.className = "forecast-card";

    const dayDate = new Date(day.date);
    const displayDay = dayDate.toLocaleDateString("es-ES", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

    const emoji = getWeatherEmoji(day.weatherCode, true);
    const description = getWeatherDescription(day.weatherCode, true);

    card.innerHTML = `
            <div class="forecast-day">${displayDay}</div>
            <div class="forecast-icon">${emoji}</div>
            <div class="forecast-description">${description}</div>
            <div class="forecast-temp">
                <span class="forecast-max">${roundToTwo(day.maxTemp)}°</span>
                <span class="forecast-min">${roundToTwo(day.minTemp)}°</span>
            </div>
        `;

    elements.forecastList.appendChild(card);
  });

  elements.forecastContainer.classList.remove("hidden");
}

/**
 * Actualiza la UI con los datos del clima
 * @param {Object} data - Objeto con location y weather
 */
function displayWeather(data) {
  hideAll();

  const { location, weather, forecast } = data;
  const description = getWeatherDescription(
    weather.weather_code,
    weather.is_day,
  );
  const emoji = getWeatherEmoji(weather.weather_code, weather.is_day);

  // Actualizar encabezado
  elements.cityName.textContent = `${emoji} ${location.name}, ${location.country}`;
  if (location.admin1) {
    elements.cityName.textContent += ` (${location.admin1})`;
  }
  elements.date.textContent = formatDate();

  // Actualizar temperatura
  elements.temp.textContent = roundToTwo(weather.temperature_2m);

  // Actualizar descripción
  elements.description.textContent = description;
  elements.feelsLike.textContent = `Sensación térmica: ${roundToTwo(weather.apparent_temperature)}°C`;

  // Actualizar detalles
  elements.humidity.textContent = `${weather.relative_humidity_2m}%`;
  elements.windSpeed.textContent = `${roundToTwo(weather.wind_speed_10m)} km/h`;
  elements.pressure.textContent = `${roundToTwo(weather.pressure_msl)} hPa`;
  elements.uvIndex.textContent = roundToTwo(weather.uv_index);

  // Mostrar contenedores
  elements.weatherContainer.classList.remove("hidden");
  displayForecast(forecast);
}

/**
 * Limpia el input de búsqueda
 */
function clearInput() {
  elements.cityInput.value = "";
}

/**
 * Obtiene el valor del input de búsqueda
 * @returns {string} Valor del input
 */
function getInputValue() {
  return elements.cityInput.value.trim();
}

/**
 * Enfoca el input
 */
function focusInput() {
  elements.cityInput.focus();
}
