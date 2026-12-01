---
title: "Metabolic Intelligence: cómputo nativo de presupuesto desde la etiqueta hasta el campus"
deck: "Inteligencia computacional diseñada para ejecutarse dentro de un presupuesto fijo de energía, medida sobre una etiqueta sensora de cadena de frío y modelada para un centro de datos seguidor de la red eléctrica, con cada cifra etiquetada según cómo se obtuvo."
lang: "es"
source: "mei"
complete: true
---

<div id="metabolic-intelligence-budget-native-compute-from-tag-to-campus" class="anchor-alias" aria-hidden="true"></div>

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Metabolic Intelligence (inteligencia metabólica), abreviada MEI, es la inteligencia computacional diseñada para ejecutarse dentro de un presupuesto fijo de energía. Este documento la define, presenta resultados de verificación mediante emulador, hojas de datos y diseño asistido por computadora (CAD) para una etiqueta sensora de cadena de frío, e informa de una prueba a nivel de protocolo de un centro de datos que obedece límites de potencia de la red eléctrica. Cada cifra lleva el método con el que fue obtenida.

**En palabras sencillas**

1. Se asigna a una computadora un presupuesto fijo de energía y se diseña para que ofrezca la mejor respuesta posible dentro de ese presupuesto.
2. Una diminuta etiqueta sensora que comprueba la frescura de los alimentos puede funcionar entonces durante unos ocho años con una pila de botón a temperatura ambiente y, ante la caída de tensión propia de la cadena de frío, una compuerta firmada de presupuesto rechaza las balizas de radio rutinarias para que las alertas críticas de seguridad sigan pasando.
3. Un centro de datos puede recortar su consumo eléctrico cuando la red lo solicita, pausando o reduciendo el trabajo sin entregar respuestas erróneas.

<div id="1-introduction" class="anchor-alias" aria-hidden="true"></div>

## 1. Introducción

Un sistema informático suele tratar la energía como un coste reportado después del trabajo. Aquí la energía es una condición declarada antes del trabajo: un presupuesto $B$, en julios (J) para una tarea o en vatios (W) para una carga sostenida. La cuestión de diseño es qué respuestas pueden obtenerse dentro de $B$, y cómo obtenerlas con la menor energía.

Tres resultados consolidados fijan el marco.

- **Landauer (1961).** Borrar un bit a temperatura $T$ disipa al menos $k_B T \ln 2$, con $k_B = 1.380649 \times 10^{-23}$ J/K. A $T = 300$ K esto equivale a $2.87 \times 10^{-21}$ J.
- **Horowitz (2014).** Las operaciones CMOS prácticas cuestan muchos órdenes de magnitud más: alrededor de 0,9 pJ para una suma en punto flotante de 32 bits y alrededor de 640 pJ para una lectura de DRAM de 32 bits a 45 nm. El movimiento de datos, y no la aritmética, es lo que domina.
- **Howard (1966).** El valor de la información (VoI) de una observación es la ganancia esperada en el rendimiento de una decisión por realizarla antes de decidir, menos su coste. Una observación con VoI ≤ 0 no merece realizarse.

En conjunto, estos resultados indican que la energía por respuesta tiene un suelo físico muy por debajo de la práctica actual, que la mayor parte de la brecha corresponde al movimiento de datos y que una observación o un cálculo solo vale sus julios cuando puede cambiar una decisión.

El documento estudia dos escalas.

| Escala | Unidad de presupuesto | Controles | Resultado medido |
|---|---|---|---|
| Etiqueta sensora | µW sostenidos; nJ a mJ por evento | Ciclo de trabajo del calentador, reposo del MCU, salida temprana del clasificador, compuerta de presupuesto de radio en dos fases | Vida útil de la batería; precisión bajo aprendizaje secuencial; supervivencia de alertas en cadena de frío |
| Centro de datos (100 MW, limitado por red) | Tope de importación en MW | Pausa, velocidad, elección de modelo, esfuerzo, batería, deslastrado de carga | Minutos por encima del tope; proporción de solicitudes interactivas atendidas |

<div id="2-definitions" class="anchor-alias" aria-hidden="true"></div>

## 2. Definiciones

| Término | Definición |
|---|---|
| Presupuesto $B$ | La energía (J) o la potencia (W) disponible para una tarea o un emplazamiento, fijada antes del trabajo. |
| Utilidad $U(a)$ | Una puntuación declarada de la respuesta $a$: precisión, una prueba de completitud o una solicitud atendida. |
| Predicado de completitud $C(z)$ | Una prueba escrita que proyecta un estado de tarea $z$ sobre 0 o 1. La tarea está completa cuando $C(z) = 1$. |
| Mecanismo de obtención $m$ | Cómo se adquiere una entrada para una decisión: Búsqueda en tabla (*Lookup*, leer un valor almacenado), Fórmula (*Formula*, evaluar una forma cerrada), Resolvedor (*Solver*, ejecutar una búsqueda u optimizador), Modelo (*Model*, ejecutar un modelo aprendido), Conjetura (*Guess*, usar una distribución a priori). |
| Clasificador de unión | Una unidad de reconocimiento con un sitio de unión (una plantilla sobre características de entrada), una abundancia (un peso aprendido), un conmutador de contexto que controla qué unidades están activas, un exponente de Hill para respuesta cooperativa y un coste contabilizado por comprobación de unión. Las tablas emplean la etiqueta abreviada "enzima". Una variante a nivel de bits no emplea multiplicaciones. |
| Planificación metabólica | Un ciclo de trabajo de sensado y calentamiento que cumple un objetivo de monitorización con la potencia media mínima. |
| Servicio seguidor de la red | Un programa de control que recibe señales de la red eléctrica y aplica controles ordenados para que la importación del emplazamiento permanezca bajo el tope. |

**Clases de evidencia.** Cada cifra de este documento lleva una de estas etiquetas.

