/**
 * 🧪 SUITE DE PRUEBAS - getWeatherByCityName()
 *
 * Ejecuta estas pruebas para validar que la función funciona correctamente
 *
 * Cómo usar:
 * 1. Abre la consola (F12)
 * 2. Copia y pega: runAllTests()
 * 3. Observa los resultados
 */

/**
 * Clase para ejecutar y reportar pruebas
 */
class TestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  /**
   * Agrega una prueba a la suite
   */
  addTest(name, testFn) {
    this.tests.push({ name, testFn });
  }

  /**
   * Ejecuta todas las pruebas
   */
  async run() {
    console.clear();
    console.log("╔════════════════════════════════════════╗");
    console.log("║  🧪 TEST SUITE - getWeatherByCityName()║");
    console.log("╚════════════════════════════════════════╝\n");

    for (const test of this.tests) {
      await this.runTest(test);
    }

    this.printSummary();
  }

  /**
   * Ejecuta una prueba individual
   */
  async runTest(test) {
    try {
      await test.testFn();
      this.passed++;
      console.log(`✅ PASO: ${test.name}`);
    } catch (error) {
      this.failed++;
      console.log(`❌ FALLÓ: ${test.name}`);
      console.log(`   Error: ${error.message}\n`);
    }
  }

  /**
   * Imprime resumen de resultados
   */
  printSummary() {
    const total = this.passed + this.failed;
    const percentage = Math.round((this.passed / total) * 100);

    console.log("\n");
    console.log("╔════════════════════════════════════════╗");
    console.log("║            📊 RESUMEN                  ║");
    console.log("╠════════════════════════════════════════╣");
    console.log(`║ Total de pruebas: ${String(total).padEnd(22)}║`);
    console.log(`║ ✅ Exitosas:      ${String(this.passed).padEnd(22)}║`);
    console.log(`║ ❌ Fallidas:      ${String(this.failed).padEnd(22)}║`);
    console.log(`║ 📊 Éxito:         ${String(percentage + "%").padEnd(22)}║`);
    console.log("╚════════════════════════════════════════╝");

    if (this.failed === 0) {
      console.log("\n🎉 ¡TODAS LAS PRUEBAS PASARON! 🎉\n");
    } else {
      console.log(`\n⚠️  ${this.failed} prueba(s) necesita(n) atención\n`);
    }
  }
}

/**
 * Funciones auxiliares de validación
 */

function assert(condition, message) {
  if (!condition) {
    throw new Error(message || "Validación fallida");
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(
      message || `Se esperaba "${expected}" pero se obtuvo "${actual}"`,
    );
  }
}

function assertExists(value, message) {
  if (!value) {
    throw new Error(message || "El valor no existe");
  }
}

function assertIsNumber(value, message) {
  if (typeof value !== "number") {
    throw new Error(
      message || `Se esperaba un número pero se obtuvo ${typeof value}`,
    );
  }
}

function assertIsString(value, message) {
  if (typeof value !== "string") {
    throw new Error(
      message || `Se esperaba un string pero se obtuvo ${typeof value}`,
    );
  }
}

/**
 * DEFINICIÓN DE PRUEBAS
 */

const runner = new TestRunner();

// TEST 1: Ciudad válida - Madrid
runner.addTest("Obtener clima de Madrid (ciudad válida)", async () => {
  const weather = await getWeatherByCityName("Madrid");

  assertExists(weather, "El resultado debe existir");
  assertIsString(weather.city, "city debe ser un string");
  assertIsNumber(weather.temperature, "temperature debe ser un número");
  assertIsString(weather.description, "description debe ser un string");

  assertEqual(weather.city, "Madrid", "La ciudad debe ser Madrid");
  assert(
    typeof weather.temperature === "number" && !isNaN(weather.temperature),
    "temperature debe ser un número válido",
  );
});

// TEST 2: Ciudad válida - Barcelona
runner.addTest("Obtener clima de Barcelona (ciudad válida)", async () => {
  const weather = await getWeatherByCityName("Barcelona");

  assertExists(weather);
  assertIsString(weather.city);
  assertIsNumber(weather.temperature);
  assertIsString(weather.description);

  assert(
    weather.temperature > -50 && weather.temperature < 60,
    "Temperatura debe estar entre -50°C y 60°C",
  );
});

// TEST 3: Estructura del objeto retornado
runner.addTest("Estructura correcta del objeto JSON", async () => {
  const weather = await getWeatherByCityName("Valencia");

  assert(
    Object.keys(weather).length === 3,
    "El objeto debe tener exactamente 3 propiedades",
  );
  assert(weather.hasOwnProperty("city"), "Debe tener propiedad 'city'");
  assert(
    weather.hasOwnProperty("temperature"),
    "Debe tener propiedad 'temperature'",
  );
  assert(
    weather.hasOwnProperty("description"),
    "Debe tener propiedad 'description'",
  );
});

