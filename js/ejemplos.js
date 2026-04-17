/**
 * 🧪 EJEMPLOS Y PRUEBAS PRÁCTICAS
 * Archivo para que desarrolladores principiantes prueben la función getWeatherByCityName()
 *
 * Instrucciones:
 * 1. Copia cualquiera de estos ejemplos en la consola del navegador (F12)
 * 2. O agrega el código a tu archivo JavaScript
 * 3. Ejecuta y observa los resultados
 */

// ========================================
// EJEMPLO 1: USO BÁSICO Y SIMPLE
// ========================================

/**
 * El ejemplo más simple: solo obtener el clima
 */
async function ejemplo1_simple() {
  console.log("📍 Ejemplo 1: Uso Simple\n");

  const weather = await getWeatherByCityName("Madrid");
  console.log(weather);

  // Resultado esperado:
  // { city: "Madrid", temperature: 22.5, description: "Parcialmente nublado" }
}

// Para ejecutar en consola: ejemplo1_simple()

// ========================================
// EJEMPLO 2: CON MANEJO DE ERRORES
// ========================================

/**
 * Ejemplo con try-catch para manejar errores
 */
async function ejemplo2_conErrores() {
  console.log("🛡️ Ejemplo 2: Con Manejo de Errores\n");

  try {
    const weather = await getWeatherByCityName("París");

    console.log(`✅ Éxito!`);
    console.log(`Ciudad: ${weather.city}`);
    console.log(`Temperatura: ${weather.temperature}°C`);
    console.log(`Clima: ${weather.description}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
  }
}

// Para ejecutar en consola: ejemplo2_conErrores()

// ========================================
// EJEMPLO 3: BÚSQUEDA MÚLTIPLE
// ========================================

/**
 * Buscar el clima de varias ciudades una por una
 */
async function ejemplo3_multipleCiudades() {
  console.log("🌍 Ejemplo 3: Múltiples Ciudades\n");

  const ciudades = ["Madrid", "Barcelona", "Valencia", "Sevilla"];

  console.log("Obteniendo clima de varias ciudades...\n");

  for (const ciudad of ciudades) {
    try {
      const weather = await getWeatherByCityName(ciudad);
      console.log(
        `${weather.city}: ${weather.temperature}°C - ${weather.description}`,
      );
    } catch (error) {
      console.error(`${ciudad}: ❌ ${error.message}`);
    }
  }
}

// Para ejecutar en consola: ejemplo3_multipleCiudades()

// ========================================
// EJEMPLO 4: BÚSQUEDA CON ENTRADA DEL USUARIO
// ========================================

/**
 * Obtener ciudad desde un input y buscar su clima
 */
async function ejemplo4_inputUsuario() {
  console.log("📝 Ejemplo 4: Input del Usuario\n");

  // Simular obtener un valor de un input
  const ciudad = prompt("¿Qué ciudad deseas buscar?");

  if (!ciudad) {
    console.log("Búsqueda cancelada");
    return;
  }

  try {
    console.log(`Buscando clima de ${ciudad}...`);
    const weather = await getWeatherByCityName(ciudad);

    console.log(`\n✅ Resultados:`);
    console.log(`  Ciudad: ${weather.city}`);
    console.log(`  Temperatura: ${weather.temperature}°C`);
    console.log(`  Descripción: ${weather.description}`);
  } catch (error) {
    console.error(`\n❌ ${error.message}`);
  }
}

// Para ejecutar en consola: ejemplo4_inputUsuario()

// ========================================
// EJEMPLO 5: FORMATEAR RESULTADOS
// ========================================

/**
 * Obtener el clima y formatearlo para mostrar en la interfaz
 */
async function ejemplo5_formatearResultados() {
  console.log("🎨 Ejemplo 5: Formatear Resultados\n");

  try {
    const weather = await getWeatherByCityName("Londres");

    // Formatear como texto legible
    const mensaje = `
En ${weather.city}:
- Temperatura: ${weather.temperature}°C
- Clima: ${weather.description}
        `;

    console.log(mensaje);

    // También puedes crear un objeto HTML
    const html = `
            <div class="weather-card">
                <h2>${weather.city}</h2>
                <p class="temp">${weather.temperature}°C</p>
                <p class="desc">${weather.description}</p>
            </div>
        `;

    console.log("HTML generado:", html);
  } catch (error) {
    console.error(error.message);
  }
}

// Para ejecutar en consola: ejemplo5_formatearResultados()

// ========================================
// EJEMPLO 6: PRUEBAS DE ERRORES
// ========================================

/**
 * Ejemplos de cómo la función maneja diferentes tipos de errores
 */
async function ejemplo6_pruebasErrores() {
  console.log("⚠️ Ejemplo 6: Pruebas de Errores\n");

  const casosError = [
    { input: "", descripcion: "Nombre vacío" },
    { input: null, descripcion: "Null como entrada" },
    { input: 123, descripcion: "Número en lugar de texto" },
    { input: "CiudadFantasmaQueNoExiste", descripcion: "Ciudad no válida" },
    { input: "x".repeat(101), descripcion: "Nombre demasiado largo" },
  ];

  for (const caso of casosError) {
    try {
      console.log(`Probando: ${caso.descripcion}`);
      await getWeatherByCityName(caso.input);
      console.log("✅ No debería llegar aquí\n");
    } catch (error) {
      console.log(`❌ Error esperado: ${error.message}\n`);
    }
  }
}

// Para ejecutar en consola: ejemplo6_pruebasErrores()

// ========================================
// EJEMPLO 7: GUARDAR EN VARIABLE GLOBAL
// ========================================

/**
 * Guardar datos del clima para usarlos después
 */
async function ejemplo7_variableGlobal() {
  console.log("💾 Ejemplo 7: Guardar Datos en Variable\n");

  try {
    window.ultimoClima = await getWeatherByCityName("Tokio");

    console.log("Datos guardados en window.ultimoClima");
    console.log(window.ultimoClima);

    // Ahora puedes acceder a estos datos en cualquier parte de tu código
    console.log(
      `\nAcceso posterior: ${window.ultimoClima.city} está a ${window.ultimoClima.temperature}°C`,
    );
  } catch (error) {
    console.error(error.message);
  }
}

// Para ejecutar en consola: ejemplo7_variableGlobal()

// ========================================
// EJEMPLO 8: COMPARAR TEMPERATURAS DE DOS CIUDADES
// ========================================

/**
 * Obtener clima de dos ciudades y comparar temperaturas
 */
async function ejemplo8_compararCiudades() {
  console.log("🌡️ Ejemplo 8: Comparar Temperaturas\n");

  try {
    const ciudad1 = await getWeatherByCityName("Nueva York");
    const ciudad2 = await getWeatherByCityName("Sídney");

    console.log(`${ciudad1.city}: ${ciudad1.temperature}°C`);
    console.log(`${ciudad2.city}: ${ciudad2.temperature}°C`);

    const diferencia = Math.abs(ciudad1.temperature - ciudad2.temperature);
    const masFria =
      ciudad1.temperature < ciudad2.temperature ? ciudad1.city : ciudad2.city;

    console.log(`\nDiferencia: ${diferencia.toFixed(1)}°C`);
    console.log(`La más fría es: ${masFria}`);
  } catch (error) {
    console.error(error.message);
  }
}

// Para ejecutar en consola: ejemplo8_compararCiudades()

// ========================================
// EJEMPLO 9: TABLA DE RESULTADOS
// ========================================

/**
 * Mostrar resultados en una tabla
 */
async function ejemplo9_tablaResultados() {
  console.log("📊 Ejemplo 9: Tabla de Resultados\n");

  const ciudades = ["Madrid", "Barcelona", "Valencia", "Bilbao", "Málaga"];
  const resultados = [];

  for (const ciudad of ciudades) {
    try {
      const weather = await getWeatherByCityName(ciudad);
      resultados.push({
        Ciudad: weather.city,
        "Temperatura (°C)": weather.temperature,
        Clima: weather.description,
      });
    } catch (error) {
      console.log(`No se pudo obtener data de ${ciudad}`);
    }
  }

  // Mostrar como tabla en consola
  console.table(resultados);
}

// Para ejecutar en consola: ejemplo9_tablaResultados()

// ========================================
// EJEMPLO 10: CREAR UNA APLICACIÓN SIMPLE
// ========================================

/**
 * Función que actúa como una pequeña aplicación
 */
async function ejemplo10_app() {
  console.log("🚀 Ejemplo 10: Aplicación Simple\n");

  console.log("Welcome to Weather App!");
  console.log("=======================\n");

  const ciudadUsuario = prompt("Ingresa una ciudad: ") || "Madrid";

  try {
    console.log(`Buscando clima en ${ciudadUsuario}...`);
    const weather = await getWeatherByCityName(ciudadUsuario);

    console.clear();

    console.log(`
╔════════════════════════════════════╗
║      CLIMA ACTUAL                  ║
╠════════════════════════════════════╣
║ 📍 Ciudad: ${weather.city.padEnd(25)}║
║ 🌡️  Temperatura: ${String(weather.temperature).padEnd(19)}°C  ║
║ ☁️  Descripción: ${weather.description.padEnd(21)}║
╚════════════════════════════════════╝
        `);
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}`);
  }
}