| Etiqueta | Significado | Lo que puede respaldar |
|---|---|---|
| protocolo real | Mensajes intercambiados con un servidor o intermediario real | Interoperabilidad, no vatios |
| medido en emulador | Recuentos de instrucciones del binario compilado ejecutado bajo un emulador | Coste relativo, no julios de placa |
| hoja de datos | Tablas eléctricas del fabricante | Entradas para un modelo de planificación |
| verificado en CAD (`cad-verified`) | Automatización programática de diseño electrónico, comprobación de reglas de diseño, geometría sólida y simulación electrotérmica | Preparación para fabricación y reducción de capacidad modelada, no `measured_j` de banco |
| contador del anfitrión (`reported_j`) | Incremento del registro de energía del encapsulado (Linux Running Average Power Limit, RAPL) en la estación de compilación CAD | Reporte del cómputo anfitrión de la canalización de compilación, no julios de la placa de la etiqueta |
| modelo de núcleos medidos | Rendimiento de núcleos de GPU medidos combinado con potencia publicada | Estimaciones de energía por respuesta con bandas |
| consultado | Medianas publicadas (por ejemplo, tokens servidos por segundo) | Líneas base |
| cálculo | Álgebra a partir de entradas declaradas | Consecuencias de las entradas |
| modelo de planta | Un simulador del comportamiento eléctrico y térmico del emplazamiento | Comparaciones de escenarios bajo supuestos declarados |

Ninguna cifra de este documento procede de la lectura de un medidor externo de energía sobre una etiqueta fabricada o un bastidor de GPU. El indicador de página `board_metered` es falso (`false`), y `measured_j` permanece ausente (`null`) en todo el texto.

<div id="3-the-obtain-cost-jmq" class="anchor-alias" aria-hidden="true"></div>

## 3. El coste de obtención $J(m \mid q)$

Una decisión $y$ depende de una magnitud de entrada $q$. El mecanismo $m$ obtiene $q$ con energía $E_m$ (J), una desviación estándar $\sigma_m$ en unidades relativas, una tasa de obsolescencia $\kappa_q$ (varianza relativa por segundo) y una antigüedad $t$ (s). Sea $S_q = \partial \ln y / \partial \ln q$ la elasticidad de la decisión respecto de la entrada, y sea $\lambda$ (J) la energía en juego en la decisión. Hasta segundo orden, la pérdida esperada derivada de un error de entrada con varianza relativa $v$ es $\tfrac{1}{2}\lambda S_q^2 v$. El coste de obtención es la energía más esa pérdida:

$$
J(m \mid q) = E_m + \tfrac{1}{2}\,\lambda\, S_q^2\, \mathrm{var}_m(t), \qquad \mathrm{var}_m(t) = (\sigma_m^2 + \kappa_q t)\,(1 + 3 p_m),
$$

y el mecanismo elegido es $m^* = \arg\min_m J(m \mid q)$. El factor $(1 + 3p_m)$ infla la varianza según la probabilidad $p_m$ de que el mecanismo se aplique fuera de su rango de validez; el coeficiente 3 es una elección de modelado, declarada como tal. $S_q$ se calcula por diferencias centrales sobre la función de decisión, no se presupone.

**Lema A (dominancia).** Si $m_1$ y $m_2$ obtienen el mismo $q$ con $E_{m_1} < E_{m_2}$ y $\mathrm{var}_{m_1} \le \mathrm{var}_{m_2}$, entonces $J(m_1 \mid q) < J(m_2 \mid q)$ para todo $\lambda, S_q \ge 0$. *Demostración:* ambos términos son débilmente menores para $m_1$ y el primero lo es estrictamente. Por tanto, una búsqueda en tabla supera a un cálculo del mismo valor, y una forma cerrada supera a un modelo aprendido del mismo valor.

**Lema B (precisión que conviene adquirir).** Al igualar el término de pérdida a un sobrecoste tolerado $\varepsilon$ (J) se obtiene $\tfrac{1}{2}\lambda S_q^2 \sigma^2 = \varepsilon$, de donde $\sigma^* = \sqrt{2\varepsilon / (\lambda S_q^2)}$. Una precisión más fina que $\sigma^*$ consume energía sin reducir la pérdida por debajo de $\varepsilon$.

**Lema C (intervalo de refresco).** Con obsolescencia únicamente, la pérdida crece como $\tfrac{1}{2}\lambda S_q^2 \kappa_q t$ (J). Refrescar cuando esa pérdida iguala el coste $E$ de una nueva lectura da $t^* = 2E / (\lambda S_q^2 \kappa_q)$ (s). El intervalo de muestreo de un sensor y el tiempo de vida de una caché son la misma magnitud con distinto $\lambda$.

El estimador de $J$ debe ser él mismo económico: se evalúa mediante Búsqueda en tabla o Fórmula con un tope fijo de energía y, cuando se alcanza dicho tope, se emplea el mecanismo predeterminado.

<div id="4-sensor-tag" class="anchor-alias" aria-hidden="true"></div>

## 4. Etiqueta sensora

<div id="41-classifier-cost" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Coste del clasificador

Recuentos de instrucciones por decisión en un Arm Cortex-M4 con 12 características de entrada (medido en emulador):

| Clasificador | Instrucciones por decisión |
|---|---|
| Clasificadores de unión con índice de familias y salida temprana | 1.723 |
| Perceptrón multicapa (MLP) en int8 | 2.451 |
| Clasificadores de unión, primera versión sin salida temprana | 6.948 |

**Energía por decisión (cálculo).** La hoja de datos del STM32U3 indica 15,5 µA/MHz a 3,3 V, de modo que un ciclo de reloj cuesta $15.5 \times 10^{-6}\,\text{A} \times 3.3\,\text{V} / 10^6\,\text{Hz} = 51$ pJ. Con aproximadamente una instrucción por ciclo, 1.723 instrucciones cuestan alrededor de $1{,}800 \times 51\,\text{pJ} \approx 92$ nJ.

<div id="42-accuracy" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Precisión