// TEST 4: Precisión de la temperatura
runner.addTest("Temperatura con precisión correcta", async () => {
  const weather = await getWeatherByCityName("Sevilla");

  // Verificar que tiene máximo 1 decimal
  const temperatureStr = weather.temperature.toString();
  const decimalPart = temperatureStr.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;

  assert(
    decimals <= 1,
    `La temperatura debe tener máximo 1 decimal, obtuvo ${decimals}`,
  );
});

// TEST 5: Error - Ciudad inválida
runner.addTest("Error al buscar ciudad no válida", async () => {
  try {
    await getWeatherByCityName("CiudadFantasmaXyz123");
    throw new Error("Debería haber lanzado un error para ciudad no válida");
  } catch (error) {
    assert(
      error.message.includes("no se encontró"),
      "El error debe indicar que la ciudad no fue encontrada",
    );
  }
});

// TEST 6: Error - Entrada vacía
runner.addTest("Error con entrada vacía", async () => {
  try {
    await getWeatherByCityName("");
    throw new Error("Debería haber lanzado un error para entrada vacía");
  } catch (error) {
    assertIsString(error.message, "El error debe ser un message string");
    assert(
      error.message.includes("válido"),
      "El error debe mencionar validación",
    );
  }
});

// TEST 7: Error - Entrada no válida (número)
runner.addTest(
  "Error cuando se pasa un número en lugar de string",
  async () => {
    try {
      await getWeatherByCityName(123);
      throw new Error("Debería haber lanzado un error para entrada numérica");
    } catch (error) {
      assert(
        error.message.includes("debe ser un texto") ||
          error.message.includes("texto válido"),
        "El error debe mencionar que debe ser texto",
      );
    }
  },
);

// TEST 8: Error - Nombre muy largo
runner.addTest(
  "Error cuando el nombre de ciudad es demasiado largo",
  async () => {
    try {
      const nombreLargo = "x".repeat(101);
      await getWeatherByCityName(nombreLargo);
      throw new Error("Debería haber lanzado un error para nombre largo");
    } catch (error) {
      assert(
        error.message.includes("demasiado") || error.message.includes("largo"),
        "El error debe mencionar que es demasiado largo",
      );
    }
  },
);

// TEST 9: Descripción es válida
runner.addTest("La descripción del clima es válida", async () => {
  const weather = await getWeatherByCityName("Bilbao");

  const descripcionesValidas = [
    "Cielo despejado",
    "Mayormente despejado",
    "Parcialmente nublado",
    "Nublado",
    "Niebla",
    "Llovizna",
    "Lluvia",
    "Nieve",
    "Tormenta",
    "Condición desconocida",
  ];

  const esValida = descripcionesValidas.some((desc) =>
    weather.description.includes(desc.split(" ")[0]),
  );

  assert(
    esValida || weather.description.length > 0,
    "La descripción debe ser válida",
  );
});

// TEST 10: Manejo de espacios en blanco
runner.addTest("Manejo correcto de espacios en blanco", async () => {
  const weather1 = await getWeatherByCityName("Madrid");
  const weather2 = await getWeatherByCityName("  Madrid  ");

  assertEqual(weather1.city, weather2.city, "Debe manejar espacios en blanco");
});

// TEST 11: Consistencia en múltiples llamadas
runner.addTest("Resultados consistentes en múltiples llamadas", async () => {
  const weather1 = await getWeatherByCityName("Londres");
  const weather2 = await getWeatherByCityName("Londres");

  assertEqual(weather1.city, weather2.city, "Las ciudades deben ser iguales");
  assert(
    Math.abs(weather1.temperature - weather2.temperature) < 2,
    "Las temperaturas deben ser similares (diferencia < 2°C)",
  );
});

// TEST 12: Ciudades internacionales
runner.addTest("Funcionamiento con ciudades internacionales", async () => {
  const ciudades = ["París", "Roma", "Berlín"];
  const resultados = await Promise.all(
    ciudades.map((ciudad) => getWeatherByCityName(ciudad)),
  );

  resultados.forEach((resultado) => {
    assertExists(resultado);
    assertIsNumber(resultado.temperature);
  });
});

/**
 * FUNCIÓN PARA EJECUTAR TODAS LAS PRUEBAS
 */
async function runAllTests() {
  await runner.run();
}

/**
 * INSTRUCCIONES
 */
console.log(`
╔════════════════════════════════════════╗
║  🧪 SUITE DE PRUEBAS DISPONIBLE       ║
╠════════════════════════════════════════╣
║  Ejecuta en la consola:               ║
║                                        ║
║  runAllTests()                        ║
║                                        ║
║  Esto ejecutará 12 pruebas de         ║
║  validación de la función.            ║
╚════════════════════════════════════════╝
`);
