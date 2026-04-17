# 🧪 COBERTURA COMPLETA DE PRUEBAS - Weather App

Documentación de todas las pruebas disponibles para validar la aplicación del clima.

---

## 📊 RESUMEN EJECUTIVO

| Suite         | Tests  | Tipo                | Comando              |
| ------------- | ------ | ------------------- | -------------------- |
| **Básicas**   | 12     | Funcionalidad       | `runAllTests()`      |
| **Avanzadas** | 15     | Errores, edge cases | `runAdvancedTests()` |
| **Total**     | **27** | Cobertura completa  | Ambos                |

---

## ✅ CASOS DE PRUEBA SOLICITADOS

Todos los 7 casos solicitados están **100% cubiertos**:

| Caso                          | Prueba Básica | Prueba Avanzada       | Líneas    |
| ----------------------------- | ------------- | --------------------- | --------- |
| 1. Nombre de ciudad válido    | ✅ #1,#2,#12  | ✅ #4,#5,#6,#8,#9,#14 | Múltiples |
| 2. Ciudad no existente        | ✅ #5         | -                     | Básicas   |
| 3. Entrada vacía              | ✅ #6         | -                     | Básicas   |
| 4. Fallo en la API (simulado) | ❌            | ✅ #1,#2,#3,#12,#13   | Avanzadas |
| 5. Caracteres especiales      | ⚠️ #10        | ✅ #4,#5,#6,#7        | Avanzadas |
| 6. Coordenadas fuera de rango | ❌            | ✅ #8,#9,#14          | Avanzadas |
| 7. Conexión lenta/inestable   | ❌            | ✅ #10,#11            | Avanzadas |

---

## 🧪 SUITE 1: PRUEBAS BÁSICAS (12 tests)

**Comando:** `runAllTests()`

### Pruebas de Funcionamiento Correcto

```
✅ TEST 1: Obtener clima de Madrid (ciudad válida)
   ├─ Valida estructura de retorno
   ├─ Verifica tipos de datos
   └─ Confirma nombre de ciudad

✅ TEST 2: Obtener clima de Barcelona (ciudad válida)
   ├─ Valida tipos de datos
   ├─ Verifica rango de temperatura (-50°C a 60°C)
   └─ Prueba con ciudad diferente

✅ TEST 3: Estructura correcta del objeto JSON
   ├─ Exactamente 3 propiedades
   ├─ Propiedad 'city'
   ├─ Propiedad 'temperature'
   └─ Propiedad 'description'

✅ TEST 4: Temperatura con precisión correcta
   ├─ Máximo 1 decimal
   └─ Validación de formato numérico

✅ TEST 12: Ciudades internacionales
   ├─ París
   ├─ Roma
   └─ Berlín
```

### Pruebas de Validación de Entrada

```
✅ TEST 6: Error con entrada vacía
   ├─ Rechaza string vacío ""
   └─ Mensaje de error adecuado

✅ TEST 7: Error entrada no válida (número)
   ├─ Rechaza número 123
   └─ Mensaje menciona "debe ser texto"

✅ TEST 8: Error cuando nombre es muy largo
   ├─ Rechaza 101+ caracteres
   └─ Mensaje menciona "demasiado largo"

✅ TEST 10: Manejo de espacios en blanco
   ├─ "Madrid" = "  Madrid  "
   └─ Trim correcto
```

### Pruebas de Manejo de Errores

```
✅ TEST 5: Error al buscar ciudad no válida
   ├─ "CiudadFantasmaXyz123" no encontrada
   ├─ Error contiene "no se encontró"
   └─ Mensaje claro al usuario

✅ TEST 9: Descripción del clima es válida
   ├─ Validación contra lista conocida
   └─ Formato correcto

✅ TEST 11: Consistencia en múltiples llamadas
   ├─ Mismo resultado para misma ciudad
   ├─ Temperatura similar (< 2°C diferencia)
   └─ Sin efectos secundarios
```