| Prueba | Resultado | Evidencia |
|---|---|---|
| Mismas características simuladas, 3 semillas | Clasificadores de unión 82,9 / 86,9 / 88,7 %; MLP 82,2 / 78,0 / 87,4 % | Protocolo real sobre características simuladas |
| Vida tardía (días 90 a 180) con características invariantes a la deriva | LDA 94,9 %, MLP 93,4 %, clasificadores de unión 90,0 % (80,8 % sin estas características), máquina de Tsetlin 89,1 % | Simulación |
| SmellNet, 50 alimentos aprendidos en 5 grupos, sin revisitar grupos anteriores | Clasificadores de unión 77,7 %; MLP sin repetición ni regularización 18,4 % | Conjunto de datos público |
| SmellNet entre distintos días | MLP 85,5 %; clasificadores de unión 79,8 % (igual en Cortex-M4) | Conjunto de datos público |

El 18,4 % del MLP representa el suelo de olvido catastrófico, no una línea base de aprendizaje continuo. La comparación equitativa ejecuta consolidación elástica de pesos (Kirkpatrick et al., 2017), repetición de experiencias con un búfer pequeño (Rolnick et al., 2019) e iCaRL (Rebuffi et al., 2017) bajo el mismo presupuesto de memoria y energía, puntuados por precisión retenida y energía por inferencia según las reglas de MLPerf Tiny (Banbury et al., 2021). Esa comparación está especificada pero aún no se ha ejecutado. En SmellNet entre días el MLP es más preciso. Las características invariantes a la deriva añaden entre 9 y 11 puntos de precisión en vida tardía a los clasificadores de unión, a los clasificadores de unión a nivel de bits y a las máquinas de Tsetlin. Internamente se utilizó un conjunto de datos de deterioro de carne de pollo (Anwar y Anwar, 2025); carece de licencia de publicación, por lo que aquí no aparece ningún resultado derivado de él.

<div id="43-power-budget-and-battery-life" class="anchor-alias" aria-hidden="true"></div>

### 4.3 Presupuesto de potencia y vida útil de la batería

Una lectura de un sensor de gas de óxido metálico cuesta entre 0,5 y 27 mJ según el componente (hojas de datos). La planificación realiza unas 9,6 lecturas al día.

| Término | Potencia media | Evidencia |
|---|---|---|
| Calentador (Bosch BME690) | 3,0 µW | Hoja de datos y modelo de planificación |
| Reposo del MCU (ST STM32U3) | 6,9 µW | Hoja de datos |
| Total | 9,9 µW | Suma |
| La misma etiqueta con reposo en Nordic nRF54L15 | 5,1 µW | Hoja de datos |

**Comprobación del término del calentador.** $3.0\,\mu\text{W} \times 86{,}400\,\text{s/day} / 9.6\,\text{readings/day} = 27$ mJ por lectura, el extremo superior del rango de la hoja de datos. La clasificación a 92 nJ × 9,6 al día promedia $1.0 \times 10^{-11}$ W, despreciable. Con esta planificación, la corriente de reposo, y no el calentamiento ni la clasificación, es el término mayor, por lo que el MCU se elige en función de su corriente de reposo.

**Vida útil de la batería (cálculo).** Una celda CR2032 almacena unos 235 mAh hasta 2,0 V a 21 °C y 3,0 V nominales (hoja de datos de Energizer), esto es, $0.235\,\text{A·h} \times 3600\,\text{s/h} \times 3.0\,\text{V} = 2.54$ kJ. La etiqueta consume $9.9 \times 10^{-6}\,\text{W} \times 3.156 \times 10^7\,\text{s/yr} = 312$ J al año, por lo que la vida útil es de $2540 / 312 = 8.1$ años sin autodescarga y de unos 7,5 años con un 1 % anual de autodescarga. Las pilas de botón de litio entregan menos capacidad por debajo de 21 °C; la Sección 4.4 modela esa caída electrotérmica de tensión a $-20\text{ °C}$, $+4\text{ °C}$ y $+25\text{ °C}$ y condiciona las transmisiones de radio frente a ella, mientras que la descarga física en banco a temperatura de cadena de frío sigue siendo una medición pendiente. El promedio de 3,0 µW del calentador implica un ciclo de trabajo muy bajo para un sensor que consume milivatios cuando está encendido. Determinar si la respuesta de sensado se mantiene con ese ciclo de trabajo es también una medición pendiente.

<div id="44-reference-hardware-cold-chain-derating-and-cryptographic-budget-receipts" class="anchor-alias" aria-hidden="true"></div>

### 4.4 Hardware de referencia, reducción de capacidad en cadena de frío y recibos criptográficos de presupuesto

Para verificar que la arquitectura de la etiqueta cierra eléctrica y mecánicamente, así como ante el aumento de impedancia de la pila de botón a baja temperatura, este estudio genera programáticamente un paquete abierto de referencia (`MEI-JCP-Tag-v1`) mediante `openie-cad` (`cad-eda`, `cad-router`, `cad-kernel`, `cad-sim`, `cad-mfg`, `cad-interop` y `cad-joules`) emparejado con el Joule Context Protocol (`JCP`, borrador de especificación `JCR-1`) y el retículo de procedencia System-and-Task-Boundary Input/Output (`SATB-IO`) (`jcp-satb-cad-spine`). La placa es un paquete exportado de fabricación, aún no ensamblado físicamente en banco (`board_metered: false`, `measured_j: null`).

![Diseño de PCB enrutado de 2 capas de MEI-JCP-Tag-v1](/figures/mei/mei-jcp-tag-pcb.svg)

**Placa de circuito impreso (PCB) de 2 capas y carcasa 3D (`cad-verified`).** La placa `MEI-JCP-Tag-v1` mide $32.0\text{ mm} \times 24.0\text{ mm}$ sobre FR-4 de 1,6 mm y 2 capas (pistas de señal de `0.18 mm`, vías pasantes metalizadas de `0.30 mm / 0.56 mm`). Diez componentes materializan el bucle de sensado, contabilidad en línea del riel y almacenamiento de recibos encadenados por hash:

