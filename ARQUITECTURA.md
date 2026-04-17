# 🏗️ ARQUITECTURA DEL PROYECTO - Weather App

## Estructura General

```
weather-app/
│
├── 📄 Archivos principales
│   ├── index.html              # Página principal (interfaz)
│   ├── README.md               # Documentación general
│   ├── DOCUMENTACION.md        # Docs de getWeatherByCityName()
│   ├── GUIA_RAPIDA.md         # Guía rápida para principiantes
│   └── ARQUITECTURA.md         # Este archivo
│
├── 📁 css/
│   └── styles.css             # Estilos de la aplicación
│
├── 📁 js/                      # LÓGICA PRINCIPAL
│   ├── api.js                 # ⭐ FUNCIONES DE API
│   ├── dom.js                 # Manipulación del DOM
│   ├── utils.js               # Funciones auxiliares
│   ├── main.js                # Eventos principales
│   ├── ejemplos.js            # 10 ejemplos prácticos
│   └── pruebas.js             # Suite de pruebas
│
├── 📁 assets/
│   └── icons/                 # Iconos (if any)
│
└── 🎨 Otros
    └── Estilos, imágenes, etc.
```

---

## 📊 FLUJO DE DATOS

```
┌─────────────────────────────────────────────────────────────────┐
│                    USUARIO EN NAVEGADOR                         │
├─────────────────────────────────────────────────────────────────┤
│                     index.html (interfaz)                       │
│         [Input: Ingresa ciudad] [Botón: Buscar]               │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ├─ Click / Enter
                     │
      ┌──────────────▼───────────────┐
      │  main.js                    │
      │  searchWeather()            │
      │  ├─ Lee input               │
      │  ├─ Valida                  │
      │  └─ Llama a fetchWeatherByCity()
      └──────────────┬───────────────┘
                     │
      ┌──────────────▼───────────────┐
      │  api.js                     │
      │  fetchWeatherByCity()       │
      │  ├─ Llama geocodeCity()     │
      │  │  └─ Fetch Geocoding API  │────► 🌐 OpenMeteo Geocoding
      │  ├─ Llama getWeatherData()  │
      │  │  └─ Fetch Weather API    │────► 🌐 OpenMeteo Weather
      │  └─ Retorna {location, weather}
      └──────────────┬───────────────┘
                     │
      ┌──────────────▼───────────────┐
      │  dom.js                     │
      │  displayWeather()           │
      │  ├─ Extrae datos            │
      │  ├─ Formatea                │
      │  └─ Actualiza DOM
      └──────────────┬───────────────┘
                     │
      ┌──────────────▼───────────────┐
      │  index.html (actualizado)   │
      │  Muestra:                   │
      │  - Temperatura              │
      │  - Descripción              │
      │  - Humedad, Viento, etc.   │
      └─────────────────────────────┘
```

---

## 🔧 MÓDULOS Y FUNCIONES

### 1. api.js (CORE)

**Función Principal para Principiantes:**

```javascript
getWeatherByCityName(cityName)
├─ Entrada: "Madrid"
├─ Validar entrada
├─ geocodeCity()          // Obtiene lat/long
├─ getWeatherData()       // Obtiene clima
└─ Retorno: { city, temperature, description }
```

**Funciones Auxiliares:**

```javascript
geocodeCity(cityName)
├─ Fetch a Geocoding API
└─ Retorno: { latitude, longitude, name, country, admin1 }

getWeatherData(latitude, longitude)
├─ Fetch a Weather API
└─ Retorno: { temperature_2m, weather_code, is_day, ... }

fetchWeatherByCity(cityName)
├─ Usa geocodeCity + getWeatherData
└─ Retorno: { location, weather }
```

### 2. dom.js (INTERFACE)

```javascript
// Mostrar/Ocultar elementos
showLoading(); // Muestra mensaje de carga
hideLoading(); // Oculta carga
showError(message); // Muestra error
displayWeather(data); // Muestra dados del clima

// Componentes
elements = {
  cityInput, // Input de búsqueda
  searchBtn, // Botón buscar
  loading, // Div de carga
  error, // Div de error
  weatherContainer, // Contenedor clima
  cityName, // Nombre ciudad
  temp, // Temperatura
  description, // Descripción
  humidity,
  windSpeed, // Otros datos
  pressure,
  uvIndex,
};
```

