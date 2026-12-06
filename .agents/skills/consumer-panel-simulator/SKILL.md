---
name: consumer-panel-simulator
description: Simula un panel realista de 100 consumidores para probar una idea de negocio en 4 fases: decisión inicial (COMPRA o PASA), sensibilidad a 3 precios, resolución de objeciones por impacto y perfil ganador con 3 anuncios testados en 20 compradores nuevos. Úsala cuando el usuario pida probar una idea con un panel de clientes, simular compradores, testear precios o validar objeciones y copys.
---

# Simulador de Panel de 100 Consumidores

Esta skill convierte una idea de negocio en una auditoría simulada en 4 pasos secuenciales (panel de 100 compradores sintéticos, test de 3 precios, matriz de objeciones y test A/B/C de anuncios sobre 20 compradores nuevos).

## Cuándo usarla

- El usuario quiere «probar una idea con 100 consumidores», simular reacciones de compradores, validar precio o detectar objeciones antes de lanzar.
- Complementa a `startup-competitors`, `competitor-mapper` o `startup-validator`: **esta skill simula demanda y fricción de compra**, pero **no sustituye** a la búsqueda real para comprobar si el producto ya existe en el mercado.

## Reglas de rigor (obligatorias)

1. **Separar simulación de datos reales:** Toda reacción, tasa de conversión e ingreso calculado en este flujo es una **simulación sintética basada en supuestos**, nunca evidencia real de mercado. Indícalo explícitamente y marca cualquier dato supuesto (por ejemplo, precios de anclaje o presupuestos).
2. **Cero complacencia:** No crees un panel de «fans». Incluye escépticos, personas con presupuesto ajustado, usuarios satisfechos con su alternativa actual (competidor, hoja de cálculo o no hacer nada), compradores B2B con fricción de aprobación y gente sin urgencia. Si la idea parece débil o indiferenciada, dilo sin rodeos.
3. **Consistencia estricta de conteos e IDs:**
   - Asigna IDs `C001` a `C100` en el Paso 1.
   - Mantén exactamente esos mismos 100 IDs y perfiles en el Paso 2 y el Paso 3.
   - Comprueba que `COMPRAN + PASAN = 100`, que los grupos del Paso 3 suman exactamente el total de `PASAN` del precio analizado y que ningún comprador desaparece ni cambia de perfil en silencio.
4. **Control de ejecución:** Puedes ejecutar los 4 pasos seguidos si el usuario aporta toda la ficha inicial y pide el análisis completo, o detenerte al final de cada paso si el usuario prefiere ajustar el precio, el mensaje o la oferta antes de continuar.

## Datos de entrada

Antes de empezar el Paso 1, verifica que dispones de:

- **Idea:** qué vendes exactamente y qué problema resuelve.
- **Precio:** importe y modalidad (pago único, mensual, anual, por uso).
- **Cliente ideal supuesto:** para quién cree el usuario que es.
- **Mercado y canal:** país/ciudad, idioma y canal de venta (online, tienda, B2B directo, etc.).

Si falta alguno de estos cuatro datos, pídelo brevemente antes de simular. Si faltan los precios bajo y alto para el Paso 2, propón dos variantes coherentes y márcalas como `[Suposición]`.

Opcional: si el usuario pregunta también si «ya existe algo parecido», ejecuta primero una búsqueda real de competidores (`startup-competitors` o `competitor-mapper`) para incorporar alternativas reales en la mente de los consumidores simulados.

---

## Paso 1: Panel de 100 consumidores

1. **Diseña 100 compradores distintos y realistas (`C001`–`C100`)** que podrían cruzarse con el producto en el canal indicado.
   - Campos por comprador: `ID`, `Nombre`, `Edad`, `Profesión`, `Presupuesto mensual para esta categoría`, `Hábitos de compra relevantes`, `Segmento/arquetipo` y `Motivo más probable para decir que no`.
   - Cuota mínima de diversidad (orientativa para evitar sesgo optimista):
     - ~20 % escépticos o desconfiados por malas experiencias previas.
     - ~20 % con presupuesto muy ajustado para la categoría.
     - ~25 % que ya usan una alternativa (competidor, solución gratis o hábito actual).
     - ~15 % compradores profesionales/empresa o con decisor adicional (cuando aplique al producto, o compradores muy exigentes con retorno/tiempo).
     - ~20 % encaje potencial alto o temprano.
2. **Mensaje único de estímulo:** Redacta el mensaje corto exacto (tipo anuncio o ficha breve) que ven por igual los 100 compradores. Muéstralo explícitamente antes de la tabla.
3. **Decisión individual:** Para cada uno de los 100 (`C001`–`C100`), decide `COMPRA` o `PASA` con una frase en primera persona coherente con su perfil, edad y registro lingüístico.
4. **Tabla completa de los 100:** Presenta la tabla íntegra con columnas:
   `| ID | Nombre | Perfil (edad, profesión, presupuesto, hábito/alternativa) | Decisión | Frase |`
   *(No resumas ni recortes filas: deben aparecer las 100).*