1. `U1` (`STM32WBA52CGU`): microcontrolador de consumo ultrabajo y compuerta de radio Bluetooth Low Energy de largo alcance en `F.Cu`.
2. `U2` (`INA238AIDR`) + `R_SHUNT` (`100 mΩ`, `0.1%`, `25 ppm/°C`): monitor de derivación de 16 bits por circuito interintegrado (`I2C`) sobre la alimentación directa de la `CR2032` (`VBAT_RAW` a `VDD_SYS`) con pin de alerta por hardware `JCP_ALERT`.
3. `U3` (`MB85RS256B`): memoria ferroeléctrica de acceso aleatorio (`FRAM`) de 256 kilobits por interfaz periférica serie (`SPI`) que almacena el anillo de recibos `JCR-1` encadenados por hash frente a caídas de tensión.
4. `RT1` + `R_BIAS` (divisor con termistor de coeficiente térmico negativo, `NTC`, de `10 kΩ`), `C1` (`100 nF`), `C2` (`1 µF`), `J1` (conector de 5 pines para depuración por cable serie y volcado de recibos por transmisor-receptor asíncrono universal) y `BT1` (portapilas `Keystone 3034` para `CR2032` en `B.Cu`).

`cad-router` descompone las 14 redes en 32 conexiones de Steiner y enruta el 100,0 % (`135` segmentos de cobre que suman `280.23 mm`, `14` vías). La comprobación de reglas de diseño (`DRC`) y la certificación de `cad-eda` se superan con **0 errores y 0 advertencias (`CERTIFIED`)**, verificadas de ida y vuelta mediante importación y exportación `.kicad_pcb` junto con archivos Gerber RS-274X, Excellon `.drl`, lista de materiales (`bom.csv`) y posicionamiento de componentes (`cpl.csv`). En `cad-kernel`, la carcasa ventilada de encaje a presión (cuerpo principal de `36.0 mm × 28.0 mm × 7.5 mm`, longitud total en X de `41.5 mm` con orejeta de sujeción de `Ø4.0 mm`, ranura de flujo convectivo sobre `RT1` y cuatro separadores internos) se evalúa como un sólido cerrado de representación de contorno (`B-Rep`) orientado hacia afuera con volumen de `2,702.12 mm³` (`2.837 g` en acrilonitrilo butadieno estireno, `ABS`), exportado a `STEP` ISO-10303 (`174,694 B`) y `STL` binario (`852` triángulos).

**Electroquímica de la `CR2032` en cadena de frío y compuerta `JCP` de dos fases en `10,000` despertares (`cad-verified`, `est_j`).** La evaluación de `cad-sim::battery` sobre un modelo calibrado de `CR2032` (`3.0 V`, `225 mAh` = `2,430 J` nominales, $R_{\text{int}}(50\%\text{ SOC}, 25\text{ °C}) = 12.0\ \Omega$, exponente de Peukert $1.12$) cuantifica por qué fallan las etiquetas de cadena de frío cuando las ráfagas rutinarias de radio carecen de presupuesto:

| $T$ ambiente | $R_{\text{int}}$ al 50 % de SOC (`cad-sim`) | Tensión en bornes con TX de 12 mA (50 % de SOC) | Energía utilizable hasta 2,00 V a 12 mA (`est_j`) | Balizas rutinarias en `10,000` despertares (`permitidas / rechazadas`) | Alertas críticas de seguridad (`permitidas / intentos`) | Recibos `JCR-1` verificados |
|---|---|---|---|---|---|---|
| $+25\text{ °C}$ | $12.00\ \Omega$ | $2.669\text{ V}$ (caída de $144.0\text{ mV}$) | $2{,}193.12\text{ J}$ ($90.25\%$) | $500 / 0$ | $40 / 40$ ($100.0\%$) | $1{,}080$ |
| $+4\text{ °C}$ | $25.72\ \Omega$ | $2.504\text{ V}$ (caída de $308.7\text{ mV}$) | $2{,}059.23\text{ J}$ ($84.74\%$) | $430 / 70$ | $40 / 40$ ($100.0\%$) | $1{,}010$ |
| $-20\text{ °C}$ | $71.78\ \Omega$ | $1.951\text{ V}$ (caída de $861.3\text{ mV}$) | $0.00\text{ J}$ (pulso sin búfer $< 2.00\text{ V}$) | $10 / 490$ | $40 / 40$ ($100.0\%$) | $590$ |

A $-20\text{ °C}$, el crecimiento de impedancia de Arrhenius multiplica casi por seis $R_{\text{int}}$ ($71.78\ \Omega$ al 50 % de estado de carga), hundiendo una ráfaga de radio sin búfer de $12\text{ mA}$ hasta $1.951\text{ V}$ (por debajo del umbral de caída de tensión de $2.00\text{ V}$). Fragmentar la concesión de misión mediante `jcp_grant::shard` en una concesión hija atenuada para balizas rutinarias y una concesión hija aislada de $35\text{ mJ}$ para excursiones de seguridad, aplicada antes de cada transmisión mediante `jcp_runtime::Runtime::hold_chained` y liquidada después mediante `settle_chained`, rechaza de forma determinista $490$ de las $500$ balizas rutinarias no esenciales bajo la reducción de capacidad a $-20\text{ °C}$, al tiempo que preserva **40 de 40 (100,0 %)** alertas críticas de seguridad por excursión térmica a lo largo de los $10{,}000$ despertares. Cada ejecución supera la verificación Ed25519 `COSE_Sign1` (`jcp_receipt::verify_log`) y la reconstrucción del libro mayor ante fallos (`jcp_receipt::replay_ledger`).

![Retículo unificado de procedencia y columna vertebral de recibos de SATB-IO, openie-cad y JCP JCR-1](/figures/mei/jcp-satb-cad-spine.svg)