### 3. utils.js (HELPERS)

```javascript
getWeatherDescription(code, isDay)
├─ Código WMO → Descripción en español
└─ Retorno: "Cielo despejado", "Lluvia", etc.

getWeatherEmoji(code, isDay)
├─ Código WMO → Emoji
└─ Retorno: "☀️", "🌧️", etc.

isValidCityName(name)
├─ Valida nombre de ciudad
└─ Retorno: boolean

getInputValue()
├─ Lee valor del input
└─ Retorno: string

clearInput()
├─ Limpia el input
```

### 4. main.js (ORCHESTRATOR)

```javascript
searchWeather()
├─ Obtiene input del usuario
├─ Valida
├─ Llama a fetchWeatherByCity()
└─ Muestra resultado

initEventListeners()
├─ Botón click
├─ Enter en input
└─ Otros eventos

init()
├─ Inicializa listeners
└─ Ejecuta al cargar
```

### 5. ejemplos.js (LEARNING)

```javascript
ejemplo1_simple(); // Uso básico
ejemplo2_conErrores(); // Try-catch
ejemplo3_multipleCiudades(); // Loop
ejemplo4_inputUsuario(); // Prompt
ejemplo5_formatearResultados(); // HTML
ejemplo6_pruebasErrores(); // Error tests
ejemplo7_variableGlobal(); // window var
ejemplo8_compararCiudades(); // Comparación
ejemplo9_tablaResultados(); // Console.table
ejemplo10_app(); // App completa
```

### 6. pruebas.js (TESTING)

```javascript
TestRunner
├─ addTest(name, fn)
├─ run()
└─ printSummary()

Funciones de validación:
├─ assert()
├─ assertEqual()
├─ assertExists()
├─ assertIsNumber()
└─ assertIsString()

runAllTests() // Ejecuta 12 pruebas
```

---

## 🌐 APIS EXTERNAS

### Open-Meteo Geocoding API

**URL:** `https://geocoding-api.open-meteo.com/v1/search`

**Parámetros:**

- `name`: Nombre de la ciudad
- `count`: Número de resultados (1)
- `language`: Idioma ("es")
- `format`: Formato ("json")

**Respuesta:**

```json
{
  "results": [
    {
      "name": "Madrid",
      "latitude": 40.4168,
      "longitude": -3.7038,
      "country": "España",
      "admin1": "Comunidad de Madrid"
    }
  ]
}
```

### Open-Meteo Weather API

**URL:** `https://api.open-meteo.com/v1/forecast`

**Parámetros:**

- `latitude`: Lat
- `longitude`: Long
- `current`: Datos a incluir
- `timezone`: auto (automático)

**Respuesta:**

```json
{
  "current": {
    "temperature_2m": 22.5,
    "relative_humidity_2m": 65,
    "weather_code": 2,
    "is_day": 1,
    "wind_speed_10m": 12,
    "pressure_msl": 1013
  }
}
```

---

## 📈 FLUJO ASINCRÓNICO

```
┌─────────────────────────────────────┐
│ getWeatherByCityName("Madrid")      │
│ (Función asincrónica)              │
└──────────────┬──────────────────────┘
               │
               │ await
               │
    ┌──────────▼──────────┐
    │ Validar entrada     │
    │ (rápido)            │
    └──────────┬──────────┘
               │
               │ await
               │
    ┌──────────▼──────────┐
    │ geocodeCity()       │ ◄─── Primera solicitud a Internet
    │ (network call)      │ ⏳ ~500ms
    └──────────┬──────────┘
               │
               │ await
               │
    ┌──────────▼──────────┐
    │ getWeatherData()    │ ◄─── Segunda solicitud a Internet
    │ (network call)      │ ⏳ ~500ms
    └──────────┬──────────┘
               │
               │ await
               │
    ┌──────────▼──────────┐
    │ Procesar datos      │
    │ (local, rápido)     │
    └──────────┬──────────┘
               │
               │ return
               │
    ┌──────────▼──────────┐
    │ Objeto JSON         │
    │ { city, temp,... }  │
    └─────────────────────┘

⏱️ TIEMPO TOTAL: ~1-2 segundos (depende de conexión)
```

