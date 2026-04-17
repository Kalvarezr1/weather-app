# 🎯 CHEAT SHEET - getWeatherByCityName()

Referencia rápida para usar la función.

---

## ⚡ USO MÁS RÁPIDO

```javascript
// Lo más simple posible
const w = await getWeatherByCityName("Madrid");
console.log(w);
// Output: { city: "Madrid", temperature: 22.5, description: "Parcialmente nublado" }
```

---

## 🎨 LOS 5 PATRONES MÁS COMUNES

### Patrón 1: Simple (1 línea)

```javascript
console.log(await getWeatherByCityName("Madrid"));
```

### Patrón 2: Con variable

```javascript
const weather = await getWeatherByCityName("Barcelona");
console.log(weather.temperature + "°C");
```

### Patrón 3: Con try/catch

```javascript
try {
  const w = await getWeatherByCityName("Paris");
  console.log(`${w.city}: ${w.temperature}°C`);
} catch (e) {
  console.error(e.message);
}
```

### Patrón 4: Loop

```javascript
for (const city of ["Madrid", "Barcelona"]) {
  const w = await getWeatherByCityName(city);
  console.log(`${w.city}: ${w.temperature}°C`);
}
```

### Patrón 5: Con evento HTML

```html
<button onclick="buscar()">Buscar</button>
<script>
  async function buscar() {
    const w = await getWeatherByCityName("Madrid");
    document.getElementById("res").innerHTML = w.temperature + "°C";
  }
</script>
```

---

## 📋 REFERENCIA RÁPIDA

| Aspecto          | Detalle                              |
| ---------------- | ------------------------------------ |
| **Función**      | `getWeatherByCityName(cityName)`     |
| **Tipo entrada** | `string`                             |
| **Ej. entrada**  | `"Madrid"`, `"Barcelona"`            |
| **Retorna**      | `{ city, temperature, description }` |
| **Tipo retorno** | `Promise<Object>`                    |
| **Async?**       | ✅ Sí (usas `await`)                 |
| **Error?**       | Lanza con `throw` (usa `try/catch`)  |
| **Tiempo**       | 1-2 segundos (internet)              |

---

## ⚠️ ERRORES COMUNES

| Error                                 | Solución                       |
| ------------------------------------- | ------------------------------ |
| `getWeatherByCityName is not defined` | Espera a que la página cargue  |
| `"" (cadena vacía)`                   | Pasa un nombre válido          |
| `123 (número)`                        | Pasa texto: `"Madrid"`         |
| `Promesa sin `await``                 | Usa `const w = await ...`      |
| `City not found`                      | Verifica el nombre es correcto |
| `Network error`                       | Verifica conexión a internet   |

---

## 🔄 CASOS DE USO REALES

```javascript
// 📍 Obtener clima actual
const weather = await getWeatherByCityName("Madrid");
alert(`Temperatura: ${weather.temperature}°C`);

// 🌍 Comparar dos ciudades
const w1 = await getWeatherByCityName("Madrid");
const w2 = await getWeatherByCityName("Barcelona");
console.log(
  w1.temperature > w2.temperature ? "Madrid" : "Barcelona",
  "está más calurosa",
);

// 📊 Mostrar en tabla
const cities = ["Madrid", "Barcelona", "Valencia"];
const data = await Promise.all(cities.map((c) => getWeatherByCityName(c)));
console.table(data);

// 🎨 Mostrar en página
document.getElementById("clima").innerHTML = `
    <h2>${weather.city}</h2>
    <p>${weather.temperature}°C</p>
    <p>${weather.description}</p>
`;
```

---

## 📚 DOCUMENTACIÓN RÁPIDA

| Quiero...        | Leo...           | Tiempo |
| ---------------- | ---------------- | ------ |
| Usar ahora       | GUIA_RAPIDA.md   | 5 min  |
| Entender bien    | DOCUMENTACION.md | 20 min |
| Ver ejemplos     | js/ejemplos.js   | 1 h    |
| Ver architektura | ARQUITECTURA.md  | 30 min |
| Ejecutar pruebas | js/pruebas.js    | 2 min  |

