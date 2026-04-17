/**
 * 🧪 SUITE DE PRUEBAS AVANZADAS - Weather App
 *
 * Pruebas adicionales para casos complejos:
 * - Simulación de fallos en API
 * - Caracteres especiales
 * - Coordenadas fuera de rango
 * - Conexión lenta/inestable
 *
 * Cómo usar:
 * 1. Abre consola (F12)
 * 2. Ejecuta: runAdvancedTests()
 */

/**
 * ============================================
 * UTILIDADES PARA MOCK Y TESTING
 * ============================================
 */

/**
 * Guarda la función fetch original
 */
const originalFetch = window.fetch;

/**
 * Mock de fetch para simular diferentes escenarios
 */
function mockFetch(response, delay = 0) {
  window.fetch = async (url, options) => {
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    return response;
  };
}

/**
 * Restaura el fetch original
 */
function restoreFetch() {
  window.fetch = originalFetch;
}

/**
 * Crea una respuesta mock exitosa
 */
function createSuccessResponse(data) {
  return Promise.resolve({
    ok: true,
    status: 200,
    json: async () => data,
  });
}

/**
 * Crea una respuesta mock fallida
 */
function createErrorResponse(statusCode = 500) {
  return Promise.resolve({
    ok: false,
    status: statusCode,
    statusText: "Server Error",
    json: async () => ({ error: "Server error" }),
  });
}

/**
 * Crea una respuesta que lanza error de red
 */
function createNetworkErrorResponse() {
  return Promise.reject(new TypeError("Failed to fetch"));
}

/**
 * ============================================
 * DEFINICIÓN DE PRUEBAS AVANZADAS
 * ============================================
 */

class AdvancedTestRunner {
  constructor() {
    this.tests = [];
    this.passed = 0;
    this.failed = 0;
  }

  addTest(name, testFn) {
    this.tests.push({ name, testFn });
  }

  async run() {
    console.clear();
    console.log("╔════════════════════════════════════════════╗");
    console.log("║  🧪 PRUEBAS AVANZADAS - Weather App        ║");
    console.log("╚════════════════════════════════════════════╝\n");

    for (const test of this.tests) {
      await this.runTest(test);
    }

    this.printSummary();
    restoreFetch();
  }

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

  printSummary() {
    const total = this.passed + this.failed;
    const percentage = total > 0 ? Math.round((this.passed / total) * 100) : 0;

    console.log("\n");
    console.log("╔════════════════════════════════════════════╗");
    console.log("║         📊 RESUMEN PRUEBAS AVANZADAS       ║");
    console.log("╠════════════════════════════════════════════╣");
    console.log(`║ Total de pruebas: ${String(total).padEnd(24)}║`);
    console.log(`║ ✅ Exitosas:      ${String(this.passed).padEnd(24)}║`);
    console.log(`║ ❌ Fallidas:      ${String(this.failed).padEnd(24)}║`);
    console.log(`║ 📊 Éxito:         ${String(percentage + "%").padEnd(24)}║`);
    console.log("╚════════════════════════════════════════════╝");

    if (this.failed === 0) {
      console.log("\n🎉 ¡TODAS LAS PRUEBAS AVANZADAS PASARON! 🎉\n");
    } else {
      console.log(
        `\n⚠️  ${this.failed} prueba(s) avanzada(s) necesita(n) atención\n`,
      );
    }
  }
}

const advancedRunner = new AdvancedTestRunner();

// ============================================
// PRUEBA 1: Fallo en Geocoding API
// ============================================
advancedRunner.addTest(
  "Manejo de error al fallar Geocoding API (HTTP 500)",
  async () => {
    // Mock: Geocoding API falla, Weather API no se llama
    let fetchCallCount = 0;
    window.fetch = async (url) => {
      fetchCallCount++;
      if (url.includes("geocoding-api")) {
        return createErrorResponse(500);
      }
      return createSuccessResponse({});
    };

    try {
      await getWeatherByCityName("Madrid");
      throw new Error("Debería haber lanzado error");
    } catch (error) {
      if (!error.message.includes("Debería haber")) {
        // Error esperado
        restoreFetch();
        return;
      }
      throw error;
    }
  },
);

