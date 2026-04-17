/**
 * Funciones para interactuar con la API Open-Meteo
 */

/**
 * Obtiene las coordenadas geográficas de una ciudad usando la API de geocodificación de Open-Meteo
 * @param {string} cityName - Nombre de la ciudad a buscar (ej: "Madrid", "New York", "Tokyo")
 * @returns {Promise<Object>} Objeto con información de ubicación que incluye:
 *   - latitude: {number} Latitud en grados decimales
 *   - longitude: {number} Longitud en grados decimales
 *   - name: {string} Nombre oficial de la ciudad encontrada
 *   - country: {string} Código del país (ej: "ES", "US", "JP")
 *   - admin1: {string} Nombre de la región/estado (o cadena vacía si no aplica)
 * @throws {Error} Si la ciudad no se encuentra, hay problemas de red o errores en la API
 *
 * @example
 * try {
 *   const location = await geocodeCity("Madrid");
 *   console.log(location);
 *   // Resultado: {
 *   //   latitude: 40.4165,
 *   //   longitude: -3.7026,
 *   //   name: "Madrid",
 *   //   country: "ES",
 *   //   admin1: "Madrid"
 *   // }
 * } catch (error) {
 *   console.error('Error:', error.message);
 *   // Posibles errores:
 *   // - "No se encontró la ciudad: CiudadDesconocida"
 *   // - "Error al geocodificar: Error de conexión de red..."
 * }
 */
