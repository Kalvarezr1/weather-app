# 🚀 Guía Rápida - Función getWeatherByCityName()

## En 5 Minutos

Esta guía te muestra cómo usar la función `getWeatherByCityName()` sin complicaciones.

> La aplicación ahora muestra también un pronóstico visual de 5 días junto al clima actual.

---

## 1️⃣ FORMA MÁS SIMPLE

```javascript
const weather = await getWeatherByCityName("Madrid");
console.log(weather);
```

**¿Qué retorna?**

```javascript
{
  city: "Madrid",
  temperature: 22.5,
  description: "Parcialmente nublado"
}
```

---

## 2️⃣ CON MANEJO DE ERRORES (RECOMENDADO)

```javascript
try {
  const weather = await getWeatherByCityName("París");
  console.log(`${weather.city}: ${weather.temperature}°C`);
} catch (error) {
  console.error("Error:", error.message);
}
```

---

## 3️⃣ BUSCAR VARIAS CIUDADES

```javascript
const ciudades = ["Madrid", "Barcelona", "Valencia"];

for (const ciudad of ciudades) {
  try {
    const weather = await getWeatherByCityName(ciudad);
    console.log(`${weather.city}: ${weather.temperature}°C`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
}
```

---

## 4️⃣ MOSTRAR EN LA PÁGINA

```javascript
async function mostrarClima() {
  try {
    const weather = await getWeatherByCityName("Madrid");

    document.getElementById("resultado").innerHTML = `
            <h2>${weather.city}</h2>
            <p>🌡️ ${weather.temperature}°C</p>
            <p>☁️ ${weather.description}</p>
        `;
  } catch (error) {
    document.getElementById("resultado").innerHTML =
      `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

// Ejecutar
mostrarClima();
```

---

## 5️⃣ DÓNDE EJECUTAR EL CÓDIGO

### Opción A: En la Consola del Navegador ✅ FÁCIL

1. Abre la página en el navegador
2. Presiona **F12** para abrir Developer Tools
3. Ve a la pestaña **"Console"**
4. Copia y pega tu código
5. Presiona **Enter**

### Opción B: En tu Archivo JavaScript

Agrega el código en cualquier archivo `.js` que se cargue después de `api.js`.

```html
<script src="js/api.js"></script>
<script>
  // Tu código aquí
  const weather = await getWeatherByCityName("Madrid");
  console.log(weather);
</script>
```

### Opción C: Usa los Ejemplos Incluidos

En la consola del navegador:

```javascript
ejemplo1_simple(); // Ejemplo más simple
ejemplo2_conErrores(); // Con manejo de errores
ejemplo3_multipleCiudades(); // Varias ciudades
// ... y 7 ejemplos más
```

---

## ⚠️ ERRORES COMUNES

### Error 1: "getWeatherByCityName is not defined"

**Causa**: La función aún no se ha cargado
**Solución**: Espera a que la página cargue completamente

### Error 2: Nombre de ciudad vacío

```javascript
// ❌ MAL
const weather = await getWeatherByCityName("");

// ✅ BIEN
const weather = await getWeatherByCityName("Madrid");
```

### Error 3: No esperar con `await`

```javascript
// ❌ MAL (no espera la respuesta)
const weather = getWeatherByCityName("Madrid");
console.log(weather); // undefined

// ✅ BIEN (espera la respuesta)
const weather = await getWeatherByCityName("Madrid");
console.log(weather); // { city, temperature, description }
```

### Error 4: Olvidar `try-catch`

```javascript
// ❌ Puede causar error no manejado
const weather = await getWeatherByCityName("CiudadInvalida");

// ✅ BIEN - Maneja errores
try {
  const weather = await getWeatherByCityName("CiudadInvalida");
} catch (error) {
  console.error(error.message);
}
```

---

## 🎯 ESTRUCTURA DE LA FUNCIÓN

```
┌─────────────────────────────────────┐
│ getWeatherByCityName("Madrid")      │
└────────┬────────────────────────────┘
         │
         ├─ Validar entrada
         │  ├─ ¿Es texto? ✓
         │  ├─ ¿No está vacío? ✓
         │  └─ ¿No es muy largo? ✓
         │
         ├─ Buscar ciudad (Geocoding API)
         │  └─ Obtener latitud y longitud
         │
         ├─ Obtener clima (Weather API)
         │  └─ Usar coordenadas
         │
         └─ Retornar objeto
            { city, temperature, description }
```

---

## 📊 TIPOS DE DATOS

### Entrada (Input)

```javascript
string; // "Madrid", "Barcelona", "París", etc.
```

### Salida (Output)

```javascript
{
  city: string,          // "Madrid"
  temperature: number,   // 22.5
  description: string    // "Parcialmente nublado"
}
```

### Errores (Exceptions)

```
Error: "El nombre de la ciudad debe ser un texto válido."
Error: "Por favor, proporciona un nombre de ciudad válido."
Error: "El nombre de la ciudad es demasiado largo."
Error: "La ciudad "xxx" no se encontró..."
Error: "Error de conexión de red..."
Error: "Error al obtener los datos del clima..."
```

---

## 🔗 CONCEPTOS A APRENDER

Si no entiendes algo, estos son los conceptos clave:

1. **async/await**: Código que toma tiempo en ejecutarse
   - `async`: declara función asincrónica
   - `await`: espera a que se complete

2. **try/catch**: Captura errores
   - `try`: intenta ejecutar el código
   - `catch`: si hay error, lo maneja

3. **Promesas**: Promesa de un resultado futuro
   - Se resuelven con `await`

4. **fetch()**: Obtener datos de internet
   - Usado internamente por `getWeatherByCityName()`

---

## ✅ CHECKLIST - ¿ESTOY LISTO?

- [ ] Entiendo qué es `async/await`
- [ ] Sé cómo abrir la consola (F12)
- [ ] Puedo copiar y pegar código
- [ ] Sé qué es un objeto `{}`
- [ ] Entiendo qué es un `string` de texto
- [ ] Sé qué es `try/catch`

Si respondiste **SÍ** a todo, ¡estás listo para usar la función! 🎉

---

## 📚 SIGUIENTES PASOS

1. **Prueba los ejemplos**: Abre `js/ejemplos.js`
2. **Lee la documentación**: Abre `DOCUMENTACION.md`
3. **Explora el código**: Lee los comentarios en `api.js`
4. **Crea tu propia app**: ¡Usa la función en tu proyecto!

---

## 🆘 AYUDA

### ¿No entiendes algo?

1. **Busca en Google**: "JavaScript async await explicado"
2. **Lee comentarios en el código**: Están en `api.js`
3. **Prueba los 10 ejemplos**: En `js/ejemplos.js`
4. **Estudia MDN**: https://developer.mozilla.org/es/docs/

### ¿Encontraste un bug?

1. Verifica tu conexión a internet
2. Abre la consola (F12) y lee el error
3. Revisa que el nombre de la ciudad sea correcto
4. Prueba con otra ciudad conocida

---

## 💡 CONSEJO FINAL

La mejor forma de aprender es **jugando**. Abre la consola y prueba:

```javascript
// Prueba 1
const madrid = await getWeatherByCityName("Madrid");
console.log(madrid.temperature);

// Prueba 2
const london = await getWeatherByCityName("Londres");
console.log(london.description);

// Prueba 3 - Error a propósito
await getWeatherByCityName("");
```

¡Diviértete aprendiendo! 🚀