// ============================================
// PRUEBA 2: Fallo en Weather API
// ============================================
advancedRunner.addTest(
  "Manejo de error al fallar Weather API (HTTP 503)",
  async () => {
    window.fetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: 40.4168,
              longitude: -3.7038,
              name: "Madrid",
              country: "España",
              admin1: "Comunidad de Madrid",
            },
          ],
        });
      }
      // Weather API falla
      return createErrorResponse(503);
    };

    try {
      await getWeatherByCityName("Madrid");
      throw new Error("Debería haber lanzado error");
    } catch (error) {
      if (!error.message.includes("Debería haber")) {
        restoreFetch();
        return;
      }
      throw error;
    }
  },
);

// ============================================
// PRUEBA 3: Error de red (sin conexión)
// ============================================
advancedRunner.addTest(
  "Manejo de error de red (conexión perdida)",
  async () => {
    window.fetch = () => createNetworkErrorResponse();

    try {
      await getWeatherByCityName("Madrid");
      throw new Error("Debería haber lanzado error de red");
    } catch (error) {
      if (
        error.message.includes("conexión de red") ||
        error.message.includes("Failed to fetch")
      ) {
        restoreFetch();
        return;
      }
      throw error;
    }
  },
);

// ============================================
// PRUEBA 4: Caracteres especiales - Acentos
// ============================================
advancedRunner.addTest("Búsqueda con acentos: São Paulo", async () => {
  window.fetch = async (url) => {
    // Simular response exitosa con acentos
    if (url.includes("geocoding-api")) {
      return createSuccessResponse({
        results: [
          {
            latitude: -23.5505,
            longitude: -46.6333,
            name: "São Paulo",
            country: "Brasil",
            admin1: "São Paulo",
          },
        ],
      });
    }
    return createSuccessResponse({
      current: {
        temperature_2m: 29.5,
        weather_code: 3,
        is_day: 1,
        relative_humidity_2m: 70,
      },
    });
  };

  const weather = await getWeatherByCityName("São Paulo");
  if (weather.city !== "São Paulo") {
    throw new Error("No manejó acentos correctamente");
  }
  restoreFetch();
});

// ============================================
// PRUEBA 5: Caracteres especiales - Apóstrofos
// ============================================
advancedRunner.addTest("Búsqueda con apóstrofos: L'Aquila", async () => {
  window.fetch = async (url) => {
    if (url.includes("geocoding-api")) {
      return createSuccessResponse({
        results: [
          {
            latitude: 42.35,
            longitude: 13.4,
            name: "L'Aquila",
            country: "Italia",
            admin1: "Abruzzo",
          },
        ],
      });
    }
    return createSuccessResponse({
      current: {
        temperature_2m: 18.2,
        weather_code: 2,
        is_day: 1,
        relative_humidity_2m: 65,
      },
    });
  };

  const weather = await getWeatherByCityName("L'Aquila");
  if (weather.city !== "L'Aquila") {
    throw new Error("No manejó apóstrofos correctamente");
  }
  restoreFetch();
});

// ============================================
// PRUEBA 6: Caracteres especiales - Guiones
// ============================================
advancedRunner.addTest("Búsqueda con guiones: San Francisco", async () => {
  window.fetch = async (url) => {
    if (url.includes("geocoding-api")) {
      return createSuccessResponse({
        results: [
          {
            latitude: 37.7749,
            longitude: -122.4194,
            name: "San Francisco",
            country: "Estados Unidos",
            admin1: "California",
          },
        ],
      });
    }
    return createSuccessResponse({
      current: {
        temperature_2m: 15.3,
        weather_code: 2,
        is_day: 1,
        relative_humidity_2m: 72,
      },
    });
  };

  const weather = await getWeatherByCityName("San Francisco");
  if (!weather.city) {
    throw new Error("No manejó guiones/espacios correctamente");
  }
  restoreFetch();
});