// Para ejecutar en consola: ejemplo10_app()

// ========================================
// INSTRUCCIONES PARA USAR ESTOS EJEMPLOS
// ========================================

/**
 * PASOS:
 *
 * 1. Abre la aplicación en tu navegador
 * 2. Abre la consola del desarrollador (presiona F12)
 * 3. Copia y pega cualquiera de estas funciones
 * 4. Escribe el nombre de la función y presiona Enter
 *
 * Ejemplo: En la consola escribe:
 *
 *     ejemplo1_simple()
 *
 * Y presiona Enter para ver el resultado
 *
 * NOTA: Estos ejemplos necesitan que la función getWeatherByCityName()
 * esté disponible en el contexto global (fue definida en api.js)
 */

// ========================================
// RESUMEN DE EJEMPLOS
// ========================================

const ejemplos = {
  1: { nombre: "Uso Simple", funcion: "ejemplo1_simple()" },
  2: { nombre: "Con Manejo de Errores", funcion: "ejemplo2_conErrores()" },
  3: { nombre: "Múltiples Ciudades", funcion: "ejemplo3_multipleCiudades()" },
  4: { nombre: "Input del Usuario", funcion: "ejemplo4_inputUsuario()" },
  5: {
    nombre: "Formatear Resultados",
    funcion: "ejemplo5_formatearResultados()",
  },
  6: { nombre: "Pruebas de Errores", funcion: "ejemplo6_pruebasErrores()" },
  7: { nombre: "Variable Global", funcion: "ejemplo7_variableGlobal()" },
  8: { nombre: "Comparar Ciudades", funcion: "ejemplo8_compararCiudades()" },
  9: { nombre: "Tabla de Resultados", funcion: "ejemplo9_tablaResultados()" },
  10: { nombre: "Aplicación Simple", funcion: "ejemplo10_app()" },
};

console.log("📚 EJEMPLOS DISPONIBLES:");
console.table(ejemplos);
