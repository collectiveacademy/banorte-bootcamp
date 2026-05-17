# Bloque 2: Del dato a la pregunta

**Horario:** 11:15 am - 12:00 pm

### Objetivo

Evitar que los participantes usen la IA para saltar demasiado rápido a conclusiones. El primer músculo avanzado es aprender a preguntar mejor antes de analizar.

### Selección del caso en equipos de 3

Antes de usar IA, formen equipos de 3 y elijan un set de datos, reporte o documento de trabajo que esté conectado a un problema real. No sirve tomar un reporte simple solo porque existe; el caso debe tener una decisión pendiente, una tensión operativa o una oportunidad que valga la pena investigar.

El caso elegido debe cumplir con estas características:

- **Tiene un problema o decisión viva:** hay algo que el equipo necesita entender, priorizar o resolver.
- **Permite más de una explicación posible:** si la causa ya es obvia, el ejercicio pierde valor.
- **Tiene datos suficientes para preguntar:** incluye comentarios, métricas, segmentos, periodos, categorías, tickets, casos o evidencias comparables.
- **Puede llevar a una acción concreta:** idealmente permite proponer un experimento o decisión de 30 días.
- **Tiene contexto de negocio:** el equipo puede explicar qué significan las columnas, métricas, comentarios o documentos.
- **No depende de que la IA invente información:** los datos deben permitir analizar algo real, aunque sea de forma parcial.

Buenos ejemplos:

- Comentarios abiertos de encuestas de clima, cultura o experiencia donde hay preocupación por algún patrón.
- Reportes de ventas, merma, productividad, rotación o desempeño con variaciones que requieren explicación.
- Minutas, hallazgos, tickets, quejas, solicitudes o consultas recurrentes que podrían revelar fricciones operativas.
- Comparativos de proveedores, contratos, iniciativas o campañas donde hay una decisión por tomar.
- Bases de datos operativas con señales de retrabajo, cuellos de botella, tiempos altos o oportunidades de eficiencia.
- Presentaciones o documentos estratégicos que necesitan convertirse en preguntas, hipótesis y plan de acción.

Casos que no funcionan bien:

- Reportes puramente informativos sin problema o decisión asociada.
- Datos demasiado agregados donde no se puede comparar nada.
- Casos donde el equipo no entiende el origen o significado de los datos.
- Situaciones donde ya se decidió la acción y solo se busca justificarla.

### Dinámica

Cada equipo trabaja con el caso seleccionado y mantiene el mismo set de datos durante todo el ejercicio. La IA puede ayudar a formular preguntas, hipótesis y planes, pero el equipo debe aportar el criterio de negocio.

La instrucción principal:

> No vamos a analizar todavía. Primero vamos a descubrir qué preguntas vale la pena hacer.

### Prompt maestro 1: diseñador de preguntas

```text
Actúa como un Chief Strategy Officer y analista senior de datos para Banorte.

Tengo este caso:

<contexto_del_caso>
[Describe extensamente el proceso, área, decisión o problema]
</contexto_del_caso>

<datos_disponibles>
[Describe lo más detallado tu archivo anexo, como si lo estuvieras explicando a una persona de nuevo ingreso y pega una muestra del dataset, comentarios, reporte o documentos]
</datos_disponibles>

No analices todavía ni des conclusiones.

Primero ayúdame a diseñar las mejores preguntas que deberíamos hacerle a estos datos para encontrar oportunidades, riesgos, patrones ocultos y posibles decisiones de negocio.

Clasifica las preguntas en:
1. Preguntas descriptivas: qué está pasando.
2. Preguntas diagnósticas: por qué podría estar pasando.
3. Preguntas predictivas: qué podría pasar si no actuamos.
4. Preguntas prescriptivas: qué decisiones podríamos tomar.
5. Preguntas incómodas: qué supuestos deberíamos cuestionar.

Para cada pregunta, explica:
- Por qué importa.
- Qué dato ayudaría a responderla.
- Qué decisión podría habilitar.
```

### Output del bloque

Cada equipo selecciona sus **3 preguntas más poderosas** y descarta las preguntas que sean interesantes pero no accionables.

Checklist de selección:

- ¿La pregunta puede cambiar una decisión?
- ¿La pregunta puede responderse parcialmente con los datos disponibles?
- ¿La pregunta evita asumir una causa antes de verla?
- ¿La pregunta conecta con impacto de negocio o experiencia de asociado/cliente?