---

## 🔄 CICLO DE VIDA

```
1. INICIO
   └─ index.html carga
      └─ Scripts se cargan en orden:
         1. utils.js
         2. api.js
         3. dom.js
         4. main.js
         5. ejemplos.js
         6. pruebas.js

2. INICIALIZACIÓN
   └─ main.js ejecuta init()
      └─ initEventListeners()
         └─ Escucha clics y Enter

3. USER INTERACTION
   └─ Usuario escribe ciudad y presiona Enter
      └─ searchWeather() se ejecuta
         └─ Llama a fetchWeatherByCity()
            └─ APIs respond
               └─ DOM se actualiza

4. LIMPIAR
   └─ Input se limpia
   └─ Mensaje de carga desaparece
   └─ Resultados se muestran
```

---

## 💾 DATOS GUARDADOS

### En memoria (runtime)

```javascript
// Global variables
elements; // Referencias al DOM
ultimoClima; // Último resultado (si se guarda)
```

### En API (temporal)

- Geocoding API cache: 30 días (según OpenMeteo)
- Weather API cache: Real-time (sin cache)

### En usuario (opcional)

```javascript
// Usando localStorage (no implementado aún)
localStorage.setItem("ultimaBusqueda", "Madrid");
```

---

## 🎯 PUNTOS DE EXTENSIÓN

### Fácil agregar:

1. **Pronóstico de 5 días (implementado)**
   - Usa `daily` en Weather API para obtener el pronóstico y mostrarlo en la UI

2. **Historial de búsquedas**
   - Agregar localStorage en main.js

3. **Convertir a Fahrenheit**
   - Función en utils.js: `celsiusToFahrenheit(c)`

4. **Modo oscuro**
   - Toggle en dom.js + CSS

5. **Autocompletar ciudades**
   - Usar Geocoding API en tiempo real

---

## 🚀 OPTIMIZACIONES FUTURAS

1. **Caching**
   - Guardar resultados anteriores

2. **Debouncing**
   - Esperar antes de buscar mientras el usuario escribe

3. **Lazy Loading**
   - Cargar ejemplos.js solo si es necesario

4. **Minifización**
   - Comprimir CSS y JS para producción

5. **Service Workers**
   - Funciona offline

---

## 📚 DEPENDENCIES

**Externas:**

- Open-Meteo API (gratis, sin auth)
- Navegador moderno (ES6+)

**Internas:**

- Ninguna (vanilla JavaScript)

---

## 🔒 SEGURIDAD

- ✅ No almacena credenciales
- ✅ No requiere API key
- ✅ HTTPS para requests
- ✅ Valida entrada del usuario
- ✅ Maneja errores correctamente

---

## 📊 RENDIMIENTO

- **Tiempo de carga**: ~2 segundos (internet)
- **Tamaño CSS**: ~5KB
- **Tamaño JS**: ~50KB (con ejemplos y pruebas)
- **Requests**: 2 por búsqueda

---

## ✅ CHECKLIST DE COMPONENTES

- ✅ Interfaz (index.html + styles.css)
- ✅ API calls (api.js)
- ✅ DOM manipulation (dom.js)
- ✅ Utilidades (utils.js)
- ✅ Orquestación (main.js)
- ✅ Ejemplos (ejemplos.js)
- ✅ Pruebas (pruebas.js)
- ✅ Documentación (README.md, DOCUMENTACION.md, GUIA_RAPIDA.md)
- ✅ Manejo de errores
- ✅ Validación de entrada

---

## 🎓 APRENDIZAJES POSIBLES

Estudiando este proyecto aprendes:

1. **Async/Await** - Cómo manejar operaciones asincrónicas
2. **Fetch API** - Hacer requests HTTP desde JavaScript
3. **DOM Manipulation** - Cambiar la página dinámicamente
4. **Error Handling** - Try-catch y validación
5. **JSON** - Trabajar con datos estructurados
6. **APIs REST** - Conectar con servicios externos
7. **Testing** - Escribir y ejecutar pruebas
8. **Documentación** - Código autodocumentado

---

Creado para desarrolladores principiantes que desean aprender JavaScript moderno. 🚀