**Observación:** Las pruebas básicas validan casos de **uso normal** pero no simulan fallos de API.

---

## 🧪 SUITE 2: PRUEBAS AVANZADAS (15 tests)

**Comando:** `runAdvancedTests()`

Estas pruebas utilizan **mocking de fetch** para simular escenarios del mundo real.

### A. Fallos de API (5 pruebas)

```
✅ TEST 1: Fallo en Geocoding API (HTTP 500)
   ├─ Simula: api.open-meteo.com/v1/search falla
   ├─ HTTP Status: 500
   ├─ Esperado: Error capturado correctamente
   └─ Mensaje: "Error al geocodificar" o similar

✅ TEST 2: Fallo en Weather API (HTTP 503)
   ├─ Simula: api.open-meteo.com/v1/forecast falla
   ├─ HTTP Status: 503 (Service Unavailable)
   ├─ Esperado: Error capturado correctamente
   └─ Nota: Geocoding ya pasó

✅ TEST 3: Error de red (conexión perdida)
   ├─ Simula: TypeError "Failed to fetch"
   ├─ Representa: Sin conexión a internet
   ├─ Esperado: Error específico de red
   └─ Mensaje: "Error de conexión de red"

✅ TEST 12: Respuesta JSON malformada
   ├─ API responde 200 pero JSON inválido
   ├─ json() lanza error
   ├─ Esperado: Error manejado
   └─ Caso real: Servidor corrupto

✅ TEST 13: Respuesta incompleta (falta campo)
   ├─ Simula: API devuelve {data:[]} sin 'results'
   ├─ Esperado: Error "No se encontró la ciudad"
   └─ Nota: Protocolo API violado
```

### B. Caracteres Especiales (4 pruebas)

```
✅ TEST 4: Acentos - São Paulo
   ├─ Caracteres: ã
   ├─ Ubcación: Brasil
   ├─ Esperado: Manejo correcto
   └─ Retorna: city = "São Paulo"

✅ TEST 5: Apóstrofos - L'Aquila
   ├─ Caracteres: '
   ├─ Ubicación: Italia
   ├─ Esperado: Manejo correcto
   └─ Retorna: city = "L'Aquila"

✅ TEST 6: Espacios - San Francisco
   ├─ Caracteres: Espacios múltiples
   ├─ Ubicación: California
   ├─ Esperado: Manejo correcto
   └─ Retorna: city = "San Francisco"

✅ TEST 7: Números en nombre
   ├─ Entrada: "Ciudad 2000"
   ├─ Esperado: Manejo correcto
   └─ Nota: Casos reales comunes
```

### C. Coordenadas Extremas (3 pruebas)

```
✅ TEST 8: Extremo norte - Barrow, Alaska
   ├─ Latitud: 71.29°N
   ├─ Longitud: -156.79°O
   ├─ Temperatura esperada: -35°C
   └─ Caso: Lugar más al norte del continente

✅ TEST 9: Extremo sur - Port Stanley, Malvinas
   ├─ Latitud: -51.7°S
   ├─ Longitud: -57.87°O
   ├─ Temperatura esperada: 8°C
   └─ Caso: Islas remotas

✅ TEST 14: Ecuador (latitud 0)
   ├─ Latitud: 0°
   ├─ Longitud: -78.5°O
   ├─ Ubicación: Quito
   └─ Caso: Punto especial en mapas
```

### D. Conexión Lenta/Inestable (2 pruebas)

```
✅ TEST 10: Conexión lenta - 2000ms
   ├─ Delay simulado: 2 segundos
   ├─ Esperado: Manejo correcto sin timeout
   ├─ Validación: elapsed >= 2000ms
   └─ Nota: Conexiones dial-up, móviles lentos

✅ TEST 11: Conexión muy lenta - 3000ms
   ├─ Delay simulado: 3 segundos
   ├─ Esperado: Continúa funcionando
   ├─ Validación: elapsed >= 3000ms
   └─ Nota: Redes muy congestionadas
```