// ============================================
// PRUEBA 7: Caracteres especiales - Números
// ============================================
advancedRunner.addTest("Búsqueda con números: Ciudad 2000", async () => {
  window.fetch = async (url) => {
    if (url.includes("geocoding-api")) {
      return createSuccessResponse({
        results: [
          {
            latitude: -25.4995,
            longitude: -55.4788,
            name: "Ciudad del Este",
            country: "Paraguay",
            admin1: "Itapúa",
          },
        ],
      });
    }
    return createSuccessResponse({
      current: {
        temperature_2m: 28.1,
        weather_code: 1,
        is_day: 1,
        relative_humidity_2m: 68,
      },
    });
  };

  const weather = await getWeatherByCityName("Ciudad 2000");
  if (!weather.city) {
    throw new Error("No manejó números en nombre");
  }
  restoreFetch();
});

// ============================================
// PRUEBA 8: Coordenadas extremadamente al norte
// ============================================
advancedRunner.addTest(
  "Coordenadas válidas extremo norte: Barrow (Alaska)",
  async () => {
    window.fetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: 71.29,
              longitude: -156.79,
              name: "Barrow",
              country: "Estados Unidos",
              admin1: "Alaska",
            },
          ],
        });
      }
      return createSuccessResponse({
        current: {
          temperature_2m: -35.2,
          weather_code: 3,
          is_day: 0,
          relative_humidity_2m: 78,
        },
      });
    };

    const weather = await getWeatherByCityName("Barrow");
    if (weather.temperature < -50 || weather.temperature > 10) {
      throw new Error("Coordenadas extremas norte no funcionan");
    }
    restoreFetch();
  },
);

// ============================================
// PRUEBA 9: Coordenadas extremadamente al sur
// ============================================
advancedRunner.addTest(
  "Coordenadas válidas extremo sur: Port Stanley (Malvinas)",
  async () => {
    window.fetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: -51.7,
              longitude: -57.87,
              name: "Port Stanley",
              country: "Islas Malvinas",
              admin1: "East Falkland",
            },
          ],
        });
      }
      return createSuccessResponse({
        current: {
          temperature_2m: 8.5,
          weather_code: 61,
          is_day: 1,
          relative_humidity_2m: 85,
        },
      });
    };

    const weather = await getWeatherByCityName("Port Stanley");
    if (weather.temperature < -10 || weather.temperature > 25) {
      throw new Error("Coordenadas extremas sur no funcionan");
    }
    restoreFetch();
  },
);

// ============================================
// PRUEBA 10: Conexión lenta (2 segundos)
// ============================================
advancedRunner.addTest(
  "Manejo de conexión lenta (2000ms de delay)",
  async () => {
    const startTime = Date.now();

    window.fetch = async (url) => {
      // Simular delay de 2 segundos
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: 40.4168,
              longitude: -3.7038,
              name: "Madrid",
              country: "España",
              admin1: "Comunidad de Madrid",
            },
          ],
        });
      }
      return createSuccessResponse({
        current: {
          temperature_2m: 22.3,
          weather_code: 2,
          is_day: 1,
          relative_humidity_2m: 60,
        },
      });
    };

    const weather = await getWeatherByCityName("Madrid");
    const elapsed = Date.now() - startTime;

    if (!weather || !weather.city) {
      throw new Error("Falló con conexión lenta");
    }
    if (elapsed < 2000) {
      throw new Error("El delay no se aplicó correctamente");
    }
    restoreFetch();
  },
);

// ============================================
// PRUEBA 11: Conexión muy lenta (3 segundos)
// ============================================
advancedRunner.addTest(
  "Manejo de conexión muy lenta (3000ms de delay)",
  async () => {
    const startTime = Date.now();

    window.fetch = async (url) => {
      // Simular delay de 3 segundos
      await new Promise((resolve) => setTimeout(resolve, 3000));

      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: 51.5074,
              longitude: -0.1278,
              name: "Londres",
              country: "Reino Unido",
              admin1: "Inglaterra",
            },
          ],
        });
      }
      return createSuccessResponse({
        current: {
          temperature_2m: 15.1,
          weather_code: 3,
          is_day: 1,
          relative_humidity_2m: 75,
        },
      });
    };

    const weather = await getWeatherByCityName("Londres");
    const elapsed = Date.now() - startTime;

    if (!weather || !weather.city) {
      throw new Error("Falló con conexión muy lenta");
    }
    if (elapsed < 3000) {
      throw new Error("El delay de 3s no se aplicó");
    }
    restoreFetch();
  },
);

