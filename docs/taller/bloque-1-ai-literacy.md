# Bloque 1: AI Literacy para líderes

**Horario:** 9:00 am - 11:00 am

### Objetivo

Dar una base conceptual común para que los participantes entiendan cómo funciona la IA generativa, por qué el contexto cambia la calidad del análisis y qué modelo conviene usar según el tipo de tarea.

Este bloque debe evitar una explicación técnica profunda. La meta es que los líderes entiendan cómo dirigir mejor a la IA.

### 1.1 Qué es un LLM

Un LLM es un modelo entrenado para predecir la siguiente palabra o fragmento de texto con base en patrones aprendidos. No "sabe" en el sentido humano; genera respuestas plausibles a partir de contexto, entrenamiento e instrucciones.

Conceptos clave:

- **Predicción, no verdad:** una respuesta puede sonar convincente y estar equivocada.
- **Patrones, no criterio propio:** el criterio lo aporta el humano.
- **Lenguaje como interfaz:** la calidad de la instrucción cambia la calidad del pensamiento asistido.
- **Human in the loop:** la IA propone, el humano decide.

Pregunta para discusión:

> Si la IA puede sonar segura aunque esté equivocada, ¿en qué decisiones de tu equipo sería peligroso usarla sin revisión humana?

### 1.2 Tokens y contexto

Los modelos no leen como humanos. Procesan texto en unidades llamadas **tokens**. Todo lo que se escribe en la conversación ocupa espacio dentro de una ventana de contexto.

Ideas clave:

- Un token puede ser una palabra corta, parte de una palabra o signo de puntuación.
- La ventana de contexto es la "memoria de trabajo" del modelo durante una conversación.
- Si el contexto es pobre, la respuesta será genérica.
- Si el contexto está desordenado, la IA puede mezclar prioridades.
- Más contexto no siempre es mejor; mejor contexto sí.

Ejemplo rápido:

Prompt débil:

```text
Analiza estos datos y dame recomendaciones.
```

Prompt con contexto:

```text
Actúa como un líder de estrategia en servicios financieros.

Estoy analizando datos de [tipo de proceso] para decidir dónde intervenir primero.
Mi objetivo no es encontrar todos los patrones, sino identificar las 3 oportunidades con mayor impacto operativo en los próximos 30 días.

Antes de concluir, separa evidencia de interpretación y dime qué no podemos afirmar con estos datos.
```

Principio:

> La IA no mejora solo porque le damos más datos. Mejora cuando le damos objetivo, contexto, restricciones y criterios de calidad.

### 1.3 Habla mejor con tu LLM

Un LLM responde mejor cuando la información está estructurada. No hay que programar para hablar mejor con IA, pero sí ayuda usar formatos que separen instrucciones, contexto y datos.

Tres formatos útiles:

- **Markdown:** forma simple de estructurar texto con títulos, listas, tablas y bloques. Ayuda a que la IA distinga jerarquía e intención.
- **XML:** etiquetas como `<contexto>`, `<datos>` o `<instruccion>` que delimitan secciones. Sirve para evitar que la IA mezcle datos con órdenes.
- **CSV:** archivo o texto tabular separado por comas. Sirve para compartir datos estructurados de Excel, encuestas o reportes.

Ejemplo en Markdown:

```markdown
# Objetivo
Identificar los 3 riesgos principales en estos comentarios.

## Reglas
- No inventes causas.
- Separa evidencia de interpretación.
- Declara qué datos faltan.
```

Ejemplo con XML:

```xml
<contexto>
Estamos revisando comentarios abiertos de una encuesta de clima.
</contexto>

<instruccion>
Identifica patrones repetidos y riesgos accionables.
</instruccion>

<formato_salida>
Entrega una tabla con tema, evidencia, riesgo y acción sugerida.
</formato_salida>
```

Ejemplo CSV:

```csv
equipo,puntaje,comentario
People,3,"Hay buena colaboración, pero falta claridad de carrera"
Finanzas,2,"El proceso de cierre consume demasiado tiempo manual"
Supply,4,"La coordinación mejoró, aunque seguimos con retrabajo"
```

Regla práctica:

> Si el prompt parece un párrafo gigante, probablemente la IA tendrá que adivinar demasiado. Si el prompt tiene estructura, la IA puede razonar con más orden.

### 1.4 Modelos: cuál usar para qué

No todos los modelos son iguales. Para liderar con IA, conviene pensar en el tipo de trabajo que necesitamos.

| Tipo de tarea | Qué necesitamos del modelo |
| :--- | :--- |
| Redacción ejecutiva | Claridad, tono, síntesis |
| Análisis de datos | Capacidad de interpretar estructuras, tablas y patrones |
| Investigación | Búsqueda, comparación de fuentes, trazabilidad |
| Planeación estratégica | Razonamiento, trade-offs, escenarios |
| Revisión crítica | Capacidad de detectar supuestos débiles y riesgos |
| Automatización | Consistencia, instrucciones repetibles, integración con herramientas |

Discusión:

> ¿En qué casos usarías la IA como redactor, analista, auditor, coach o comité ejecutivo escéptico?

### 1.5 Limitaciones: alucinaciones, sesgos y falsa certeza

La IA puede fallar de formas que parecen inteligentes:

- Inventar datos o causas.
- Confundir correlación con causalidad.
- Sobreconcluir a partir de poca evidencia.
- Reforzar sesgos presentes en los datos.
- Proponer planes de acción que suenan bien pero no son operables.

Regla operativa:

> En decisiones de negocio, no pedir "la respuesta". Pedir evidencia, supuestos, límites, alternativas y riesgos.

Prompt de control:

```text
Antes de darme una recomendación, dime:
1. Qué evidencia sí soporta la conclusión.
2. Qué evidencia la contradice.
3. Qué supuestos estás haciendo.
4. Qué dato adicional cambiaría tu recomendación.
5. Qué decisión sería prematura tomar.
```