**Semirretículo de ínfimo de procedencia y contabilidad de la canalización de compilación (`reported_j` frente a `est_j`).** A lo largo de las 7 etapas de compilación de `openie-cad` en una estación Linux de 32 núcleos (`6.93 s` de tiempo real), `jcp-satb-cad-spine` impone un semirretículo monótono de ínfimo sobre `280 × 280 = 78,400` pares probados `(frontera SATB × atribución × mecanismo)` (`0` promociones silenciosas de procedencia o cobertura de riel), el Falsador 6 de `SATB` (una deriva de línea base en reposo anterior/posterior `> 5.00%` omite `satb_derived_marginal_uj` del núcleo firmado en representación binaria concisa de objetos canónica y determinista, `det-CBOR`, conservando `satb_raw_counter_uj`) y el Paso 7 de `SATB` (`|sum(phases) - window| <= 1 µJ`, residuo observado `0 µJ`). El `RAPL` del anfitrión Linux (`package-0`) registró `380.20 J` (`reported_j`, `HwShunt` `Partial` opaco del fabricante) junto a `242.07 J` de `est_j` analítico (`45.15 J` de estimación material incorporada de FR-4 + ABS, `14.50 J` de estimación por lote de montaje superficial y `182.42 J` de estimación analítica de cómputo), sellados en `8` recibos `JCR-1` verificados (`head = d5b3827b...01b2cd`), mientras que el `measured_j` de la etiqueta física permanece en `null`.

<div id="5-data-center-energy-per-answer" class="anchor-alias" aria-hidden="true"></div>

## 5. Energía por respuesta en el centro de datos

**Método.** Energía por respuesta (Wh) = tokens de salida × potencia por GPU (kW) ÷ tokens de salida por segundo por GPU ÷ 3600. El rendimiento procede de NVIDIA AI Configurator 0.12.0 (núcleos de GPU medidos, SGLang, NVFP4). La potencia por GPU es el rendimiento publicado por chip dividido entre el rendimiento publicado por MW (InferenceX): GB300 2,12 kW, B300 1,90 kW, B200 1,71 kW, Vera Rubin 3,30 kW, MI355X 2,09 kW. Las velocidades servidas por usuario son medianas de Artificial Analysis: DeepSeek V4 Pro 79 tokens/s, V4 Flash 125, Qwen3-VL 48,5.

| Carga de trabajo (GB300) | Energía por respuesta | Evidencia |
|---|---|---|
| Chat, DeepSeek V4 Pro (2k tokens de entrada, 500 de salida) | 0,32 Wh a 50 tokens/s/usuario; 0,92 a 79; 4,57 a 159 | Modelo de núcleos medidos |
| Lo mismo, estimación fusionada | 0,20 Wh (percentiles 10 a 90: 0,04 a 0,68) | Modelo y consultado |
| Chat, V4 Flash | 49 mWh a 50 tokens/s/usuario; 180 mWh a 159 | Modelo de núcleos medidos |
| Turno de agente, V4 Flash (32k de entrada, 28k en caché, 1k de salida) | 0,16 Wh a 96 tokens/s/usuario | Modelo de núcleos medidos |
| Clip de vídeo, 8 s a 720p (Wan 2.2) | 390 Wh | Modelo |

La energía por respuesta aumenta de forma pronunciada con la velocidad por usuario porque una mayor velocidad por usuario reduce el tamaño de lote que atiende cada GPU. Ajustar la velocidad de emisión a la velocidad de lectura humana eleva el trabajo por MW en una estimación de 1,92× en GB300 (banda de 1,19 a 2,93) y de 2,0× en Vera Rubin (banda de 1,2 a 3,4). Enrutar la mayor parte del chat al modelo más pequeño junto con el ajuste de velocidad arroja una estimación de 2,3 a 4,4×. La decodificación especulativa con una longitud de aceptación modelada de 2,8 reduce la energía por token de salida en torno a 1,55×, tras lo cual el ajuste de velocidad añade solo entre 1,4 y 1,8×. Se trata de estimaciones con bandas; la medición que más las estrecharía es un día de energía medida en un conjunto de GPU.

<div id="6-grid-following-data-center" class="anchor-alias" aria-hidden="true"></div>

## 6. Centro de datos seguidor de la red eléctrica

<div id="61-controls-and-their-order" class="anchor-alias" aria-hidden="true"></div>

### 6.1 Controles y su orden

Cuando la red eléctrica solicita un recorte, se actúa sobre el trabajo diferible en un orden fijo: pausar el trabajo diferible, reducir la velocidad por usuario, enrutar hacia un modelo más pequeño, disminuir el esfuerzo de razonamiento, descargar la batería y deslastrar carga. El trabajo interactivo y certificado se ejecuta hasta completarse o recibe un rechazo; no se degrada. Un contrato declara invariantes (por ejemplo `never_lower_precision`, `max_deferral`), y el deslastrado se emplea únicamente fuera de ellos. Enrutar a un modelo más pequeño cambia qué modelo responde al trabajo diferible; no se presupone exento de pérdida de calidad (V4 Flash queda unos 1,5 puntos por detrás de V4 Pro en GPQA).

<div id="62-system" class="anchor-alias" aria-hidden="true"></div>

### 6.2 Sistema

- **Entrada de red:** un cliente OpenADR 3.1 (OAuth2, sondeo, informes de demanda) probado contra el servidor de código abierto openleadr-rs. Protocolo real.
- **Respaldo:** un cliente DSX Flex sobre MQTT con CloudEvents y firmas JWS ES256, probado contra un intermediario y esquemas reales. Protocolo real.
- **Controles:** presupuestos de potencia de GPU en el planificador Dynamo, una pasarela que limita las solicitudes en vuelo y fija niveles de enrutamiento, esfuerzo y velocidad, pausa de trabajos, suspensión de nodos mediante Redfish y convertidor de baterías.
- **Aprendizaje:** curvas de velocidad por grupo mediante mínimos cuadrados recursivos; una corrección de sesgo sobre el modelo de potencia (aprendió +5 MW en un día caluroso).
- **Planta:** un modelo de un emplazamiento GB300 de 100 MW. Modelo de planta.