// ============================================
// PRUEBA 12: Respuesta malformada JSON
// ============================================
advancedRunner.addTest("Manejo de respuesta JSON malformada", async () => {
  window.fetch = async (url) => {
    if (url.includes("geocoding-api")) {
      return {
        ok: true,
        status: 200,
        json: async () => {
          throw new Error("JSON inválido");
        },
      };
    }
    return createSuccessResponse({});
  };

  try {
    await getWeatherByCityName("Madrid");
    throw new Error("Debería haber lanzado error");
  } catch (error) {
    if (error.message.includes("Debería haber")) {
      throw error;
    }
    restoreFetch();
  }
});

// ============================================
// PRUEBA 13: Respuesta sin campo esperado
// ============================================
advancedRunner.addTest(
  "Manejo de respuesta incompleta (falta 'results')",
  async () => {
    window.fetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          // Falta el campo 'results'
          data: [],
        });
      }
      return createSuccessResponse({});
    };

    try {
      await getWeatherByCityName("Madrid");
      throw new Error("Debería haber lanzado error");
    } catch (error) {
      if (!error.message.includes("Debería haber")) {
        restoreFetch();
        return;
      }
      throw error;
    }
  },
);

// ============================================
// PRUEBA 14: Coordenadas válidas en Ecuador (0,0)
// ============================================
advancedRunner.addTest(
  "Coordenadas en el Ecuador (0 grados latitud)",
  async () => {
    window.fetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: 0.0,
              longitude: -78.5,
              name: "Quito",
              country: "Ecuador",
              admin1: "Pichincha",
            },
          ],
        });
      }
      return createSuccessResponse({
        current: {
          temperature_2m: 20.5,
          weather_code: 3,
          is_day: 1,
          relative_humidity_2m: 65,
        },
      });
    };

    const weather = await getWeatherByCityName("Quito");
    if (!weather.city || weather.temperature === undefined) {
      throw new Error("Falló con coordenadas en el ecuador");
    }
    restoreFetch();
  },
);

// ============================================
// PRUEBA 15: Múltiples errores secuenciales
// ============================================
advancedRunner.addTest(
  "Recuperación después de múltiples errores",
  async () => {
    // Primer intento: error
    window.fetch = async (url) => {
      return createErrorResponse(500);
    };

    try {
      await getWeatherByCityName("Madrid");
    } catch (error) {
      /* Error esperado */
    }

    // Restaurar y segundo intento: éxito
    window.fetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return createSuccessResponse({
          results: [
            {
              latitude: 40.4168,
              longitude: -3.7038,
              name: "Madrid",
              country: "España",
              admin1: "Comunidad de Madrid",
            },
          ],
        });
      }
      return createSuccessResponse({
        current: {
          temperature_2m: 22.3,
          weather_code: 2,
          is_day: 1,
          relative_humidity_2m: 60,
        },
      });
    };

    const weather = await getWeatherByCityName("Madrid");
    if (!weather.city) {
      throw new Error("No se recuperó después del error");
    }
    restoreFetch();
  },
);

/**
 * ============================================
 * EJECUTAR TODAS LAS PRUEBAS AVANZADAS
 * ============================================
 */

async function runAdvancedTests() {
  await advancedRunner.run();
}

/**
 * Información de uso
 */
console.log(`
╔════════════════════════════════════════════╗
║  🧪 PRUEBAS AVANZADAS DISPONIBLES         ║
╠════════════════════════════════════════════╣
║  Ejecuta en la consola:                   ║
║                                            ║
║  runAdvancedTests()                       ║
║                                            ║
║  Esto ejecutará 15 pruebas avanzadas:     ║
║  - Fallos de API simulados                ║
║  - Caracteres especiales (5 casos)        ║
║  - Coordenadas extremas (2 casos)         ║
║  - Conexión lenta/inestable (2 casos)     ║
║  - Respuestas malformadas (3 casos)       ║
║  - Recuperación de errores                ║
╚════════════════════════════════════════════╝
`);
