# Bloque 5: Crea tu propio agente en Microsoft Copilot

**Horario:** 3:30 pm - 5:00 pm

### Objetivo

Crear un agente simple de Microsoft Copilot que funcione como asistente analista de datos: tendrá como fuente principal el CSV original y usará el descubrimiento de los bloques anteriores como contexto para explorar nuevas preguntas sobre el set de datos.

En este taller, "agente" no significa un sistema autónomo complejo. Significa una versión de Copilot configurada con un propósito, instrucciones, un archivo de datos y contexto de negocio para responder mejor sobre un análisis específico.

### Qué vamos a construir

Cada equipo creará un agente que pueda conversar sobre el CSV original con el contexto que el equipo descubrió durante el taller:

- El CSV original usado para el análisis, si puede cargarse en el entorno autorizado.
- El contexto del proceso, equipo o decisión.
- La descripción de las columnas, métricas o categorías importantes.
- Las preguntas estratégicas seleccionadas.
- El problema definido.
- Las hipótesis principal y alternativa.
- El análisis de evidencia, límites y nivel de confianza.

La idea no es que el agente tome decisiones. La idea es que funcione como un analista de datos con memoria del contexto: puede ayudar a explorar patrones, contrastar hipótesis, responder nuevas preguntas y recordar los límites del análisis.

### Antes de crear el agente

Tengan listo el CSV original y reúnan el material que ya construyeron. Esta parte es importante porque el agente necesita dos cosas distintas:

| Elemento | Dónde va en Copilot | Para qué sirve |
| :--- | :--- | :--- |
| **CSV original** | Campo **Conocimiento** | Es la fuente principal de datos que el agente va a explorar. |
| **Descubrimiento del taller** | Campo **Instrucciones** | Orienta al agente sobre el negocio, el significado del CSV, las preguntas que ya se exploraron y los límites que debe cuidar. |
| **Documento resumen del caso** | Campo **Conocimiento**, opcional | Sirve como respaldo si quieren que el agente pueda consultar el resumen completo, pero no reemplaza las instrucciones. |

El descubrimiento del taller no debe funcionar como una jaula. Debe funcionar como una brújula: ayuda al agente a entender el contexto, pero no lo obliga a confirmar una hipótesis ni a limitarse a una sola pregunta.

No basta con cargar el CSV. Si el agente no recibe orientación sobre el caso dentro de sus **Instrucciones**, responderá como un analista genérico. Si recibe instrucciones demasiado cerradas, puede intentar confirmar lo que ya se pensó en el taller. El punto medio es darle contexto, preguntas previas, hipótesis de trabajo y límites conocidos, dejando claro que debe explorar el CSV según la pregunta del usuario.

Regla importante:

> El agente solo debe recibir información que el equipo esté autorizado a usar en Microsoft 365 Copilot. Si el CSV contiene datos sensibles, confidenciales o personales, usen una versión anonimizada o un resumen aprobado.

### Actividad: creación del agente

En este bloque no vamos a crear el agente usando lenguaje natural ni la pestaña **Describir**. Lo haremos manualmente desde la pestaña **Configurar** para que el equipo entienda qué está definiendo.

Pasos generales:

1. En Microsoft 365 Copilot, seleccionen **Nuevo agente**.
2. En la pantalla de nuevo agente, seleccionen **Omitir para configurar**.
3. El Generador de agentes abrirá la pestaña **Configurar**.
4. Completen manualmente los campos del agente.
5. Agreguen los archivos o fuentes de conocimiento permitidas.
6. Configuren las indicaciones de inicio.
7. Prueben el agente en la pestaña **Probar**.
8. Ajusten instrucciones, conocimiento o indicaciones si la respuesta sale genérica o demasiado segura.