<div id="63-results" class="anchor-alias" aria-hidden="true"></div>

### 6.3 Resultados

| Escenario | Minutos sobre el tope | Interactivo atendido | Nota |
|---|---|---|---|
| A a C: recorte del 60/70 %, con preaviso, control anticipativo o sin preaviso | 0 | 100 % | El preaviso ahorra sobre todo batería |
| D: recorte del 90/95 %, emplazamiento rápido (159 tokens/s/usuario) | 0 | 100 % | Todo el chat de conocimiento enrutado; esfuerzo bajo |
| E: recorte del 90/95 % sin suspensión de nodos | 96 | 1 % | Las GPU en reposo superan por sí solas el tope de 10 MW |
| L a M: velocidades consultadas, recortes del 60/70 % y 90/95 % | 0 | 100 % / 52,6 % | Una velocidad ya baja no puede reducirse más |
| N: sin preaviso, sin batería, respuesta en 10 min | 7,5 | 99,8 % | Bajo el tope en 225 s |
| O: recorte del 60 % durante 10 h | 0 | 100 % | Plazos cumplidos |
| P: nuevo tope cada 5 min durante 3 h | 0 | 98,8 % | |
| Q: rampa de recuperación limitada a 2 MW/min | 0 | 100 % | Subida máxima de 2,9 MW/min frente a 29 a 47 sin límite |
| R: recorte del 90 % durante 10 h | 0 | 13 % | Los plazos de vídeo tienen prioridad por política |

En todas las ejecuciones no falló ninguna llamada de control, el servidor aceptó todos los informes OpenADR y no se rechazó ningún mensaje DSX. Con la suspensión de nodos disponible, el tiempo por encima del tope fue cero en todos los escenarios. El coste de mantener el tope se mide como disponibilidad: la proporción interactiva atendida desciende al 52,6 %, 13 % y 1 % en los escenarios M, R y E. El trabajo rechazado y diferido se contabiliza, no se oculta.

**Lema D (la suspensión de nodos es obligatoria en recortes profundos).** Si la importación en reposo $P_{\text{idle}}$ supera el tope $P_{\text{cap}}$, ninguna combinación de controles de velocidad, enrutamiento o esfuerzo que deje los nodos encendidos cumple el tope, porque dichos controles solo actúan sobre la potencia por encima del reposo. El escenario E ejemplifica este caso: tope de unos 10 MW, importación en reposo superior a él y 96 minutos de exceso.

<div id="64-the-stop-rule" class="anchor-alias" aria-hidden="true"></div>

### 6.4 La regla de parada

Cuando $C(z) = 1$ y el trabajo adicional tiene VoI ≤ 0, gastar más energía no aporta nada respecto del objetivo declarado. El sistema aplica esa parada en cuatro puntos: no ejecutar un modelo cuando la Búsqueda en tabla o la Fórmula cierran la entrada; no emitir más rápido de lo que lee un humano cuando el consumidor es humano; pausar o deslastrar cuando el tope de importación es vinculante, en orden de menor servicio perdido por MW; y omitir un pulso del calentador cuando el cambio esperado en la lectura está por debajo del umbral y el presupuesto de batería es vinculante.

<div id="7-related-work" class="anchor-alias" aria-hidden="true"></div>

## 7. Trabajo relacionado

**Modelos basados en energía y asociativos.** Hopfield (1982) formuló la memoria asociativa como descenso sobre una energía. Krotov y Hopfield (2016) elevaron la capacidad con energías de orden superior (Memoria Asociativa Densa). Ramsauer et al. (2020) demostraron que la atención softmax es una actualización moderna de Hopfield. Hoover et al. (2023) construyeron capas de atención que minimizan una energía de tokens, y Gladstone et al. (2025) entrenaron transformadores que predicen minimizando una energía aprendida. Bodnia y Hanin (2026) describen un modelo de razonamiento puntuado por una energía sobre trazas. En todos estos casos la "energía" es un objetivo escalar, no julios.

**Modelos latentes del mundo.** LeCun (2022) propuso las arquitecturas predictivas de incrustación conjunta. V-JEPA 2-AC (Assran et al., 2025) planifica un brazo robótico a partir de metas en imagen tras un amplio preentrenamiento en vídeo más menos de 62 horas de vídeo robótico. La propiedad de ausencia de preentrenamiento de los clasificadores de unión de la Sección 4 se aplica únicamente a esa vía; los modelos latentes del mundo dependen de un preentrenamiento extenso.

**Modelos eficientes de secuencias.** Mamba (Gu y Dao, 2023) y Mamba-2 (Dao y Gu, 2024) escalan linealmente con la longitud de secuencia manteniendo un estado de tamaño constante.

**Clasificadores de borde.** Las máquinas de Tsetlin (Granmo, 2018) aprenden cláusulas proposicionales; un acelerador íntegramente digital de 65 nm alcanza 8,6 nJ por fotograma de MNIST (Tunheim et al., 2025). La computación hiperdimensional (Kanerva, 2009) calcula sobre vectores aleatorios de alta dimensión.

**Sustratos.** El sistema Hala Point de Intel cuenta con 1.152 procesadores Loihi 2 y un máximo declarado de 2.600 W (Intel, 2024). Chen et al. (2025) ejecutaron ALBERT en un chip analógico de cómputo en memoria de 14 nm. Ahmed et al. (2025) ejecutaron ResNet, BERT y un agente de Atari en un procesador fotónico. No se encontró ninguna cifra publicada de energía neuromórfica para sensado de gases.