---

## 🧪 EJECUTAR EN CONSOLA

```javascript
// Ejemplos (copiar y pegar en F12 > Console)
ejemplo1_simple(); // Más simple
ejemplo2_conErrores(); // Con try/catch
ejemplo3_multipleCiudades(); // Multiple ciudades
ejemplo9_tablaResultados(); // Como tabla
runAllTests(); // Pruebas automáticas

// O directamente:
console.log(await getWeatherByCityName("Madrid"));
```

---

## 🎯 ESTRUCTURA DEL RETORNO

```javascript
{
  city: string,          // "Madrid"
  temperature: number,   // 22.5 (con hasta 1 decimal)
  description: string    // "Parcialmente nublado", "Lluvia", etc.
}
```

---

## 🛡️ VALIDACIÓN AUTOMÁTICA

La función valida:

- ✅ Input es texto? → Error si no
- ✅ Input no está vacío? → Error si sí
- ✅ Input < 100 caracteres? → Error si no
- ✅ Ciudad existe? → Error si no
- ✅ API responde? → Error si falla
- ✅ Internet funciona? → Error si no

---

## 📱 DÓNDE EJECUTAR

### En Navegador (Fácil)

1. Abre la app en navegador
2. Presiona **F12**
3. Ve a **Console**
4. Pega código y presiona **Enter**

### En Archivo JS

```javascript
// Dentro de un <script>
const result = await getWeatherByCityName("Madrid");
```

### En Node.js

```javascript
// Necesitas adaptar (sin DOM)
```

---

## ⏱️ TIEMPO DE RESPUESTA

```
Total: ~1-2 segundos

Breakdown:
├─ Validación: <1ms
├─ Geocoding API: ~500ms
├─ Weather API: ~500ms
└─ Procesamiento: <1ms
```

---

## 🎓 PARA APRENDER

**Conceptos clave:**

- `async/await` - Esperar resultado
- `try/catch` - Capturar errores
- Fetch API - Solicitar datos
- JSON - Formato de datos
- Promesas - Resultado futuro

**Documentación:**

- MDN: https://developer.mozilla.org/es/
- OpenMeteo: https://open-meteo.com/en/docs

---

## ✅ CHECKLIST ANTES DE USAR

- [ ] Tengo conexión a internet
- [ ] La página está completamente cargada
- [ ] Conozco cómo abrir consola (F12)
- [ ] Entiendo qué es `async/await`
- [ ] Sé qué es un objeto `{}`
- [ ] Sé cómo usar `try/catch`

Si respondiste SÍ a todo, ¡estás listo! 🚀

---

## 🚨 SI ALGO FALLA

1. **Abre consola** (F12)
2. **Lee el error** mensaje rojo
3. **Verifica**:
   - ¿Internet conectado?
   - ¿Nombre ciudad correcto?
   - ¿Input no vacío?
   - ¿Está `await` en la función?
4. **Prueba ejemplo**: `ejemplo1_simple()`
5. **Si persiste**: Lee DOCUMENTACION.md

---

## 💬 ESTRUCTURA DE AYUDA

```
Necesito ayuda
├─ GUIA_RAPIDA.md (5 min)
├─ DOCUMENTACION.md (20 min)
├─ js/ejemplos.js (copiar/pegar)
├─ INDEX.md (navegar docs)
└─ ARQUITECTURA.md (entender diseño)
```

---

## 🎯 OBJETIVO

Que ANY desarrollador principiante pueda:

1. ✅ Entender qué hace
2. ✅ Copiar un ejemplo
3. ✅ Usarla en su código
4. ✅ Resolver errores

---

🎉 **¡Listo para empezar!**

Presiona **F12** y ejecuta:

```javascript
ejemplo1_simple();
```