5. **Resumen crítico:**
   - Conteo exacto: `X compran / Y pasan` (y porcentaje).
   - **3 motivos principales para pasar** con el número exacto de personas en cada uno.
   - **Grupo concreto que más compra** y por qué convierte mejor que el resto.
   - **Cambios recomendados** en producto, mensaje o precio para convencer a los que dudan, señalando qué suposiciones sostienen el análisis.

---

## Paso 2: Test de 3 precios con los mismos 100

Evalúa tres tramos de precio sobre los mismos `C001`–`C100`:
- **Precio bajo**
- **Precio base (el del usuario)**
- **Precio alto**

Para cada precio:
1. Indica cuántos compran (`N / 100`) y la lista exacta de **quiénes se caen** (`ID + motivo breve`) y **quiénes se suman** (`ID + motivo breve`) respecto al tramo anterior (considerando tanto límite de presupuesto como percepción de valor/desconfianza si es «demasiado barato»).
2. Calcula los **ingresos brutos simulados**: `compradores × precio` (especificando si es pago único o MRR).
3. Presenta una tabla comparativa de los 3 tramos (`Precio`, `Compradores`, `Conversión simulada`, `Ingresos simulados`, `Quién gana/pierde`).
4. **Recomendación:** Elige un precio recomendado y explica claramente **qué pierdes con cada una de las tres alternativas** (margen, volumen, percepción de marca, coste de soporte o churn).

---

## Paso 3: Mapa de objeciones y cambios de oferta

Toma **exclusivamente** a los compradores que dijeron `PASA` en el precio de referencia (base o recomendado; indica explícitamente cuál estás usando).

1. Agrúpalos por motivo raíz de rechazo (verifica que la suma de personas de todos los grupos coincide con el total de `PASA`).
2. Para cada grupo, detalla:
   - **Objeción con sus palabras** (cita representativa).
   - **Cambio concreto** en producto, precio u oferta que la resolvería (garantía de devolución, prueba gratuita, versión reducida, pago fraccionado, plantilla/onboarding incluido, etc.).
   - **Recuperación estimada:** cuántos de ese grupo pasarían a `COMPRA` con ese cambio (`k de m`, indicando qué IDs cambian y por qué otros siguen en `PASA`).
3. **Ordena la tabla de mayor a menor impacto** (compradores recuperados). Indica al final la conversión total simulada si se aplicaran los cambios prioritarios y si algún cambio compromete el margen.

---

## Paso 4: Perfil ganador, canales y test de 3 anuncios en 20 compradores nuevos

Céntrate en el **grupo concreto que más compró** en los pasos anteriores:

1. **Perfil en 5 líneas:** exactamente 5 líneas claras y accionables (quién es, qué le duele hoy, qué ha probado, qué valora para decidir y qué le frena).
2. **Dónde encontrarlo:** redes sociales y cuentas/formatos concretos, comunidades o sitios web donde pasa tiempo, y búsquedas literales que haría en Google.
3. **3 versiones de anuncio corto para Instagram:**
   - Escritos en la variante lingüística del mercado objetivo (por defecto, **castellano de España** si el canal es España).
   - Cada anuncio debe atacar un ángulo distinto (por ejemplo: A = dolor/fricción actual, B = resultado concreto + ahorro de tiempo/dinero, C = prueba sin riesgo / contraste frente a la alternativa).
   - Incluye gancho inicial, cuerpo breve y llamada a la acción.
4. **Test en 20 compradores nuevos (`N01`–`N20`):**
   - Crea **20 compradores nuevos** pertenecientes al perfil ganador (con variaciones realistas de edad, contexto y nivel de escepticismo).
   - Enséñales los 3 anuncios (A, B, C) y registra para cada uno cuál elegiría (`A`, `B`, `C` o `Ninguno`) y una breve razón en primera persona.
   - Concluye con el conteo exacto, **qué anuncio funciona mejor y por qué**, y qué ajuste harías al ganador antes de invertir presupuesto real.

---

## Escala opcional y uso dentro de CareerKit

- **Mayor independencia estadística (opcional):** Si el usuario pide evitar el sesgo de simular 100 respuestas en un único contexto, se puede orquestar en lotes independientes (por ejemplo, 5 o 10 cohortes de 10–20 compradores mediante subagentes o `run-workflow`) y agregar los resultados al final.
- **Registro en CareerKit (opcional):** Si se ejecuta en el proyecto CareerKit y el usuario autoriza guardar el análisis de esa idea en `private-data/ideas.json`, estructura el resumen en bloques (`text`, `metrics`, `table`, `bar-chart`), añade `confidence` moderada/baja por tratarse de simulación sintética y valida el archivo contra `schemas/ideas.schema.json`. No mezcles datos personales de `profile.json` salvo autorización expresa.
