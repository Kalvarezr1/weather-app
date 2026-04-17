# Aplicación del Clima ⛅

Una aplicación web simple y elegante para consultar el clima actual de cualquier ciudad usando la API de Open-Meteo.

## Características

- 🔍 Búsqueda de ciudades por nombre
- 🌡️ Temperatura actual y sensación térmica
- 💧 Información de humedad, viento, presión e índice UV
- �️ Pronóstico meteorológico de 5 días
- �🎨 Interfaz responsiva y moderna
- 📱 Compatible con dispositivos móviles
- 🚀 No requiere autenticación de API

## Estructura del Proyecto

```
weather-app/
├── index.html              # Archivo HTML principal
├── README.md               # Este archivo
├── DOCUMENTACION.md        # Documentación de la función getWeatherByCityName()
├── css/
│   └── styles.css         # Estilos CSS
├── js/
│   ├── main.js            # Lógica principal y eventos
│   ├── api.js             # Llamadas a la API Open-Meteo
│   ├── dom.js             # Manipulación del DOM
│   ├── utils.js           # Funciones utilitarias
│   └── ejemplos.js        # 10 ejemplos prácticos para principiantes
├── assets/
│   └── icons/             # Iconos
└── package.json           # Configuración del proyecto
```

## Uso

1. Abre `index.html` en tu navegador
2. Ingresa el nombre de una ciudad
3. Presiona "Buscar" o Enter
4. ¡Visualiza el clima actual!

## 🧪 Testing y Validación

Esta aplicación incluye **27 pruebas automatizadas** para garantizar calidad:

### Pruebas Básicas (12 tests)

```javascript
// En consola (F12):
runAllTests();
```

Cubre: Entrada válida, errores básicos, estructura de datos

### Pruebas Avanzadas (15 tests) - NUEVO ⭐

```javascript
// En consola (F12):
runAdvancedTests();
```

Cubre: Fallos API, caracteres especiales, coordenadas extremas, conexión lenta

### Cobertura Completa

- ✅ Nombre de ciudad válido
- ✅ Ciudad no existente
- ✅ Entrada vacía
- ✅ Fallo en API (simulado)
- ✅ Caracteres especiales (acentos, apóstrofos)
- ✅ Coordenadas extremas
- ✅ Conexión lenta/inestable

📖 **[TEST_COVERAGE.md](TEST_COVERAGE.md)** - Matriz completa de cobertura
📖 **[VALIDACION_PRUEBAS.md](VALIDACION_PRUEBAS.md)** - Detalles técnicos

---

## 🎓 Para Desarrolladores Principiantes

Esta aplicación incluye una función especialmente diseñada para que aprendas JavaScript asincrónico:

### Función: `getWeatherByCityName()`

Una función simple que recibe el nombre de una ciudad y retorna el clima actual.

```javascript
// Uso básico
const weather = await getWeatherByCityName("Madrid");
console.log(weather);
// Resultado: { city: "Madrid", temperature: 22.5, description: "Parcialmente nublado" }
```

**Con manejo de errores:**

```javascript
try {
  const weather = await getWeatherByCityName("París");
  console.log(`Clima en ${weather.city}: ${weather.temperature}°C`);
} catch (error) {
  console.error("Error:", error.message);
}
```

### Características de la Función:

- ✅ Valida entrada (solo texto válido)
- ✅ Maneja ciudades no encontradas
- ✅ Detecta errores de red
- ✅ Retorna objeto simple y claro
- ✅ Completamente documentada

### Recursos para Aprender:

- 📖 **[DOCUMENTACION.md](DOCUMENTACION.md)** - Documentación completa con ejemplos
- 🧪 **[js/ejemplos.js](js/ejemplos.js)** - 10 ejemplos prácticos listos para usar
- 🧪 **[js/pruebas.js](js/pruebas.js)** - 12 pruebas básicas de funcionalidad
- 🧪 **[js/pruebas-avanzadas.js](js/pruebas-avanzadas.js)** - 15 pruebas de casos extremos
- 🔗 **[Open-Meteo Docs](https://open-meteo.com/en/docs)** - Documentación oficial de las APIs

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con gradientes y animations
- **JavaScript Vanilla**: Manejo de eventos y API calls
- **Open-Meteo API**: Datos gratuitos del clima sin autenticación

## APIs Utilizadas

### Open-Meteo Geocoding API

Convierte nombres de ciudades en coordenadas geográficas.

```
https://geocoding-api.open-meteo.com/v1/search
```

### Open-Meteo Weather API

Obtiene datos del clima actual basado en coordenadas.

```
https://api.open-meteo.com/v1/forecast
```

## Funcionalidades Detalladas

### Búsqueda de Ciudades

- Valida que el nombre de la ciudad sea válido
- Busca en la base de datos global de OpenMeteo
- Muestra información del país y región

### Datos Mostrados

- **Temperatura**: Temperatura actual en Celsius
- **Sensación Térmica**: Temperatura aparente
- **Humedad**: Porcentaje relativo de humedad
- **Viento**: Velocidad del viento en km/h
- **Presión**: Presión atmosférica en hPa
- **Índice UV**: Índice de radiación ultravioleta
- **Descripción**: Descripción del clima en español

### Códigos de Clima (WMO)

La aplicación traduce códigos WMO estándar a descripciones en español:

- 0: Cielo despejado
- 1-3: Nubosidad variable
- 45-48: Niebla
- 51-82: Precipitaciones
- 95-99: Tormentas

## Mejoras Futuras

- [x] Pronóstico de 5 días
- [ ] Historial de búsquedas
- [ ] Geolocalización automática
- [ ] Unidades customizables (Celsius/Fahrenheit)
- [ ] Modo oscuro
- [ ] Almacenamiento local con localStorage
- [ ] PWA (Progressive Web App)

## Funciones Disponibles para Desarrolladores

### En el archivo `api.js`

1. **`getWeatherByCityName(cityName)`** (NUEVA)
   - Para principiantes
   - Retorna: `{ city, temperature, description }`
   - Uso: `const weather = await getWeatherByCityName("Madrid")`
   - [Ver documentación completa](DOCUMENTACION.md)

2. **`geocodeCity(cityName)`**
   - Convierte nombre de ciudad en coordenadas
   - Retorna: `{ latitude, longitude, name, country, admin1 }`

3. **`getWeatherData(latitude, longitude)`**
   - Obtiene datos del clima por coordenadas
   - Retorna: Objeto con datos meteorológicos completos

4. **`fetchWeatherByCity(cityName)`**
   - Función completa que usa geocodeCity y getWeatherData
   - Retorna: `{ location, weather }`

### En el archivo `utils.js`

1. **`getWeatherDescription(code, isDay)`**
   - Convierte código WMO a descripción en español
   - Retorna: `string` con descripción del clima

2. **`getWeatherEmoji(code, isDay)`**
   - Obtiene emoji según el código WMO
   - Retorna: `string` con emoji

### En el archivo `dom.js`

Funciones para mostrar/ocultar elementos de la interfaz:

- `showLoading()` - Muestra indicador de carga
- `hideLoading()` - Oculta indicador de carga
- `showError(message)` - Muestra mensaje de error
- `showWeather(data)` - Muestra datos del clima
- Y más...

## Browser Compatibility

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅

## Notas

- La aplicación no almacena datos del usuario
- No requiere una API key
- Los datos se obtienen en tiempo real desde Open-Meteo
- Respuestas rápidas (típicamente < 1 segundo)

## Autor

Creado como proyecto educativo en JavaScript vanilla.

## Licencia

Este proyecto es libre de usar con fines educativos.

## Uso Comercial

Esta aplicación **no está destinada para uso comercial**. Utiliza el servicio gratuito de Open-Meteo, que tiene restricciones de uso no comercial según sus términos de servicio. Para uso comercial, considera las siguientes recomendaciones:

### Recomendaciones para Uso Comercial

Si deseas adaptar esta aplicación para uso comercial, considera la opción de autoalojar Open-Meteo:

1. **Cambiar los endpoints en `js/api.js`**:
   - Reemplaza las URLs de `https://geocoding-api.open-meteo.com/v1/search` y `https://api.open-meteo.com/v1/forecast` por la URL de tu servidor Open-Meteo self-hosted (ej: `https://mi-open-meteo.local/v1/search`).

2. **Añadir una configuración central de URL**:
   - Crea `js/config.js` con `const API_BASE_URL = "https://mi-open-meteo.local";`
   - O usa un archivo de configuración si montas un proxy backend.

3. **Posible cambio de arquitectura**:
   - Si agregas un backend/proxy, el frontend llamaría a tu API interna, y el backend solicitaría a tu instancia Open-Meteo. Esto es más seguro y te da control total sobre la carga y autenticación.

4. **Actualizar documentación**:
   - Modifica `README.md`, `DOCUMENTACION.md` y `ARQUITECTURA.md` para explicar que ahora se usa un servidor Open-Meteo self-hosted y no el servicio gratuito remoto.

5. **Atribución y licencias**:
   - Mantén la atribución visible a Open-Meteo donde se muestren datos, ya que los datos provienen de fuentes abiertas.
   - Si usas o modificas el código de Open-Meteo, ten en cuenta que está bajo `AGPLv3`.

6. **Si quieres hacerlo más flexible**:
   - Cambia `js/api.js` para usar una constante `BASE_URL` en lugar de URLs hardcodeadas.
   - Por ejemplo: `const baseUrl = `${API_BASE_URL}/v1/forecast`;`

### Resumen rápido

Los cambios clave son: actualizar las URLs de la API en `js/api.js`, centralizar la configuración de URL, documentar el nuevo despliegue self-hosted y mantener la atribución de Open-Meteo. Con esto, tu app seguirá funcionando con datos abiertos y sin depender del servicio gratuito no comercial de Open-Meteo.