async function geocodeCity(cityName) {
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=es&format=json`,
    );

    if (!response.ok) {
      throw new Error("Error en la búsqueda de geocodificación");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error(`No se encontró la ciudad: ${cityName}`);
    }

    const result = data.results[0];
    return {
      latitude: result.latitude,
      longitude: result.longitude,
      name: result.name,
      country: result.country,
      admin1: result.admin1 || "",
    };
  } catch (error) {
    throw new Error(`Error al geocodificar: ${error.message}`);
  }
}

/**
 * Obtiene los datos del clima actual de Open-Meteo
 * @param {number} latitude - Latitud (debe estar entre -90 y 90)
 * @param {number} longitude - Longitud (debe estar entre -180 y 180)
 * @returns {Promise<Object>} Datos del clima actual con propiedades como temperature_2m, weather_code, etc.
 * @throws {Error} Si las coordenadas son inválidas o hay errores en la API
 *
 * @example
 * try {
 *   const weather = await getWeatherData(40.7128, -74.0060);
 *   console.log(`Temperatura: ${weather.temperature_2m}°C`);
 * } catch (error) {
 *   console.error('Error:', error.message);
 * }
 */
async function getWeatherData(latitude, longitude) {
  // Validar coordenadas
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    throw new Error("Las coordenadas deben ser números válidos");
  }

  if (latitude < -90 || latitude > 90) {
    throw new Error("La latitud debe estar entre -90 y 90 grados");
  }

  if (longitude < -180 || longitude > 180) {
    throw new Error("La longitud debe estar entre -180 y 180 grados");
  }

  try {
    // Construir URL de manera más clara
    const baseUrl = "https://api.open-meteo.com/v1/forecast";
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,uv_index,is_day",
      timezone: "auto",
    });

    const url = `${baseUrl}?${params.toString()}`;

    const response = await fetch(url);

    // Manejo específico de códigos de error HTTP
    if (!response.ok) {
      switch (response.status) {
        case 400:
          throw new Error("Solicitud inválida - coordenadas fuera de rango");
        case 404:
          throw new Error("Servicio de clima no disponible");
        case 429:
          throw new Error("Demasiadas solicitudes - espera un momento");
        case 500:
        case 502:
        case 503:
          throw new Error("Servicio temporalmente no disponible");
        default:
          throw new Error(`Error del servidor: ${response.status}`);
      }
    }

    const data = await response.json();

    // Validar que la respuesta tenga la estructura esperada
    if (!data || !data.current) {
      throw new Error("Respuesta de la API incompleta o inválida");
    }

    // Validar campos críticos
    const requiredFields = ["temperature_2m", "weather_code"];
    for (const field of requiredFields) {
      if (!(field in data.current)) {
        throw new Error(`Campo requerido faltante en la respuesta: ${field}`);
      }
    }

    return data.current;
  } catch (error) {
    // Manejo específico de errores de red
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error(
        "Error de conexión de red. Verifica tu conexión a Internet.",
      );
    }

    // Re-lanzar errores personalizados o crear uno genérico
    if (error.message.includes("Error")) {
      throw error;
    } else {
      throw new Error(`Error al obtener el clima: ${error.message}`);
    }
  }
}

/**
 * Obtiene el pronóstico meteorológico de 5 días de Open-Meteo
 * @param {number} latitude - Latitud (debe estar entre -90 y 90)
 * @param {number} longitude - Longitud (debe estar entre -180 y 180)
 * @returns {Promise<Array>} Arreglo con 5 objetos de pronóstico diario
 * @throws {Error} Si las coordenadas son inválidas o hay errores en la API
 *
 * @example
 * try {
 *   const forecast = await getFiveDayForecast(40.7128, -74.0060);
 *   console.log(forecast);
 * } catch (error) {
 *   console.error('Error:', error.message);
 * }
 */
async function getFiveDayForecast(latitude, longitude) {
  // Validar coordenadas
  if (typeof latitude !== "number" || typeof longitude !== "number") {
    throw new Error("Las coordenadas deben ser números válidos");
  }

  if (latitude < -90 || latitude > 90) {
    throw new Error("La latitud debe estar entre -90 y 90 grados");
  }

  if (longitude < -180 || longitude > 180) {
    throw new Error("La longitud debe estar entre -180 y 180 grados");
  }

  try {
    const baseUrl = "https://api.open-meteo.com/v1/forecast";
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      daily:
        "weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum",
      forecast_days: "5",
      timezone: "auto",
    });

    const url = `${baseUrl}?${params.toString()}`;
    const response = await fetch(url);

    if (!response.ok) {
      switch (response.status) {
        case 400:
          throw new Error("Solicitud inválida - coordenadas fuera de rango");
        case 404:
          throw new Error("Servicio de clima no disponible");
        case 429:
          throw new Error("Demasiadas solicitudes - espera un momento");
        case 500:
        case 502:
        case 503:
          throw new Error("Servicio temporalmente no disponible");
        default:
          throw new Error(`Error del servidor: ${response.status}`);
      }
    }

    const data = await response.json();

    if (!data || !data.daily || !data.daily.time) {
      throw new Error("Respuesta de la API incompleta o inválida");
    }

    const {
      time,
      weathercode,
      temperature_2m_max,
      temperature_2m_min,
      precipitation_sum,
    } = data.daily;
    if (
      !time.length ||
      !weathercode.length ||
      !temperature_2m_max.length ||
      !temperature_2m_min.length
    ) {
      throw new Error(
        "Datos de pronóstico incompletos en la respuesta de la API",
      );
    }

    return time.map((date, index) => ({
      date,
      weatherCode: weathercode[index],
      maxTemp: temperature_2m_max[index],
      minTemp: temperature_2m_min[index],
      precipitation: precipitation_sum ? precipitation_sum[index] : null,
    }));
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error(
        "Error de conexión de red. Verifica tu conexión a Internet.",
      );
    }

    if (error.message.includes("Error")) {
      throw error;
    } else {
      throw new Error(`Error al obtener el pronóstico: ${error.message}`);
    }
  }
}

/**
 * Obtiene información completa del clima para una ciudad (ubicación + datos meteorológicos)
 * Combina geocodificación y obtención de datos del clima en una sola operación
 * @param {string} cityName - Nombre de la ciudad a buscar (ej: "Barcelona", "London", "Paris")
 * @returns {Promise<Object>} Objeto con información completa que incluye:
 *   - location: {Object} Datos de ubicación (latitude, longitude, name, country, admin1)
 *   - weather: {Object} Datos meteorológicos actuales (temperature_2m, weather_code, etc.)
 *   - forecast: {Array} Pronóstico de 5 días con temperaturas y códigos de clima
 * @throws {Error} Si la ciudad no se encuentra, hay problemas de red o errores en las APIs
 *
 * @example
 * try {
 *   const result = await fetchWeatherByCity("Barcelona");
 *   console.log(`Clima en ${result.location.name}:`);
 *   console.log(`Temperatura: ${result.weather.temperature_2m}°C`);
 *   console.log(result.forecast);
 * } catch (error) {
 *   console.error('Error:', error.message);
 *   // Posibles errores:
 *   // - "No se encontró la ciudad: CiudadDesconocida"
 *   // - "Las coordenadas deben ser números válidos"
 *   // - "Error de conexión de red..."
 * }
 */
async function fetchWeatherByCity(cityName) {
  try {
    // Primero obtener las coordenadas
    const location = await geocodeCity(cityName);

    // Luego obtener el clima y el pronóstico de manera paralela
    const [weather, forecast] = await Promise.all([
      getWeatherData(location.latitude, location.longitude),
      getFiveDayForecast(location.latitude, location.longitude),
    ]);

    // Combinar los datos
    return {
      location: location,
      weather: weather,
      forecast: forecast,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Función simplificada para obtener el clima de una ciudad (ideal para principiantes)
 * Recibe el nombre de una ciudad, obtiene automáticamente las coordenadas y retorna
 * información del clima actual en un formato simple y fácil de usar.
 *
 * Esta función valida la entrada, maneja errores de red y proporciona mensajes
 * de error específicos en español para una mejor experiencia de usuario.
 *
 * @param {string} cityName - Nombre de la ciudad a buscar (ej: "Madrid", "New York", "東京")
 * @returns {Promise<Object>} Objeto JSON simplificado con:
 *   - city: {string} Nombre de la ciudad encontrada
 *   - temperature: {number} Temperatura actual en grados Celsius (redondeada a 1 decimal)
 *   - description: {string} Descripción del clima actual en español
 * @throws {Error} Si el nombre de la ciudad es inválido, no se encuentra, o hay problemas de red/API
 *
 * @example
 * // Ejemplo básico
 * try {
 *     const weather = await getWeatherByCityName('Madrid');
 *     console.log(weather);
 *     // Resultado: { city: 'Madrid', temperature: 22.5, description: 'Parcialmente nublado' }
 * } catch (error) {
 *     console.error('Error:', error.message);
 * }
 *
 * @example
 * // Uso en aplicación web
 * async function mostrarClima() {
 *     const cityInput = document.getElementById('cityInput');
 *     const resultDiv = document.getElementById('result');
 *
 *     try {
 *         const weather = await getWeatherByCityName(cityInput.value);
 *         resultDiv.innerHTML = `
 *             <h2>Clima en ${weather.city}</h2>
 *             <p>Temperatura: ${weather.temperature}°C</p>
 *             <p>Condición: ${weather.description}</p>
 *         `;
 *     } catch (error) {
 *         resultDiv.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
 *     }
 * }
 *
 * // Posibles errores y cómo manejarlos:
 * // - "El nombre de la ciudad debe ser un texto válido." → Validar entrada del usuario
 * // - "La ciudad 'XYZ' no se encontró. Por favor, verifica el nombre." → Sugerir correcciones
 * // - "Error de conexión de red..." → Mostrar mensaje de "verificar conexión"
 */
async function getWeatherByCityName(cityName) {
  // Validar entrada
  if (!cityName || typeof cityName !== "string") {
    throw new Error("El nombre de la ciudad debe ser un texto válido.");
  }

  const trimmedCityName = cityName.trim();

  if (trimmedCityName.length === 0) {
    throw new Error("Por favor, proporciona un nombre de ciudad válido.");
  }

  if (trimmedCityName.length > 100) {
    throw new Error("El nombre de la ciudad es demasiado largo.");
  }

  try {
    // Paso 1: Obtener coordenadas usando Geocoding API
    let location;
    try {
      location = await geocodeCity(trimmedCityName);
    } catch (error) {
      if (error.message.includes("No se encontró la ciudad")) {
        throw new Error(
          `La ciudad "${trimmedCityName}" no se encontró. Por favor, verifica el nombre.`,
        );
      }
      throw new Error(`Error al buscar la ciudad: ${error.message}`);
    }

    // Paso 2: Obtener datos del clima actual
    let weatherData;
    try {
      weatherData = await getWeatherData(location.latitude, location.longitude);
    } catch (error) {
      throw new Error(`Error al obtener los datos del clima: ${error.message}`);
    }

    // Paso 3: Obtener la descripción del clima desde el código WMO
    const weatherDescription = getWeatherDescription(
      weatherData.weather_code,
      weatherData.is_day,
    );

    // Paso 4: Estructurar y retornar el objeto JSON simple
    return {
      city: location.name,
      temperature: Math.round(weatherData.temperature_2m * 10) / 10, // Redondear a 1 decimal
      description: weatherDescription,
    };
  } catch (error) {
    // Manejo de errores de red
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error(
        "Error de conexión de red. Por favor, verifica tu conexión a Internet.",
      );
    }
    // Re-lanzar el error con el mensaje personalizado
    throw error;
  }
}