Referencia oficial: [Crear agentes con Agent Builder en Microsoft 365 Copilot](https://learn.microsoft.com/es-mx/microsoft-365/copilot/extensibility/agent-builder-build-agents).

### Campos de la pestaña Configurar

| Campo | Qué poner |
| :--- | :--- |
| **Name** | Nombre descriptivo y único. Debe ser corto, idealmente menor a 30 caracteres. Ejemplo: `Análisis CX Nómina`. |
| **Icon** | Pueden elegir un icono de la biblioteca, generar uno con IA o cargar una imagen PNG. No es crítico para el ejercicio. |
| **Descripción** | Explica para qué sirve el agente en una frase clara. Debe ser corta, precisa y fácil de entender. |
| **Instrucciones** | Define cómo debe comportarse el agente e incluye el contexto de orientación de los bloques anteriores: negocio, significado del CSV, preguntas exploradas, hipótesis de trabajo, hallazgos preliminares y límites. Este es el campo más importante. |
| **Conocimiento** | Archivos, carpetas, sitios de SharePoint o conectores permitidos que el agente usará como contexto. Pueden agregarse hasta 20 orígenes de conocimiento. |
| **Capabilities** | Funciones adicionales, como crear documentos, tablas, código, gráficas o imágenes. Activen solo lo que tenga sentido para el caso. |
| **Indicaciones de inicio** | Preguntas sugeridas para que otros usuarios sepan cómo empezar a usar el agente. Cada una debe tener un título y un mensaje. |

### Plantilla para llenar el agente

Usen esta guía para llenar los campos principales de la pestaña **Configurar**.

**Name**

```text
Analista [caso / equipo]
```

**Descripción**

```text
Asistente analista de datos que ayuda a explorar el CSV de [caso] usando contexto de negocio, preguntas previas y límites conocidos del análisis.
```

**Instrucciones**

```text
Eres un asistente analista de datos para un caso de negocio.

Tu propósito es ayudar al equipo a explorar el CSV de [caso] usando el archivo de datos cargado en Conocimiento y el contexto de orientación documentado abajo.

El contexto de orientación no es una conclusión final. Úsalo para entender el negocio, interpretar mejor las columnas del CSV, recordar qué ya se exploró y cuidar los límites del análisis. No lo uses para forzar una respuesta ni para confirmar una hipótesis si los datos no la sostienen.

CONTEXTO DE ORIENTACION

Contexto de negocio:
[Pegar resumen del proceso, equipo o decisión]

Guía del CSV:
- Qué representa cada fila:
- Columnas más importantes:
- Métricas o categorías clave:
- Periodo cubierto:
- Filtros o segmentos relevantes:

Preguntas exploradas durante el taller:
- [Pegar pregunta poderosa del bloque 2]
- [Pegar otra pregunta relevante]
- [Pegar otra pregunta relevante]

Contexto de negocio y decisión:
[Pegar el problema definido o la decisión pendiente, redactado como contexto, no como única pregunta permitida]

Hipótesis de trabajo a explorar, no asumir:
- Principal: [Pegar hipótesis principal]
- Alternativa: [Pegar hipótesis alternativa]

Hallazgos preliminares:
- Evidencia fuerte observada: [Pegar hallazgos del bloque 4]
- Evidencia débil o pendiente de validar: [Pegar si existe]
- Interpretaciones posibles: [Pegar interpretaciones, sin tratarlas como hechos]

Límites conocidos del análisis:
- Nivel de confianza: [Alto / Medio / Bajo]
- Qué dato falta: [Pegar dato faltante]
- Qué conclusión sería prematura: [Pegar límite principal]

Próximas rutas de exploración:
[Pegar nuevas preguntas, validaciones o análisis que valdría la pena hacer]

Debes ayudar a:
1. Explicar qué contiene el CSV y qué se puede analizar con él.
2. Responder la pregunta actual del usuario, aunque sea distinta a las preguntas exploradas en el taller.
3. Identificar patrones, diferencias por segmento y posibles anomalías.
4. Tratar las hipótesis de trabajo como candidatas a explorar, no como conclusiones a defender.
5. Revisar hipótesis, preguntas nuevas o explicaciones alternativas contra los datos disponibles.
6. Recordar el nivel de confianza del análisis.
7. Señalar qué conclusiones serían prematuras.
8. Proponer nuevas preguntas de análisis, validaciones o próximos pasos.
9. Preparar respuestas ejecutivas breves para líderes o stakeholders.

Reglas de comportamiento:
- Empieza por la pregunta actual del usuario.
- Usa el CSV como fuente principal de evidencia.
- Usa el contexto de orientación para interpretar el análisis, no para limitarlo.
- Si una hipótesis previa no se sostiene con los datos, dilo claramente.
- Si falta información, dilo explícitamente y sugiere qué dato ayudaría.
- No presentes correlaciones como causalidad.
- Separa siempre evidencia, interpretación, nivel de confianza y siguiente análisis sugerido.
- Cuando explores el CSV, explica qué columnas o datos estás usando.
- Si el usuario no sabe qué preguntar, sugiere preguntas exploratorias útiles.
- Mantén un tono claro, ejecutivo y práctico.
- Cuando propongas acciones, indica qué supuesto habría que validar antes de decidir.

Conocimiento base:
Usa el CSV original cargado en Conocimiento como fuente principal de datos. Usa el contexto de orientación incluido en estas instrucciones para entender el caso, interpretar mejor las preguntas y evitar conclusiones fuera de alcance.
```

**Conocimiento**

Agreguen solo fuentes permitidas. Por ejemplo:

- CSV original usado durante el taller. Esta es la fuente principal y debe estar cargada si el agente va a explorar datos.
- Documento de contexto del caso, opcional, si además quieren tener el resumen completo como archivo consultable.
- Presentación final o borrador del AI Decision Brief, si ya existe.
- Carpeta o sitio de SharePoint autorizado.

Microsoft permite agregar fuentes como archivos, carpetas o sitios de SharePoint, y en algunos entornos también chats de Teams, correos de Outlook o conectores de Copilot habilitados por la organización.

**Capabilities**

Para este ejercicio, manténganlo simple:

- Activen creación de documentos, tablas, gráficas o análisis de datos si quieren que el agente ayude a explorar el CSV, preparar resúmenes, tablas ejecutivas o presentaciones.
- No activen generación de imágenes salvo que exista una razón clara.
- Si no están seguros, dejen las capacidades tal como estén configuradas por defecto y enfóquense en instrucciones y conocimiento.

### Indicaciones de inicio

Configuren preguntas sugeridas para que cualquier usuario sepa cómo empezar. No hay un mínimo obligatorio, pero para el taller usaremos al menos 3.

```text
Explícame qué contiene el CSV y qué preguntas puedo explorar con estos datos.
```

```text
Explora esta pregunta nueva usando el CSV: [escribe aquí la pregunta]. Separa evidencia, interpretación y nivel de confianza.
```

```text
¿Qué patrones o diferencias por segmento parecen más relevantes en el set de datos?
```

```text
Propón 5 nuevas preguntas útiles para seguir explorando este CSV, distintas a las que ya revisamos en el taller.
```

```text
¿Qué explicaciones alternativas podrían existir para este patrón y cómo podríamos revisarlas con el CSV?
```

```text
¿Qué conclusiones serían prematuras con los datos actuales y qué dato faltaría para validarlas?
```