**Servicio consciente de la energía.** PEARL, OmniRouter (2025) y el enrutamiento consciente de la energía para modelos de razonamiento (2026) eligen qué modelo de lenguaje responde. NVIDIA Dynamo 1.5 incorpora escalado consciente de la potencia, y DSX Flex (Emerald AI, 2026) ofrece flexibilidad del emplazamiento a la red eléctrica. El coste de obtención de la Sección 3 difiere en que elige entre mecanismos sin modelo antes de ejecutar modelo alguno.

**Precio y energía.** El precio monetario de una capacidad fija de inferencia ha caído de forma acusada (Epoch AI, 2025). Un precio en descenso no rebaja la energía física por operación, que Landauer y Horowitz acotan inferiormente.

<div id="8-limits" class="anchor-alias" aria-hidden="true"></div>

## 8. Límites

- Ninguna cifra procede de un medidor externo de energía sobre una etiqueta físicamente ensamblada o un grupo de GPU (`board_metered: false`, `measured_j: null`). La potencia estacionaria de la etiqueta proviene de hojas de datos más un modelo de planificación; los recuentos de instrucciones están medidos en emulador; la PCB de 2 capas `MEI-JCP-Tag-v1`, la carcasa 3D y las curvas de impedancia de la pila de botón a `-20 °C / +4 °C / +25 °C` son exportaciones de fabricación verificadas en CAD y simulaciones electroquímicas (`est_j`), manteniendo los contadores `RAPL` del anfitrión Linux de compilación estrictamente en `reported_j`; la potencia del centro de datos es un modelo de planta gobernado mediante protocolos reales.
- Aunque la Sección 4.4 modela la caída de tensión por impedancia de Arrhenius en la `CR2032` y verifica en simulación el rechazo de radio `JCP` en `10,000` despertares frente a ella, la descarga física en cámara climática de placas `MEI-JCP-Tag-v1` ensambladas y la respuesta del sensor de gas al ciclo de trabajo declarado del calentador siguen siendo mediciones de banco pendientes.
- La comparación de aprendizaje secuencial emplea un MLP sin métodos de aprendizaje continuo; la comparación equitativa está especificada pero no ejecutada.
- Las cifras de energía por respuesta son estimaciones con bandas entre los percentiles 10 y 90.
- No se formula ninguna afirmación sobre ahorro de agua ni sobre equivalencia con un emplazamiento sin tope que atienda la misma carga de trabajo.

<div id="9-conclusion" class="anchor-alias" aria-hidden="true"></div>

## 9. Conclusión

Declarar la energía como un presupuesto antes del trabajo convierte varias decisiones de diseño en cálculos: qué mecanismo obtiene una entrada (Sección 3), con qué frecuencia muestrea un sensor (Lema C), qué transmisiones de radio admite una etiqueta de cadena de frío cuando aumenta la impedancia de la celda a baja temperatura (Sección 4.4) y qué controles aplica un emplazamiento bajo un tope de red (Sección 6). En la etiqueta, la planificación a temperatura ambiente proporciona unos 8 años con una pila de botón a 9,9 µW, y el paquete de referencia `MEI-JCP-Tag-v1` limpio de errores DRC (PCB de 2 capas de `32 mm × 24 mm` + carcasa ventilada de `36 mm × 28 mm × 7.5 mm` + anillo de recibos Ed25519 `JCR-1`) verifica en simulación que la fragmentación en dos fases `hold` / `settle` preserva el 100 % de las alertas críticas de seguridad por excursión térmica cuando la caída de tensión a $-20\text{ °C}$ obliga a rechazar las balizas rutinarias. En el emplazamiento, los controles aplicados en un orden fijo mantuvieron la importación bajo el tope en todos los escenarios modelados con suspensión de nodos, a un coste medido en servicio interactivo. Las siguientes mediciones requieren un medidor externo de energía: derivaciones en placas `MEI-JCP-Tag-v1` ensambladas dentro de una cámara fría y un día de energía en un grupo de GPU.

<div id="91-november-2026-horizon-h56-hypervisor-alif-dk-e7-quorum-and-post-quantum-receipt-spine--d744028---87b3a52---90fa086" class="anchor-alias" aria-hidden="true"></div>

### 9.1 Noviembre de 2026: hipervisor Horizonte `H56`, quórum en Alif DK-E7 y columna vertebral poscuántica de recibos (`@ d744028` / `@ 87b3a52` / `@ 90fa086`)

Los hitos de sistemas complementarios en [The Search for JouleOS](/products/jouleos/) (`joule-os-sota @ d744028`, `hardware-invariance @ 87b3a52`, `joule-os-tristack @ 90fa086`) y [`open-standards`](/standards/) extienden la columna vertebral de recibos `JCP` y `JCR-1` utilizada en la Sección 4.4:

- **Hipervisor `seL4` Horizonte `H56` y quórum en vivo sobre Alif Ensemble DK-E7**: aísla `netd`, `signer` e `intentd` a través de un hipervisor `seL4` de `26-PD` + `3-VM` (`0` líneas de código en Ring 0 para controladores/JSON/TLS/Ed25519) sobre `VirtIO 1.2` (`Split` + `Packed` + `IN_ORDER` + `RING_RESET` + `MultiPort`), emparejado con quórum en hardware real sobre el complejo de 4 CPU **Alif Ensemble DK-E7**, doble microNPU `Ethos-U55` Vela (`CONV+POOL+ADD`) y Ethernet bidireccional `J28 DWMAC`.
- **Compuertas criptográficas poscuánticas, `55` demostraciones en Lean `4.36.0` y `JCR-1 v1.2`**: incorpora compuertas `FIPS 203 ML-KEM-512`, `ML-DSA-44`, `SLH-DSA-SHA3-128` y `NIST SP 800-232 Ascon` junto con `55` teoremas comprobados por el núcleo de Lean `4.36.0`, mientras `open-standards` formaliza las cláusulas `C17`, `C21`, `C25` y `C36` de `JCP` (flujos duraderos de aceptación de enmiendas, cargo exacto en `u64` de subpresupuestos contaminados, suelo de período de actualización de contadores de `RAPL 10 ms` y `NVML 100 ms` donde los intervalos más cortos se califican como `Est` y nunca como `HwShunt`, sellado `S2` de combustible WebAssembly e incumplimientos de energía en microVM, y atenuación de concesiones mediante `DPoP` + `RFC 9396/8693`), recibos compuestos híbridos `ML-DSA + Ed25519` de `JCR-1 v1.2` (`213` veredictos entre lenguajes), y respaldo contrafactual de citas `JouleClaw` con registros de seguridad Merkle del Anexo III del Reglamento de Máquinas de la UE (`board_metered: false` y `measured_j: null` permanecen sin cambios para `MEI-JCP-Tag-v1` hasta las pruebas físicas de derivación en cámara fría).

