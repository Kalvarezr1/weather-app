/**
 * Archivo principal - Flujo y eventos de la aplicación
 */

/**
 * Busca el clima de una ciudad
 */
async function searchWeather() {
    const cityName = getInputValue();

    // Validar que el input no esté vacío
    if (!isValidCityName(cityName)) {
        showError('Por favor, ingresa un nombre de ciudad válido.');
        return;
    }

    showLoading();

    try {
        const weatherData = await fetchWeatherByCity(cityName);
        displayWeather(weatherData);
        clearInput();
    } catch (error) {
        showError(error.message);
        focusInput();
    }
}

/**
 * Inicializa los event listeners
 */
function initEventListeners() {
    // Click en botón de búsqueda
    elements.searchBtn.addEventListener('click', searchWeather);

    // Enter en input
    elements.cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            searchWeather();
        }
    });
}

/**
 * Inicializar la aplicación
 */
function init() {
    initEventListeners();
    focusInput();
    console.log('✅ Aplicación del clima cargada correctamente');
}

// Ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
