/**
 * Funciones utilitarias para la aplicación del clima
 */

/**
 * Obtiene la descripción del código WMO
 * @param {number} code - Código del clima WMO
 * @param {boolean} isDay - Si es de día (true) o noche (false)
 * @returns {string} Descripción del clima
 */
function getWeatherDescription(code, isDay) {
    const weatherCodes = {
        0: 'Cielo despejado',
        1: 'Mayormente despejado',
        2: 'Parcialmente nublado',
        3: 'Nublado',
        45: 'Niebla',
        48: 'Niebla con escarcha',
        51: 'Llovizna ligera',
        53: 'Llovizna moderada',
        55: 'Llovizna densa',
        61: 'Lluvia ligera',
        63: 'Lluvia moderada',
        65: 'Lluvia fuerte',
        71: 'Nieve ligera',
        73: 'Nieve moderada',
        75: 'Nieve fuerte',
        77: 'Granos de nieve',
        80: 'Lluvia ligera',
        81: 'Lluvia moderada',
        82: 'Lluvia fuerte',
        85: 'Nieve ligera',
        86: 'Nieve fuerte',
        95: 'Tormenta',
        96: 'Tormenta con granizo ligero',
        99: 'Tormenta con granizo fuerte'
    };

    return weatherCodes[code] || 'Condición desconocida';
}

/**
 * Obtiene un emoji basado en el código del clima
 * @param {number} code - Código del clima WMO
 * @param {boolean} isDay - Si es de día
 * @returns {string} Emoji del clima
 */
function getWeatherEmoji(code, isDay) {
    const day = {
        0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 45: '🌫️', 48: '🌫️',
        51: '🌦️', 53: '🌦️', 55: '🌧️', 61: '🌧️', 63: '🌧️', 65: '⛈️',
        71: '❄️', 73: '❄️', 75: '❄️', 77: '❄️', 80: '🌧️', 81: '🌧️',
        82: '⛈️', 85: '🌨️', 86: '🌨️', 95: '⛈️', 96: '⛈️', 99: '⛈️'
    };

    const night = {
        0: '🌙', 1: '🌙', 2: '🌤️', 3: '☁️', 45: '🌫️', 48: '🌫️',
        51: '🌦️', 53: '🌦️', 55: '🌧️', 61: '🌧️', 63: '🌧️', 65: '⛈️',
        71: '❄️', 73: '❄️', 75: '❄️', 77: '❄️', 80: '🌧️', 81: '🌧️',
        82: '⛈️', 85: '🌨️', 86: '🌨️', 95: '⛈️', 96: '⛈️', 99: '⛈️'
    };

    const emojiMap = isDay ? day : night;
    return emojiMap[code] || '🌡️';
}

/**
 * Formatea la fecha actual en formato legible
 * @returns {string} Fecha formateada
 */
function formatDate() {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    return new Date().toLocaleDateString('es-ES', options);
}

/**
 * Redondea un número a dos decimales
 * @param {number} num - Número a redondear
 * @returns {number} Número redondeado
 */
function roundToTwo(num) {
    return Math.round(num * 100) / 100;
}

/**
 * Valida si una cadena es un nombre de ciudad válido
 * @param {string} city - Nombre de la ciudad
 * @returns {boolean} True si es válido
 */
function isValidCityName(city) {
    return city.trim().length > 0 && city.trim().length <= 100;
}