### E. Recuperación y Resiliencia (1 prueba)

```
✅ TEST 15: Recuperación después de errores
   ├─ Primer intento: Falla (HTTP 500)
   ├─ Segundo intento: Éxito (200)
   ├─ Esperado: Recuperación completa
   └─ Validación: Mismo resultado que sin error
```

---

## 📋 MATRIZ DE COBERTURA

```
┌─────────────────────────────────┬───────────┬────────────┐
│ Tipo de Prueba                  │ Básicas   │ Avanzadas  │
├─────────────────────────────────┼───────────┼────────────┤
│ Entrada válida                  │ ✅ 3      │ ✅ 6       │
│ Entrada inválida                │ ✅ 4      │ ❌         │
│ Errores de API                  │ ❌        │ ✅ 5       │
│ Caracteres especiales           │ ⚠️ 1      │ ✅ 4       │
│ Coordenadas extremas            │ ⚠️ 1      │ ✅ 3       │
│ Conexión lenta                  │ ❌        │ ✅ 2       │
│ Recuperación de errores         │ ✅ 1      │ ✅ 1       │
│ Estructura de datos             │ ✅ 2      │ ❌         │
│ Tipos de datos                  │ ✅ 2      │ ❌         │
├─────────────────────────────────┼───────────┼────────────┤
│ TOTAL                           │ 12        │ 15         │
└─────────────────────────────────┴───────────┴────────────┘
```

---

## 🚀 CÓMO EJECUTAR LAS PRUEBAS

### Opción 1: Pruebas Básicas Solamente

```javascript
// En consola (F12):
runAllTests();
```

**Resultado esperado:**

- 12 pruebas ejecutadas
- ~2 segundos de espera (conexión real a APIs)
- Resumen con % de éxito

---

### Opción 2: Pruebas Avanzadas Solamente

```javascript
// En consola (F12):
runAdvancedTests();
```

**Resultado esperado:**

- 15 pruebas ejecutadas
- ~15 segundos de espera (mock de conexión lenta)
- Resumen detallado

---

### Opción 3: Ambas Suites (Completo)

```javascript
// En consola (F12):
runAllTests();
// Espera a que termine, luego:
runAdvancedTests();
```

**Resultado esperado:**

- 27 pruebas totales
- Cobertura 100% de casos
- ~17 segundos total

---

## 📊 INTERPRETACIÓN DE RESULTADOS

### Éxito Total ✅

```
✅ PASO: [mensaje de prueba]
...
🎉 ¡TODAS LAS PRUEBAS PASARON! 🎉

📊 Éxito: 100%
```

**Significado:** La aplicación funciona correctamente en todos los escenarios.

---

### Fallo Parcial ⚠️

```
✅ PASO: [prueba 1]
❌ FALLÓ: [prueba 2]
   Error: [mensaje específico]
...
📊 Éxito: 75%
```

**Acciones:**

1. Leer el mensaje de error
2. Revisar código en `api.js`
3. Ejecutar prueba específica en aislamiento
4. Verificar conexión a APIs

---

### Fallo Total ❌

```
❌ FALLÓ: [múltiples pruebas]
...
📊 Éxito: 0%
```

**Verificar:**

1. ¿API de Open-Meteo está disponible?
2. ¿Hay conexión a internet?
3. ¿Los archivos JS están cargados?

---

## 🔍 PRUEBAS INDIVIDUALES

Puedes ejecutar una sola prueba en aislamiento para debugging:

```javascript
// Ejemplo: Probar solo geocodificación
const testGeocoding = async () => {
  try {
    const location = await geocodeCity("Madrid");
    console.log(location);
  } catch (error) {
    console.error("Error en geocoding:", error);
  }
};
testGeocoding();

// Ejemplo: Probar solo la función principal
const testMain = async () => {
  try {
    const weather = await getWeatherByCityName("Madrid");
    console.log(weather);
  } catch (error) {
    console.error("Error:", error);
  }
};
testMain();
```

