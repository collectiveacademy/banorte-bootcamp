# Bloque 4: Análisis asistido por IA

**Horario:** 2:00 pm - 3:00 pm

### Objetivo

Usar IA para analizar evidencia contra hipótesis, no para producir insights genéricos.

### Prompt maestro 3: analista de hipótesis

```text
Actúa como un analista senior de estrategia, datos y operaciones.

Vamos a analizar los datos con base en hipótesis, no buscando conclusiones genéricas.

<problema_definido>
[Pegar problema definido]
</problema_definido>

<hipotesis>
1. [Hipótesis principal]
2. [Hipótesis alternativa]
</hipotesis>

<datos>
[Pegar el mismo set de datos del caso usado en los prompts anteriores.
Si el dataset es muy grande, pegar una muestra representativa y/o el resumen de hallazgos generado hasta ahora.]
</datos>

Para cada hipótesis, indica:
1. Evidencia que la apoya.
2. Evidencia que la contradice.
3. Patrones relevantes.
4. Nivel de confianza: alto, medio o bajo.
5. Qué dato adicional necesitaríamos.
6. Qué conclusión sería prematura.
7. Qué implicación tendría para la decisión.

Reglas:
- No inventes datos.
- Separa evidencia de interpretación.
- Si el dataset no permite responder algo, dilo explícitamente.
- No confundas correlación con causalidad.
```

### Actividad

Los equipos revisan el análisis y marcan cada hallazgo como:

- **Evidencia fuerte:** aparece en datos claros o patrones repetidos.
- **Evidencia débil:** podría ser útil, pero requiere más validación.
- **Interpretación:** explicación plausible, pero no comprobada.
- **Ruido:** interesante pero no accionable.

### Output del bloque

Un mini mapa de decisión:

```text
Hipótesis más probable:
Evidencia principal:
Nivel de confianza:
Dato que falta:
Decisión que sí podemos tomar:
Decisión que todavía no deberíamos tomar:
```
