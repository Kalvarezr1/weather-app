# Documentación - Función getWeatherByCityName()

## 📋 Descripción

Función simplificada para obtener datos meteorológicos de una ciudad usando **JavaScript** y **Fetch API**. Esta función está diseñada para **desarrolladores principiantes**.

---

## 🎯 ¿Qué hace?

1. **Recibe** el nombre de una ciudad como texto
2. **Obtiene** la latitud y longitud usando la **Geocoding API de Open-Meteo**
3. **Obtiene** los datos meteorológicos actuales
4. **Retorna** un objeto JSON simplificado con la información principal

---

## 📦 Parámetros

| Parámetro  | Tipo     | Descripción                                                 |
| ---------- | -------- | ----------------------------------------------------------- |
| `cityName` | `string` | Nombre de la ciudad a buscar (ej: "Madrid", "Buenos Aires") |

---

## 📤 Retorno

Un objeto JSON con la siguiente estructura:

```javascript
{
  city: string,          // Nombre de la ciudad
  temperature: number,   // Temperatura en grados Celsius
  description: string    // Descripción del clima (ej: "Parcialmente nublado")
}
```

### Ejemplo de respuesta:

```javascript
{
  city: "Madrid",
  temperature: 22.5,
  description: "Parcialmente nublado"
}
```

---

## ⚠️ Manejo de Errores

La función lanza excepciones (errores) en los siguientes casos:

### 1. **Nombre de ciudad inválido**

```javascript
// ❌ Error: El nombre no es texto
await getWeatherByCityName(123);
// Error: "El nombre de la ciudad debe ser un texto válido."

// ❌ Error: Nombre vacío
await getWeatherByCityName("");
// Error: "Por favor, proporciona un nombre de ciudad válido."

// ❌ Error: Nombre muy largo
await getWeatherByCityName("x".repeat(101));
// Error: "El nombre de la ciudad es demasiado largo."
```

### 2. **Ciudad no encontrada**

```javascript
await getWeatherByCityName("CiudadQueNoExiste");
// Error: "La ciudad "CiudadQueNoExiste" no se encontró. Por favor, verifica el nombre."
```

### 3. **Problemas de red**

```javascript
// Si no hay conexión a Internet
await getWeatherByCityName("Madrid");
// Error: "Error de conexión de red. Por favor, verifica tu conexión a Internet."
```

### 4. **Fallo en la API**

```javascript
// Si los servidores de Open-Meteo están caídos
await getWeatherByCityName("Madrid");
// Error: "Error al obtener los datos del clima: ..."
```

---

## 🌦️ Pronóstico de 5 días

La aplicación ahora incluye un pronóstico visual de 5 días en la interfaz. Cada tarjeta muestra:

- día de la semana
- descripción breve
- temperatura máxima y mínima
- emoji representativo del clima

Esta información se obtiene de la API diaria de Open-Meteo y se muestra junto con el clima actual.

---

## 💻 Ejemplos de Uso

### Ejemplo 1: Uso Básico

```javascript
// Obtener el clima de Madrid
const weather = await getWeatherByCityName("Madrid");
console.log(weather);
// Resultado: { city: "Madrid", temperature: 22.5, description: "Parcialmente nublado" }
```

### Ejemplo 2: Con Manejo de Errores (try-catch)

```javascript
try {
  const weather = await getWeatherByCityName("París");
  console.log(`Clima en ${weather.city}:`);
  console.log(`Temperatura: ${weather.temperature}°C`);
  console.log(`Descripción: ${weather.description}`);
} catch (error) {
  console.error("Algo salió mal:", error.message);
}
```

### Ejemplo 3: Búsqueda Múltiple

```javascript
const ciudades = ["Madrid", "Barcelona", "Valencia"];

for (const ciudad of ciudades) {
  try {
    const weather = await getWeatherByCityName(ciudad);
    console.log(
      `${weather.city}: ${weather.temperature}°C - ${weather.description}`,
    );
  } catch (error) {
    console.error(`No se pudo obtener el clima de ${ciudad}: ${error.message}`);
  }
}
```

### Ejemplo 4: Con Interfaz de Usuario

```javascript
async function buscarClima() {
  const nombreCiudad = document.getElementById("cityInput").value;

  try {
    const weather = await getWeatherByCityName(nombreCiudad);

    // Mostrar resultados
    document.getElementById("resultado").innerHTML = `
            <h2>${weather.city}</h2>
            <p>Temperatura: ${weather.temperature}°C</p>
            <p>Clima: ${weather.description}</p>
        `;

    // Limpiar errores previos
    document.getElementById("error").innerHTML = "";
  } catch (error) {
    // Mostrar error
    document.getElementById("error").innerHTML =
      `<p style="color: red;">${error.message}</p>`;
  }
}
```

---

## 🔧 Requisitos

- **JavaScript moderno** (ES6+) con soporte para `async/await`
- **Conexión a Internet** (para acceder a las APIs)
- **Navegador moderno** o Node.js 14+

---

## 🌐 APIs Utilizadas

1. **Geocoding API de Open-Meteo**
   - URL: `https://geocoding-api.open-meteo.com/v1/search`
   - Propósito: Obtener coordenadas (latitud/longitud) a partir del nombre de la ciudad
   - Gratis y sin autenticación requerida

2. **Weather API de Open-Meteo**
   - URL: `https://api.open-meteo.com/v1/forecast`
   - Propósito: Obtener datos meteorológicos actuales
   - Gratis y sin autenticación requerida

---

## 📚 Conceptos Relacionados

- **Fetch API**: Método para hacer solicitudes HTTP desde JavaScript
- **Async/Await**: Sintaxis para trabajar con operaciones asincrónicas
- **JSON**: Formato de intercambio de datos estructurado
- **Manejo de Errores**: Try-catch para capturar y gestionar excepciones
- **Validación de Entrada**: Verificar que los parámetros sean válidos

---

## 🎓 Notas para Principiantes

1. **¿Qué es una Función Asincrónica?**
   - Una función que toma tiempo en completarse
   - Se declara con `async` y se ejecuta con `await`
   - Permite que otros códigos sigan ejecutándose mientras espera

2. **¿Por qué necesitamos validar la entrada?**
   - Evita errores inesperados
   - Mejora la experiencia del usuario
   - Proporciona mensajes claros y útiles

3. **¿Cómo funciona el manejo de errores?**
   - `try`: Intenta ejecutar el código
   - `catch`: Si algo falla, captura el error
   - `throw`: Lanza un error personalizado

---

## ✅ Checklist de Validación

- ✓ Valida el nombre de la ciudad
- ✓ Maneja ciudades no encontradas
- ✓ Captura errores de conexión
- ✓ Captura errores de API
- ✓ Retorna datos simplificados y claros
- ✓ Incluye documentación completa
- ✓ Ejemplos de uso para principiantes

---

## 📞 Soporte

Para más información sobre las APIs de Open-Meteo, visita:

- 📖 https://open-meteo.com/en/docs
- 🌍 https://open-meteo.com/en/docs/geocoding-api