<div id="appendix-a-notation" class="anchor-alias" aria-hidden="true"></div>

## Apéndice A. Notación

| Símbolo | Significado | Unidad |
|---|---|---|
| $B$ | Presupuesto de energía o potencia | J o W |
| $C(z)$ | Predicado de completitud | 0 o 1 |
| $q$, $y$ | Magnitud de entrada y decisión | |
| $m$ | Mecanismo de obtención | |
| $E_m$ | Energía del mecanismo $m$ | J |
| $S_q$ | Elasticidad $\partial \ln y / \partial \ln q$ | adimensional |
| $\lambda$ | Energía en juego | J |
| $\sigma_m$ | Desviación estándar del valor obtenido | relativa |
| $\kappa_q$ | Tasa de obsolescencia | varianza relativa por s |
| $t$ | Antigüedad del valor | s |
| $p_m$ | Probabilidad de uso fuera del rango válido | |
| $J(m \mid q)$ | Coste de obtención | J |
| $P_{\text{cap}}$, $P_{\text{idle}}$ | Tope de red e importación en reposo | W |

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

Ahmed, S. R., et al. (2025). Universal photonic artificial intelligence acceleration. *Nature*. https://doi.org/10.1038/s41586-025-08854-x

Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning. arXiv:2506.09985.

Banbury, C., et al. (2021). MLPerf Tiny Benchmark. arXiv:2106.07597.

Bodnia, E., and Hanin, B. (2026). Energy-Based Models for Reasoning, LLMs for the Interface. https://logicalintelligence.com/blog/energy-based-models-for-reasoning

Bosch Sensortec BME690; Renesas ZMOD4410; Sensirion SGP41; ST STM32U3; ST STM32WBA52; Nordic nRF54L15; Texas Instruments INA238; Fujitsu MB85RS256B. Product datasheets, 2026.

Chen, A., et al. (2025). Demonstration of transformer-based ALBERT model on a 14nm analog AI inference chip. *Nature Communications*. https://doi.org/10.1038/s41467-025-63794-4

Dao, T., and Gu, A. (2024). Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality. arXiv:2405.21060.

Emerald AI (2026). DSX Flex deployment with NVIDIA and Silicon Valley Power. https://www.emeraldai.co/blog/nvidia-dsx-pilot-framework

Energizer. CR2032 product datasheet. https://data.energizer.com/pdfs/cr2032.pdf

Epoch AI (2025). LLM inference prices. https://epoch.ai/data-insights

Gladstone, A., et al. (2025). Energy-Based Transformers are Scalable Learners and Thinkers. arXiv:2507.02092.

Granmo, O.-C. (2018). The Tsetlin Machine. arXiv:1804.01508.

Gu, A., and Dao, T. (2023). Mamba: Linear-Time Sequence Modeling with Selective State Spaces. arXiv:2312.00752.

Hoover, B., et al. (2023). Energy Transformer. NeurIPS. arXiv:2302.07253.

Hopfield, J. J. (1982). Neural networks and physical systems with emergent collective computational abilities. *PNAS* 79(8):2554-2558.

Horowitz, M. (2014). Computing's energy problem (and what we can do about it). ISSCC, 10-14.

Howard, R. A. (1966). Information Value Theory. *IEEE Transactions on Systems Science and Cybernetics* 2(1):22-26.

InferenceX (2026). Vera Rubin NVL72 agentic inference. https://inferencex.semianalysis.com/blog/vera-rubin-nvl72-agentic-inference

Intel (2024). Hala Point neuromorphic system. https://newsroom.intel.com/artificial-intelligence/intel-builds-worlds-largest-neuromorphic-system-to-enable-more-sustainable-ai

Kanerva, P. (2009). Hyperdimensional Computing. *Cognitive Computation* 1:139-159.

Kirkpatrick, J., et al. (2017). Overcoming catastrophic forgetting in neural networks. *PNAS* 114(13):3521-3526.

Krotov, D., and Hopfield, J. J. (2016). Dense Associative Memory for Pattern Recognition. arXiv:1606.01164.

Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. *IBM Journal of Research and Development* 5(3):183-191.

LeCun, Y. (2022). A Path Towards Autonomous Machine Intelligence, version 0.9.2. https://openreview.net/pdf?id=BZ5a1r-kVsf

NVIDIA (2026). Dynamo 1.5 documentation. https://docs.nvidia.com/dynamo

OmniRouter (2025). arXiv:2502.20576.

OpenADR Alliance. OpenADR 3.1 specification; openleadr-rs reference server.

Ramsauer, H., et al. (2020). Hopfield Networks is All You Need. arXiv:2008.02217.

Rebuffi, S.-A., et al. (2017). iCaRL: Incremental Classifier and Representation Learning. CVPR.

Rolnick, D., et al. (2019). Experience Replay for Continual Learning. NeurIPS. arXiv:1811.11682.

Transaction Science (2026). Joule Context Protocol (`JCP` / `JCR-1`) draft specification. https://jcp.transaction.science/

Tunheim, S. A., et al. (2025). An All-digital 65-nm Tsetlin Machine Image Classification Accelerator with 8.6 nJ per MNIST Frame. arXiv:2501.19347.