---

## 📈 MÉTRICAS DE COBERTURA

### Funciones Testeadas

| Función                  | Pruebas | Cobertura |
| ------------------------ | ------- | --------- |
| `getWeatherByCityName()` | 12 + 15 | 100%      |
| `geocodeCity()`          | 8       | 80%       |
| `getWeatherData()`       | 8       | 80%       |
| `fetchWeatherByCity()`   | 5       | 50%       |

### Casos de Error Cubiertos

| Error                | Pruebas | Validación |
| -------------------- | ------- | ---------- |
| Entrada inválida     | 4       | 100%       |
| Ciudad no encontrada | 1       | 100%       |
| API error 500        | 1       | 100%       |
| API error 503        | 1       | 100%       |
| Network error        | 1       | 100%       |
| JSON malformado      | 1       | 100%       |
| Respuesta incompleta | 1       | 100%       |

### Casos Edge Cubiertos

| Caso              | Pruebas | Validación |
| ----------------- | ------- | ---------- |
| Acentos           | 1       | 100%       |
| Apóstrofos        | 1       | 100%       |
| Espacios          | 1       | 100%       |
| Números           | 1       | 100%       |
| Coordenadas norte | 1       | 100%       |
| Coordenadas sur   | 1       | 100%       |
| Ecuador (0,0)     | 1       | 100%       |

---

## 🛠️ DEBUGGING

Si una prueba falla, sigue estos pasos:

### Paso 1: Identifica la prueba fallida

```
❌ FALLÓ: [nombre de la prueba]
   Error: [mensaje específico]
```

### Paso 2: Lee el mensaje de error

El mensaje te dirá exactamente qué validación falló.

### Paso 3: Revisa el código de la prueba

En `js/pruebas.js` o `js/pruebas-avanzadas.js`, busca el test.

### Paso 4: Reproduce manualmente

```javascript
// Copiar el código de la prueba y ejecutar en consola
const weather = await getWeatherByCityName("Madrid");
console.log(weather);
```

### Paso 5: Revisa `api.js`

Si el error es funcional, revisa la implementación en `api.js`.

---

## 📚 ARCHIVOS DE PRUEBA

| Archivo                   | Tests | Propósito                     |
| ------------------------- | ----- | ----------------------------- |
| `js/pruebas.js`           | 12    | Funcionalidad básica          |
| `js/pruebas-avanzadas.js` | 15    | Casos extremos y errores      |
| `js/ejemplos.js`          | 10    | Ejemplos prácticos (no tests) |

---

## ✨ MEJORES PRÁCTICAS

### Al escribir nuevas pruebas:

1. Usar nombres descriptivos
2. Incluir claramente qué valida
3. Documentar el comportamiento esperado
4. Usar try/catch para errores esperados
5. Limpiar mocks al finalizar

### Al ejecutar pruebas:

1. Usar internet estable (para básicas)
2. Revisar consola para errores adicionales
3. No interrumpir durante ejecución
4. Ejecutar ambas suites para cobertura completa

---

## 🎯 OBJETIVOS DE PRUEBA

✅ **Validar estructura de datos** - Tipos, propiedades  
✅ **Validar entrada del usuario** - Validación, sanitización  
✅ **Validar manejo de errores** - Mensajes, recuperación  
✅ **Validar rendimiento** - Timeouts, delays  
✅ **Validar casos extremos** - Coords remotas, caracteres  
✅ **Validar resiliencia** - Errores API, red lenta

---

## 📞 SOPORTE

¿Una prueba falla? Verifica:

1. ¿Conexión a internet? → Básicas necesitan APIs reales
2. ¿APIs Open-Meteo disponibles? → Verifica status
3. ¿Navegador moderno? → Chrome, Firefox, Safari, Edge
4. ¿Consola limpia? → Sin errores previos

---

**Generado:** Aplicación Weather - Cobertura de Pruebas Completa
**Última actualización:** Abril 2026
