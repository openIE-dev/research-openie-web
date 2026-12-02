---
title: "Dominio formulaico y ensoñación en código + simulación: por qué un modelo del mundo sigue sin ser una fórmula"
deck: "Síntesis global, arquitectura de la Cleanroom Mastery Suite (RCEdit Studio, flowRS, Diseño Asistido por Computadora (CAD) openIE, MathGround, Pattern-Lang) y verificación mediante derivación de corriente continua (DC) de Gran Modelo de Lenguaje (LLM) < Modelo del Mundo < Representación Formulaica Comprimida Verdadera < Cómputo < Mundo Buscable < Tabla de Búsqueda (LUT)."
source: formulaic-mastery-dreaming
lang: es
complete: true
---

<div id="formulaic-mastery-and-code--simulation-dreaming-why-a-world-model-is-still-not-a-formula" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Acrónimos y abreviaturas definidos">
  <li>AGX: Módulo gráfico y de cómputo para máquinas autónomas</li>
  <li>AI: Inteligencia artificial</li>
  <li>API: Interfaz de programación de aplicaciones</li>
  <li>ASIC: Circuito integrado de aplicación específica</li>
  <li>AST: Árbol de sintaxis abstracta</li>
  <li>BCI: Interfaz cerebro-computadora</li>
  <li>BLAKE3: Función hash criptográfica BLAKE3</li>
  <li>B-Rep: Geometría sólida por representación de contornos</li>
  <li>CAD: Diseño asistido por computadora</li>
  <li>CAS: Sistema de álgebra computacional</li>
  <li>CBF: Función barrera de control</li>
  <li>CEGIS: Síntesis inductiva guiada por contraejemplos</li>
  <li>CMOS: Semiconductor complementario de óxido metálico</li>
  <li>CPU: Unidad central de procesamiento</li>
  <li>CSG: Geometría sólida constructiva</li>
  <li>CUDA: Compute Unified Device Architecture</li>
  <li>DC: Corriente continua</li>
  <li>DOF: Grados de libertad</li>
  <li>DRAM: Memoria dinámica de acceso aleatorio</li>
  <li>DRC: Comprobación de reglas de diseño</li>
  <li>DSP: Procesamiento digital de señales</li>
  <li>EE: Efector final</li>
  <li>EEG: Electroencefalografía</li>
  <li>EMG: Electromiografía</li>
  <li>EU: Unión Europea</li>
  <li>FAIL: Línea base de prueba fallida</li>
  <li>FDM: Protocolo Formulaic Dreaming Mastery</li>
  <li>FEA: Análisis de elementos finitos</li>
  <li>FNV: Hash Fowler-Noll-Vo</li>
  <li>FP32: Punto flotante IEEE 754 de 32 bits</li>
  <li>FPGA: Matriz de puertas programables en campo</li>
  <li>FPS: Fotogramas por segundo</li>
  <li>GB: Gigabyte</li>
  <li>GCC: GNU Compiler Collection</li>
  <li>GGUF: GPT-Generated Unified Format</li>
  <li>GPU: Unidad de procesamiento gráfico</li>
  <li>GxP: Directrices de calidad de buenas prácticas de laboratorio y fabricación</li>
  <li>HIL: Hardware en el lazo</li>
  <li>HNN: Red neuronal hamiltoniana</li>
  <li>IDE: Entorno de desarrollo integrado</li>
  <li>INA238: Monitor de potencia de precisión Texas Instruments INA238</li>
  <li>INA260: Monitor de corriente y potencia de precisión Texas Instruments INA260</li>
  <li>INA3221: Monitor de derivación de tres canales Texas Instruments INA3221</li>
  <li>ISA: Arquitectura del conjunto de instrucciones</li>
  <li>ISO: Organización Internacional de Normalización</li>
  <li>ITT: Intención de tratar</li>
  <li>JEPA: Arquitectura predictiva de incrustación conjunta</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LLM: Gran modelo de lenguaje</li>
  <li>LNN: Red neuronal lagrangiana</li>
  <li>LOC: Líneas de código</li>
  <li>LUT: Tabla de búsqueda</li>
  <li>LUT6: Tabla de búsqueda de seis entradas</li>
  <li>MCU: Unidad microcontroladora</li>
  <li>MDL: Longitud mínima de descripción</li>
  <li>MJ: Megajulio</li>
  <li>MJX: Motor físico en GPU MuJoCo XLA</li>
  <li>MLP: Perceptrón multicapa</li>
  <li>MPC: Control predictivo basado en modelos</li>
  <li>MSE: Error cuadrático medio</li>
  <li>NPU: Unidad de procesamiento neuronal</li>
  <li>NURBS: B-splines racionales no uniformes</li>
  <li>NVIDIA: Hardware de computación acelerada NVIDIA</li>
  <li>ODE: Ecuación diferencial ordinaria</li>
  <li>OSI: Open Source Initiative</li>
  <li>PASS: Comprobación de verificación aprobada</li>
  <li>PCB: Placa de circuito impreso</li>
  <li>PD: Controlador proporcional-derivativo</li>
  <li>PINN: Red neuronal informada por la física</li>
  <li>PR: Solicitud de extracción (Pull Request)</li>
  <li>RAM: Memoria de acceso aleatorio</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RK4: Integrador de Runge-Kutta de cuarto orden</li>
  <li>RL: Aprendizaje por refuerzo</li>
  <li>ROS: Robot Operating System</li>
  <li>RS: Formato Gerber del estándar recomendado RS-274X</li>
  <li>RTL: Nivel de transferencia de registros</li>
  <li>RV64IM: ISA RISC-V de 64 bits con enteros y multiplicación</li>
  <li>SAP: Familia de falsadores de Software Automation Pipelines</li>
  <li>SATB: Banco de pruebas de saciación (Satiation Benchmark)</li>
  <li>SCPI: Comandos estándar para instrumentos programables</li>
  <li>SHA-256: Algoritmo de hash seguro de 256 bits</li>
  <li>SIMD: Instrucción única, múltiples datos</li>
  <li>SiLA: Estandarización en la automatización de laboratorios</li>
  <li>SINDy: Identificación dispersa de dinámicas no lineales</li>
  <li>SOC: Sistema en chip</li>
  <li>SPICE: Programa de simulación con énfasis en circuitos integrados</li>
  <li>SRAM: Memoria estática de acceso aleatorio</li>
  <li>STEP: Norma ISO 10303 para el intercambio de datos de modelos de producto</li>
  <li>STL: Formato de malla de triángulos de estereolitografía</li>
  <li>SUT: Sistema bajo prueba</li>
  <li>SWE: Barrido de banco de pruebas de ingeniería de software</li>
  <li>TI: Texas Instruments</li>
  <li>UI: Interfaz de usuario</li>
  <li>USD: Universal Scene Description / Dólar estadounidense</li>
  <li>UTF-8: Formato de transformación Unicode de 8 bits</li>
  <li>VDD: Riel de tensión de alimentación de drenador</li>
  <li>VIN: Riel de tensión de entrada de la placa portadora</li>
  <li>VISA: Arquitectura de software de instrumentación virtual</li>
  <li>V-JEPA: Arquitectura predictiva de incrustación conjunta para vídeo</li>
  <li>WASM: WebAssembly</li>
  <li>WASM32: Destino WebAssembly de 32 bits</li>
  <li>WCET: Tiempo de ejecución en el peor caso</li>
</ul>

*2 de diciembre de 2026 (`openie-research-experiments` en el commit `652b5b6`, `Signed Provenance · Self-Checked`). Laboratorio interactivo en navegador a 60 fps: [Lab #19 (`/tutorials/?lab=lab-19-formulaic-dreaming-lut`)](/tutorials/?lab=lab-19-formulaic-dreaming-lut). Kits independientes de replicación bajo licencia Apache-2.0: [Kit #21 (`kits/formulaic-dreaming-mastery/`)](/replication/#formulaic-dreaming-mastery) y [Kit #20 (`kits/post-structuring-and-e1-crossing/`)](/replication/#post-structuring-and-e1-crossing). Cleanroom Mastery Suite: [cleanroom.openie.dev](https://cleanroom.openie.dev) y [cleanroom.openie.dev/flowrs/](https://cleanroom.openie.dev/flowrs/).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

El software y los sistemas físicos encarnados dependen cada vez más de la imaginación fuera de línea, a menudo llamada *ensoñación* (*dreaming*), para sintetizar controladores, reparar defectos y ensayar diseños contrafactuales antes de tocar repositorios en producción o actuadores físicos. La investigación contemporánea en aprendizaje automático plantea esta transición como el paso de grandes modelos autorregresivos de lenguaje (LLM) a *modelos del mundo* neuronales generativos o latentes. Este estudio demuestra por qué detenerse en un modelo neuronal del mundo deja sin cerrar una brecha exponencial tanto termodinámica como de garantías formales: **un modelo neuronal del mundo sigue sin ser una fórmula**. Aproximar transiciones de estado dentro de matrices densas de pesos en punto flotante conserva la estructura de tabla empírica de Tycho Brahe en lugar de la ecuación funcional comprimida de Johannes Kepler, lo que incurre en deriva simpléctica superlineal a lo largo de despliegues de múltiples pasos, quema vatios por trayectoria imaginada y renuncia a certificados analíticos de seguridad.

Formalizamos y auditamos empíricamente la jerarquía estricta de dominio en seis niveles:

$$\text{LLM} < \text{World Model} < \text{True Compressed Formulaic Representation} < \text{Compute} < \text{Searchable World} < \text{LUT}$$

A lo largo de `32` escenarios de un manipulador de dos grados de libertad que sortea obstáculos bajo una incertidumbre de carga útil de `±18%` y `8` sondas hamiltonianas conservativas de `200` pasos (`Kit #21`, protocolo `FDM-6TIER-v1` en `652b5b6`), la telemetría por derivación de corriente continua (`measured_j`) en un kit de desarrollo NVIDIA Jetson AGX Thor (`TI INA238` en el riel `VIN` de la placa portadora completa y derivaciones de riel `TI INA3221`), junto con un anfitrión Apple M5 Max `unmetered`, confirma un orden monótono estricto en los seis niveles tanto en caudal de ejecución como en despliegues físicos por julio: **`0.008353 < 7.5925 < 45.2476 < 640.1491 < 1,311.7932 < 431,345.5815` despliegues por `measured_j` en `VIN`**. Comprimir la dinámica en una **fórmula simbólica exacta de `374 B`** (`744.77×` más pequeña que un modelo neuronal del mundo en punto flotante compilado con `-O3` y `1.344 × 10^7×` más pequeña que un LLM cuantizado de `8B`) reduce la deriva energética a `200` pasos en **`205.0×`** (`38.806% -> 0.189%`), desciende a cómputo en punto fijo `Q32.32` sin punto flotante e idéntico bit a bit (`d8dd7d3813f887d4` entre Linux `GCC 13.3.0` y macOS `Clang 21.0.0`), desbloquea un **Mundo Buscable** contrafactual capaz de soñar **`172.77×` más mundos por julio físico que el modelo neuronal del mundo** (`157,044.6×` más que el LLM) para resolver **`32 / 32` (`100.0%`)** tareas con obstáculos con `0` colisiones, y cristaliza las políticas admitidas en una tabla de búsqueda (`LUT`) $O(1)$ de `65,536` celdas que se ejecuta en **`0.982 ns` y `28.98 nJ` brutos de `measured_j` en `VIN` por consulta (`5.16 × 10^7×` más horizontes por julio que el LLM)**. Por último, mostramos cómo la **Cleanroom Mastery Suite** une **RCEdit Studio**, **flowRS** (`flowrs.openie.dev`), **openIE CAD** (`cad.openie.dev`), **MathGround** (`mathground.ai`) y **Pattern-Lang** (`pattern-lang.ai`) para llevar a la práctica esta escalera de seis niveles en la ingeniería de software, el hardware en vivo, las señales y los laboratorios húmedos, así como la simulación multifísica.

**En palabras sencillas**

1. Adivinar la siguiente palabra con un modelo de lenguaje resulta costoso y frágil; entrenar un "modelo del mundo" neuronal de vídeo o latente es mejor, pero aun así memoriza una tabla borrosa de pesos en lugar de descubrir la ecuación física exacta, de modo que los pequeños errores crecen como una bola de nieve en planes largos.
2. Una vez que la geometría, el álgebra y los invariantes físicos se comprimen en una fórmula exacta diminuta y se ejecutan con aritmética entera en punto fijo, una máquina puede soñar cientos de miles de futuros de código y simulación por julio, descartar pronto las trayectorias inseguras y guardar el reflejo ganador en una tabla de búsqueda de un solo paso.
3. Cleanroom reúne estas piezas en una única suite de dominio: `RCEdit Studio` para repositorios de software, `flowRS` para hardware, señales en vivo, instrumentos científicos y bóvedas personales de conocimiento (con aprobación humana por hash antes de que actúe el hardware), y `openIE CAD` + `MathGround` + `Pattern-Lang` para la ensoñación de bajo consumo energético en código y simulación.

---

<div id="1-global-research-synthesis-dreaming-in-neural-world-models-vs-formulaic-discovery" class="anchor-alias" aria-hidden="true"></div>

## 1. Síntesis global de investigación: ensoñación en modelos neuronales del mundo frente a descubrimiento formulaico

En la robótica, la ciencia autónoma y la síntesis de software, el despliegue contrafactual fuera de línea, es decir, *soñar* dentro de un modelo interno antes de ejecutar acciones irreversibles, se ha consolidado como un mecanismo central de inteligencia eficiente en muestras que se remonta a la arquitectura Dyna de Richard Sutton [1] y a *World Models* de Ha y Schmidhuber [2]. Entre 2023 y 2026, cuatro paradigmas de investigación distintos han competido por definir el sustrato de esa ensoñación:

1. **Modelos del mundo generativos de vídeo y difusión de píxeles.** Los modelos fundacionales industriales del mundo, como NVIDIA *Cosmos* [3] y Google DeepMind *Genie 2* / *Genie 3* [4], sintetizan flujos de vídeo contrafactuales visualmente ricos condicionados a acciones o instrucciones de texto. Aunque resultan expresivos visualmente para la previsualización humana, la difusión a nivel de píxel y los tokenizadores autorregresivos de vídeo consumen `30-700 W` en GPU de centros de datos para renderizar decenas de fotogramas por segundo, carecen de jacobianos explícitos de contacto de cuerpos rígidos o de restricciones circuitales de Kirchhoff y alucinan penetraciones físicamente inadmisibles cuando se extrapolan fuera de las distribuciones de cámara de entrenamiento.
2. **Modelos del mundo en espacio de estados latente y de incrustación conjunta.** *DreamerV3* de Hafner et al. [5] (`arXiv:2301.04104`) entrena políticas imaginando trayectorias latentes dentro de un modelo recurrente en espacio de estados a través de dominios diversos, mientras que *V-JEPA 2* de Meta [6] (`arXiv:2506.09985`) predice representaciones espaciotemporales enmascaradas en un espacio abstracto de incrustación (`~1.2B` parámetros) para planificación robótica sin ejemplos previos (*zero-shot*) y sin reconstrucción de píxeles. Los predictores latentes eliminan el desperdicio del renderizado de píxeles y actúan eficazmente como distribuciones previas heurísticas de propuesta (como en `FormJEPA` de OpenIE en el engranaje de cascada `G3` [7]), **pero una red neuronal latente sigue sin ser una fórmula**: las transiciones permanecen codificadas en cientos de miles o miles de millones de pesos en punto flotante entrenados por minimización empírica del riesgo.
3. **Distribuciones previas estructuradas por la física, regresión simbólica y compresión de bibliotecas vigilia-sueño.** Las *Redes Neuronales Hamiltonianas* (`HNN`, `arXiv:1906.01563` [8]) de Greydanus, Dzamba y Yosinski y las *Redes Neuronales Lagrangianas* (`LNN` [9]) de Cranmer et al. demostraron que los perceptrones multicapa (`MLP`) sin restricciones violan sistemáticamente la conservación de la energía en despliegues largos, lo que motivó el uso de distribuciones previas simplécticas. Avanzando aún más desde los pesos neuronales hacia ecuaciones explícitas, *SINDy* de Brunton, Proctor y Kutz [10], *AI Feynman* de Udrescu y Tegmark (`arXiv:1905.11481` [11]), *DreamCoder* de vigilia-sueño de Ellis et al. (`arXiv:2006.08381` [12]), *FunSearch* de Romera-Paredes et al. (*Nature* 2023 [13]) y *AlphaGeometry* de Trinh et al. (*Nature* 2024 [14]) muestran que cuando la estructura de un dominio se comprime en **programas ejecutables breves o fórmulas analíticas cerradas** comprobadas por verificadores deterministas, la generalización fuera de distribución da un salto cualitativo mientras el tamaño de la representación cae entre tres y siete órdenes de magnitud.
4. **Motores físicos masivamente paralelos y destilación en tablas de búsqueda en hardware.** En simulación encarnada, *Genesis* (`43M+ FPS` de simulación en GPU de cuerpos rígidos y deformables [15]) y *MuJoCo Warp / MJX* de DeepMind [16] confirman que las ecuaciones analíticas de cuerpos articulados descendidas a núcleos nativos mínimos simulan millones de mundos contrafactuales por segundo, varios órdenes de magnitud más rápido que los modelos generativos de vídeo. En el piso de despliegue, *LogicNets* de Umuroglu et al. (`arXiv:2004.03021` [17]), *Deep Differentiable Logic Gate Networks* de Petersen et al. (`DiffLogic`, `arXiv:2206.04140` [18]) y la *Compilación Descendente LUT6* de OpenIE (`LUT-Adapt` [19]) demuestran que, una vez verificada una aplicación de control acotada, destilarla directamente en tablas de búsqueda (`LUT`) direccionadas por contenido en SRAM o FPGA reduce la inferencia en tiempo de ejecución a una indexación de tabla de un solo nanosegundo y por debajo de `30 nJ`.

Sintetizar estas cuatro líneas revela por qué la dicotomía popular entre *"LLM frente a modelos del mundo"* se detiene a dos tercios del óptimo físico. Pasar de un LLM a un modelo neuronal del mundo sustituye los tokens textuales superficiales por vectores latentes densos, **pero deja el cómputo atrapado dentro de tablas aproximadas de pesos**. La verdadera transición de fase ocurre en el Nivel 3, al comprimir las observaciones empíricas en una **representación formulaica** exacta y verificable, porque solo una fórmula desbloquea simultáneamente el cómputo mínimo sin punto flotante (Nivel 4), la búsqueda contrafactual podada por barreras a través de código y simulación (Nivel 5) y la cristalización descendente $O(1)$ en `LUT` (Nivel 6).

![Diagrama de la jerarquía de seis niveles de Dominio Formulaico y Ensoñación en Código + Simulación medida en derivaciones de CC de NVIDIA Jetson AGX Thor junto a los cinco pilares de la Cleanroom Mastery Suite.](/figures/formulaic-mastery-dreaming/six-tier-mastery.svg)

*Figura 1. La jerarquía de Dominio Formulaico en seis niveles (`Kit #21 @ 652b5b6`, `measured_j` físico de `VIN` mediante `TI INA238` en NVIDIA Jetson AGX Thor) junto a los cinco motores operativos de la Cleanroom Mastery Suite (`RCEdit Studio`, `flowRS`, `openIE CAD`, `MathGround` y `Pattern-Lang`).*

---

<div id="2-formalizing-the-six-tier-mastery-hierarchy" class="anchor-alias" aria-hidden="true"></div>

## 2. Formalización de la jerarquía de dominio de seis niveles

Sea $\mathcal{X} \subset \mathbb{R}^d$ un espacio de estados físico o computacional, $\mathcal{U} \subset \mathbb{R}^m$ un alfabeto de acciones o perturbaciones de código, $f^\star : \mathcal{X} \times \mathcal{U} \to \mathcal{X}$ la transición verdadera de la planta o máquina de estados con invariante estructural conservado $H : \mathcal{X} \to \mathbb{R}$ (tal como la energía mecánica hamiltoniana total o la conservación contable) y conjunto seguro admisible $\mathcal{S} = \{x \in \mathcal{X} : h_{\text{safe}}(x) \ge 0\}$, y $T \in \mathbb{N}$ un horizonte de planificación. Comparamos seis representaciones de dominio estructural creciente:

1. **Nivel 1 (`LLM`: despliegue autorregresivo de tokens superficiales).** Los estados y las trayectorias se serializan en cadenas `UTF-8` de longitud variable y se decodifican de forma autorregresiva sobre $O(10^9\text{--}10^{11})$ parámetros. Cada despliegue imaginado exige cientos de barridos matriz-vector desde DRAM sin estructura simpléctica, variedades geométricas de colisión ni invariancia dimensional.
2. **Nivel 2 (`World Model`: predictor neuronal denso estado-acción, *sigue sin ser una fórmula*).** Una red de transición aprendida $\hat{f}_\theta : \mathcal{X} \times \mathcal{U} \to \mathcal{X}$ (o una dinámica latente $\hat{z}_{t+1} = g_\theta(z_t, u_t)$) reduce la pérdida empírica de un paso $\mathbb{E}[\|\hat{f}_\theta(x, u) - f^\star(x, u)\|_2^2] \le \varepsilon_1^2$. Sin embargo, como $\hat{f}_\theta$ no está restringida por las ecuaciones generadoras exactas de $f^\star$, el error desplegado a $T$ pasos a lo largo de un jacobiano de sensibilidad $L_f > 1$ se acumula exponencialmente en el peor caso y deriva a través de los conjuntos de nivel invariantes $H(\hat{x}_T) - H(x_0) \ne 0$, haciendo que las trayectorias imaginadas clasifiquen erróneamente las fronteras de los obstáculos $h_{\text{safe}}(\hat{x}_t) \ge 0$ cuando la física verdadera colisiona ($h_{\text{safe}}(x_t) < 0$).
3. **Nivel 3 (`True Compressed Formulaic Representation`: AST simbólico canónico).** Mediante compresión por longitud mínima de descripción (`MDL`) y descubrimiento de leyes (`Pattern-Lang` + `MathGround` + `openIE CAD` + `Form` canónica de `RCE`), la transición se representa como una expresión simbólica tipada compacta $F_{\text{sym}}$ de longitud en bytes $|F_{\text{sym}}| \ll |\theta|$ que codifica la inercia exacta de Euler-Lagrange $M(q)\ddot{q} + C(q,\dot{q})\dot{q} + g(q) = \tau$, la distancia con signo exacta B-Rep $h_{\text{safe}}(q)$ y la estructura exacta de conservación. Bajo subpasos simplécticos o de Runge-Kutta de cuarto orden (`RK4`), la deriva del invariante cae en varios órdenes de magnitud mientras el tamaño de la representación se reduce de megabytes o gigabytes a unos pocos cientos de bytes.
4. **Nivel 4 (`Compute`: núcleo mínimo en punto fijo sin punto flotante).** Dado que $F_{\text{sym}}$ es una expresión algebraica explícita en lugar de un punto de control opaco de miles de millones de pesos, desciende directamente hacia aritmética determinista en punto fijo sin punto flotante (`Q32.32` sobre `int64` / `int128` o `SIMD` sin sistema operativo / `Verilog` `RTL`) que cabe por completo dentro de las cachés `L1` de instrucciones y datos (`< 4 KiB`), garantizando resúmenes de estado idénticos bit a bit entre compiladores y conjuntos de instrucciones heterogéneos (`x86-64`, `aarch64`, `RV64IM`, `WASM32`).
5. **Nivel 5 (`Searchable World`: ensoñación contrafactual en código + simulación).** Una única fórmula de control sin búsqueda (Nivel 3 o Nivel 4) ejecuta una trayectoria con rapidez, *pero no puede por sí sola sintetizar una política segura frente a nuevos obstáculos y cargas útiles inciertas*. Combinar el coste por paso de orden del microjulio del Nivel 4 con la función barrera de control analítica exacta (`CBF` [20]) $h_{\text{safe}}(x_t) < 0$ del Nivel 3 y la poda por coste restante de Simon-Kadane [21] convierte la simulación en un **Mundo Buscable**: un motor que sueña simultáneamente sobre **AST candidatos de código de control** y **envolventes robustas de parámetros físicos**, abortando las ramas contrafactuales inadmisibles en el instante exacto en que se infringe una barrera de seguridad o energía en lugar de malgastar julios completando horizontes condenados al fracaso.
6. **Nivel 6 (`LUT`: reflejo $O(1)$ direccionado por contenido cristalizado hacia abajo).** Una vez que el Nivel 5 verifica una aplicación de control robusta y libre de colisiones $\pi^\star : \mathcal{Q}_{\text{cell}} \to \mathcal{U}$ sobre celdas de estado cuantizadas (o hashes de obligaciones de De Bruijn en software), la compilación descendente tabula las respuestas admitidas en una tabla de búsqueda (`LUT`) plana y residente en caché. La ejecución en línea evita por completo la integración de ecuaciones diferenciales y la búsqueda en árbol, resolviendo consultas de política de horizonte completo en tiempo $O(1)$ (`< 1 ns`) y decenas de nanojulios, al tiempo que escala hacia niveles superiores únicamente los estados estrictamente fuera de la envolvente.

<div id="why-the-unlock-is-exponential-not-merely-linear" class="anchor-alias" aria-hidden="true"></div>

### Por qué el desbloqueo es exponencial y no meramente lineal

Ascender por la cadena de seis niveles multiplica cuatro factores físicos independientes en lugar de sumar una mejora porcentual constante:

$$
\text{Dreamed Safe Horizons per Joule} \;=\; \underbrace{\frac{1}{J_{\text{byte-move}}(|R|)}}_{\text{1. MDL Memory Fit (SRAM vs. DRAM)}} \;\times\; \underbrace{\frac{1}{N_{\text{ops/tick}}}}_{\text{2. Exact Algebraic Sparsity}} \;\times\; \underbrace{\frac{T}{\mathbb{E}[\tau_{\text{prune}}]}}_{\text{3. Early Barrier Pruning}} \;\times\; \underbrace{T \cdot K_{\text{search}}}_{\text{4. Horizon-to-}O(1)\text{ LUT Collapse}}
$$

1. **Cambio de fase en la jerarquía de memoria (`DRAM` -> `L1 SRAM`):** Las tablas energéticas CMOS de `45 nm` / `7 nm` de Horowitz muestran que las lecturas en `DRAM` fuera del chip cuestan `100-640×` más energía por bit que las lecturas locales en registros o `SRAM` `L1` [22]. Reducir un LLM de `5.03 GB` o un modelo neuronal del mundo a escala de megabytes hasta una fórmula de **`374 B`** cruza directamente desde la transmisión de tensores limitada por el ancho de banda de `DRAM` hacia la ejecución en registros `L1` sin fallos de caché.
2. **Fidelidad compuesta a lo largo del horizonte:** Cuando el error de transición de un paso queda acotado por ecuaciones estructurales exactas en vez de interpolación empírica de pesos, el horizonte válido de planificación $T_{\max}$ escala inversamente con el truncamiento del integrador $O(\Delta t^4)$ en lugar de colapsar logarítmicamente por explosión del jacobiano neuronal, convirtiendo la planificación física con contacto durante varios segundos de algo imposible en algo rutinario.
3. **Poda de ramas contrafactuales ($T / \mathbb{E}[\tau_{\text{prune}}]$):** Dado que los certificados de seguridad `CBF` $h_{\text{safe}}(x_t)$ son expresiones analíticas dentro del motor de ensoñación, las políticas candidatas de código inseguras se abortan en promedio a mitad del horizonte (`38.93 / 80` pasos en `Kit #21`), duplicando el caudal contrafactual efectivo por julio además del descenso a punto fijo.
4. **Cristalización $O(1)$ amortizada:** Cada mundo contrafactual soñado una sola vez en el Nivel 5 se amortiza a lo largo de millones de consultas recurrentes en la `LUT` del Nivel 6, convirtiendo el cómputo de búsqueda en capital permanente de reflejo $O(1)$.

---

<div id="3-cleanroom-as-the-sovereign-mastery-suite-rcedit--flowrs--dreaming-triad" class="anchor-alias" aria-hidden="true"></div>

## 3. Cleanroom como suite soberana de dominio (`RCEdit` + `flowRS` + tríada de ensoñación)

Cleanroom (`cleanroom.openie.dev`) es la suite unificada de herramientas de Open Interface Engineering diseñada para llevar el dominio formulaico a la era de la inteligencia computacional. En lugar de ofrecer un envoltorio conversacional alrededor de un único modelo, Cleanroom acopla cinco motores especializados y deterministas que abarcan el software, el hardware físico y los laboratorios, y la ensoñación en código más simulación:

| Pilar de la suite | Superficie principal | Problema central de ingeniería resuelto | Función en la jerarquía de seis niveles |
|---|---|---|---|
| **1 · `RCEdit Studio`** | [`cleanroom.openie.dev/rcedit/`](https://cleanroom.openie.dev/rcedit/) · `/workbench/` | Desarrollo políglota de software y mantenimiento del ciclo de vida de Día 2 en `855` lenguajes activos de GitHub Linguist (`286` frontales medidos por gramática), almacenamiento de código en hipergrafos `8D`, descubrimiento no solicitado de errores `SWE-sweep` y compuertas de diseño `UI` submilisegundo `Lux` (`~309 µs/pantalla`, `0` llamadas a LLM). | Comprime repositorios superficiales en `Form`s canónicas (`Nivel 3`), ejecuta en `11` `ISA` de CPU + `5` destinos de GPU (`Nivel 4`), busca reparaciones verificadas (`Nivel 5`) y asienta cristales De Bruijn `G0` (`Nivel 6`). |
| **2 · `flowRS`** | [`cleanroom.openie.dev/flowrs/`](https://cleanroom.openie.dev/flowrs/) · [`flowrs.openie.dev`](https://flowrs.openie.dev/) | **IDE de propuesta agéntica y cableado determinista y asistente personal soberano** para programación de hardware físico, señales `DSP`/audio/radar en vivo, bioseñales e interfaces `BCI` (`EEG`/`EMG` con confinamiento neuronal local y recibos explícitos de consentimiento), instrumentos de banco `VISA`/`SCPI`, firmware `#![no_std]` para `MCU`/`NPU`/FPGA `LUT` (paridad `navegador Tier-0 == nativo Tier-1`), costuras robóticas `ROS 2`, laboratorios húmedos autónomos `SiLA 2`/`GxP`, flujos de trabajo duraderos y bóvedas de segundo cerebro `Folio` v2 + `DeltaDB`. | Conecta propuestas en lenguaje natural y voz (`Nivel 1/2`) con grafos tipados `flowG` de `28` nodos (`Nivel 3`), bucles `Rust` sin asignaciones dinámicas (`Nivel 4`), ejecuciones contrafactuales en sombra (`Nivel 5`) y lógica programable `LUT` (`Nivel 6`), exigiendo **aprobación humana `SHA-256` antes de que actúe cualquier actuador físico o bus de hardware**. |
| **3 · `openIE CAD`** | [`cad.openie.dev`](https://cad.openie.dev/) | Materialización geométrica, electrónica, estructural y fotónica: sólidos analíticos `B-Rep` `CSG` y `NURBS` (`STEP`/`STL`), esquemáticos y `DRC` de `PCB` compatibles con `KiCad` (Gerbers `RS-274X`) + simulación circuital `SPICE`, campos térmicos y de tensiones `FEA`, y un banco de trabajo óptico, fotónico y cuántico de `184` operadores. | Suministra geometría exacta de distancia con signo, tensores de inercia, ecuaciones circuitales y barreras DRC (`Nivel 3`) para que los agentes físicos sueñen contra variedades `CAD` reales en lugar de píxeles de vídeo alucinados (`Nivel 5`). |
| **4 · `MathGround`** | [`mathground.ai`](https://mathground.ai/) | Álgebra simbólica, racionales exactos, comprobación dimensional de unidades, ecuaciones diferenciales de conservación y exportación de demostraciones a `Lean 4` en mecánica, termodinámica y control. | Elimina desajustes de unidades y escalas y demuestra certificados de estabilidad `CBF` / Lyapunov (`Nivel 3`) descendidos directamente a `Q32.32` (`Nivel 4`) y a acumuladores exactos de Kulisch de `4,352` bits. |
| **5 · `Pattern-Lang`** | [`pattern-lang.ai`](https://pattern-lang.ai/) | Descubrimiento composicional de invariantes y compresión estructural de programas sobre trazas en bruto, registros y flujos de sensores. | Extrae fórmulas simbólicas mínimas de la clase de `374 B` (`Nivel 3`) a partir de trayectorias ruidosas y compila de forma descendente los regímenes resueltos en reflejos `LUT6` sobre `SRAM`/FPGA (`Nivel 6`). |

<div id="why-rcedit-and-flowrs-form-two-complementary-halves-of-mastery" class="anchor-alias" aria-hidden="true"></div>

### Por qué `RCEdit` y `flowRS` forman dos mitades complementarias del dominio

El mantenimiento de software (`RCEdit Studio`) y la automatización física y operativa (`flowRS`) fracasan bajo agentes puros de LLM por razones simétricas:
- En los **repositorios de software**, los bucles de tokens sin restricciones releen `~85%` de archivos estáticos en cada turno [23], dejan escapar el `99.5%` de los mutantes de AST con contexto compartido (`Kit #8`) y vuelven a pagar vatios de inferencia en ediciones recurrentes a menos que los repositorios se eleven a hipergrafos canónicos (`Kit #19` y `Kit #20`).
- En las **canalizaciones de hardware, bioseñales, instrumentación científica y laboratorios húmedos**, permitir que un modelo de lenguaje sin restricciones improvise código pegamento imperativo en `Python` o comandos serie directos expone a daños materiales en equipos, fluctuaciones temporales (*jitter*), errores silenciosos de unidades y salida no consentida de telemetría. `flowRS` resuelve esto confinando la IA estrictamente a la **propuesta de grafos**: cada bloque desciende sobre `28` primitivas deterministas `flowG` con comprobaciones en tiempo de compilación de unidades, frecuencia de muestreo y `WCET`, se ejecuta de manera idéntica en el simulador de navegador sin instalación (`Tier-0`) y en `Rust` nativo compilado `#![no_std]` (`Tier-1`), registra la procedencia en bóvedas locales de segundo cerebro `Folio` v2 + `DeltaDB` y se detiene ante un cerrojo obligatorio de firma humana `SHA-256` antes de tocar pines físicos, tópicos de `ROS 2` o manipuladores de líquidos `SiLA 2`.

---

<div id="4-empirical-verification-i--six-tier-formulaic-dreaming-benchmark-kit-21-protocol-fdm-6tier-v1" class="anchor-alias" aria-hidden="true"></div>

## 4. Verificación empírica I: banco de pruebas de ensoñación formulaica en seis niveles (`Kit #21`, protocolo `FDM-6TIER-v1`)

<div id="41-experimental-setup-and-pre-registered-plant" class="anchor-alias" aria-hidden="true"></div>

### 4.1 Configuración experimental y planta prerregistrada

`Kit #21` (`openie-research-experiments/kits/formulaic-dreaming-mastery/` en el commit `652b5b6`, `Signed Provenance · Self-Checked`) evalúa los seis niveles sobre un banco de pruebas idéntico de control físico no lineal: un manipulador robótico plano de dos eslabones con articulaciones de revolución ($l_1 = 0.30\text{ m}$, $l_2 = 0.28\text{ m}$, masas nominales de eslabón $m_1 = 1.20\text{ kg}$, $m_2 = 0.95\text{ kg}$, amortiguamiento viscoso articular $b = 0.08\text{ N}\cdot\text{m}\cdot\text{s/rad}$, gravedad $g = 9.81\text{ m/s}^2$, saturación de par $|\tau_i| \le 14.0\text{ N}\cdot\text{m}$, horizonte $T = 80$ pasos con $\Delta t = 20\text{ ms}$) encargado de alcanzar `32` poses objetivo salvando un obstáculo cilíndrico en el anillo exterior situado en $(x_{\text{obs}}, y_{\text{obs}}) = (0.34\text{ m}, 0.25\text{ m})$, de radio $r_{\text{obs}} = 0.095\text{ m}$ (`SHA-256 = 3febe574671b506547ee241dfed4dbe9b239125e05863a784997853500cd512c`, `BLAKE3 = d480e563421b9e8a401bf9f22a291a6a9cf702ef1b3beb5725c44a8ba8b76bd9`), bajo una perturbación de masa de carga útil en el extremo de `±18%` ($m_2 \in \{0.82, 1.00, 1.18\}\times m_{2,\text{nom}}$), además de `8` sondas simplécticas conservativas no forzadas (`b = 0`, $\tau = 0$) de conservación de energía a `200` pasos.

La telemetría de potencia en hardware (`measured_j`) se registró en un **NVIDIA Jetson AGX Thor Developer Kit** (`14` núcleos `aarch64`, `Linux 6.8.12-1021-tegra`, `GCC 13.3.0`, `122.86 GiB` de RAM) muestreando tres derivaciones físicas de CC a `~180-185 Hz`: `VIN_CARRIER` de la placa portadora completa (`TI INA238`, `/sys/class/hwmon/hwmon5/power1_input`), `VDD_GPU` (canal 1 de `TI INA3221`) y `VDD_CPU_SOC` (canal 2 de `TI INA3221`). El determinismo entre arquitecturas se verificó en una estación de trabajo **Apple M5 Max** (`18` núcleos lógicos, `Darwin 27.2.0 arm64`, `Clang 21.0.0`, `128.0 GiB` de RAM, `unmetered`). Conforme al `Falsifier 6` de SATB (umbral `<= 5.0%` de deriva en reposo antes y después), la deriva en reposo de `VDD_GPU` fue `0.17% <= 5.0%` (`PASS`: `2.375 W -> 2.371 W`), mientras que `VDD_CPU_SOC` (`25.80 W -> 8.93 W`) y `VIN_CARRIER` (`45.08 W -> 24.58 W`) capturaron la estabilización de frecuencia de CPU posterior a `mmap` tras cargar el punto de control `GGUF` de `5.03 GB`; en consecuencia, se omite la sustracción de reposo `A2` en los rieles que no superan dicho umbral y cada cifra en julios presentada a continuación se reporta como `measured_j` físico bruto sin sustracción.

<div id="42-six-tier-results-jetson-agx-thor-measured_j--apple-m5-max-unmetered" class="anchor-alias" aria-hidden="true"></div>

### 4.2 Resultados en seis niveles (`Jetson AGX Thor` `measured_j` y `Apple M5 Max` `unmetered`)

| Nivel y sustrato | Tamaño de representación | Caudal en Thor (`rollouts/s`) | Apple M5 Max (`rollouts/s`) | `measured_j` bruto en `VIN` (Thor) | `Rollouts / VIN J` en Thor (`measured_j`) | Deriva energética conservativa a `200` pasos | Metas seguras completadas (`0` colisiones) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Nivel 1 · `LLM`** (`Qwen3-8B-Q4_K_M` CUDA `llama-server`) | `5,027,553,280 B` | `0.72` | `0.74` *(registro)* | `2,873.05 J` (`24` despliegues) | **`0.008353`** | N/A (`0.419 m` error EE) | `0 / 16` (`0.0%`) |
| **Nivel 2 · `World Model`** (C99 `-O3` `FP32` `MLP` `6->256->256->4`) | `278,544 B` | `204.16` | `307.62` | `1,078.96 J` (`8,192` despliegues) | **`7.5925`** | **`38.806%`** (`0.507 m` error) | `0 / 32` (`0.0%`) |
| **Nivel 3 · `True Compressed Formulaic Representation`** (AST simbólico) | **`374 B`** | `1,198.27` | `1,577.05` | `11.49 J` (`520` despliegues) | **`45.2476`** | **`0.189%`** (`205.0×` menor) | `0 / 32` *(1 fórmula fija, sin búsqueda)* |
| **Nivel 4 · `Compute`** (C99 `-O3` punto fijo `Q32.32` sin flotantes) | **`374 B`** | `18,145.54` | `20,850.12` | `409.50 J` (`262,144` despliegues) | **`640.1491`** | Exacto en `Q32.32` (`d8dd7d3813f887d4`) | `0 / 32` *(1 fórmula `PD` sin búsqueda)* |
| **Nivel 5 · `Searchable World`** (C99 `-O3` ensoñación código + sim.) | `4,470 B` | `36,731.77` | `41,018.20` | `312.24 J` (`409,600` mundos) | **`1,311.7932`** | Exacto `Q32.32` + aborto temprano `CBF` | **`32 / 32` (`100.0%`, `0` colisiones)** |
| **Nivel 6 · `LUT`** (C99 `-O3` tabla de política $O(1)$ de `65,536` celdas) | `262,144 B` | **`12,730,602.94`** | **`9,536,081.55`** | `9.27 J` (`3.20 × 10^8` consultas) | **`431,345.5815`** (`28.98 nJ`/consulta) | Tabulado del Nivel 5 (`0.982 ns`/consulta) | **`32 / 32` (`100.0%`, `0` colisiones)** |

Cuatro hallazgos empíricos destacan en `receipts/kit21_jetson_thor_measured.json` (`BLAKE3 = 751f39c1...`) y `receipts/kit21_apple_m5_max_unmetered.json` (`BLAKE3 = 96896fcd...`):

1. **Un error neuronal bajo a un paso oculta una deriva catastrófica en el horizonte (Nivel 2 frente a Nivel 3).** Incluso compilado a C99 nativo con `-O3` y cero sobrecarga del intérprete de Python, el modelo del mundo neuronal `MLP` de `278,544 B` logra un limpio `MSE` de entrenamiento a `1` paso de `0.01034`, pero deriva un **`38.806%` en energía mecánica** (`0.5069 m` de error en el efector final, casi el alcance completo de `0.58 m` del brazo) a lo largo de `200` pasos conservativos y resuelve `0 / 32` escenarios con obstáculos de forma segura. La **fórmula simbólica de `374 B` (`BLAKE3 = 0fddca21...`, `744.77×` más pequeña que el Nivel 2 y `13,442,656×` más pequeña que el Nivel 1)** reduce la deriva a `200` pasos hasta **`0.189%`** (`205.0×` menos deriva) mientras ejecuta **`5.96×` más despliegues por julio físico** que la red neuronal compilada en C99.
2. **Determinismo exacto bit a bit en punto fijo entre silicios distintos (Nivel 4).** Descender las ecuaciones simbólicas de `374 B` a C99 en punto fijo `Q32.32` sin punto flotante (`Nivel 4`) acelera la ejecución hasta `18,145.54` despliegues/s (`640.15` despliegues por `measured_j` en `VIN` sobre Thor; `20,850.12` despliegues/s en Apple M5 Max) y produce **exactamente el mismo resumen de traza de estados `FNV-1a` de 64 bits `d8dd7d3813f887d4` a lo largo de `262,144` trayectorias de 80 pasos** tanto en `GCC 13.3.0` (`Linux aarch64`) como en `Clang 21.0.0` (`macOS arm64`).
3. **Por qué el cómputo por sí solo sigue por debajo de un Mundo Buscable (Nivel 4 < Nivel 5).** Obsérvese que el Nivel 3 y el Nivel 4 con una única fórmula de control proporcional-derivativo (`PD`) sin búsqueda siguen obteniendo `0 / 32` en las tareas con obstáculos interpuestos, porque la interpolación recta en el espacio articular barre el anillo del obstáculo. Envolver el Nivel 4 dentro del **Nivel 5 (`Searchable World`)**, explorando `64` **expresiones candidatas de código** no lineales de par calculado + potencial repulsivo + remolino tangencial a través de `2` envolventes robustas de carga útil con aborto temprano analítico de colisión `CBF` y cotas de coste de Simon-Kadane, poda **`307,200` de `409,600` ramas contrafactuales** en el paso medio **`38.93 / 80`** (`15,947,040` pasos exactos tanto en Thor como en M5 Max), elevando el caudal efectivo a **`1,311.79` mundos soñados por `measured_j` en `VIN` (`172.77×` por encima del modelo neuronal del mundo y `157,044.6×` por encima del LLM)** y cerrando **`32 / 32` (`100.0%`)** escenarios de forma segura bajo una incertidumbre de carga útil de `±18%` con **`0` colisiones**.
4. **Liquidación $O(1)$ en nanojulios mediante `LUT` (Nivel 6).** Tabular la política verificada del Nivel 5 en una tabla de búsqueda direccionada por contenido de `65,536` celdas (`262,144 B`) resuelve `320,000,000` consultas en línea (`4,000,000` horizontes equivalentes de 80 pasos) en `314.20 ms` (`0.982 ns`/consulta) a **`28.98 nJ` brutos de `measured_j` en `VIN` (`10.70 nJ` de `measured_j` en `VDD_CPU_SOC`) por consulta**, entregando **`431,345.58` horizontes por `measured_j` en `VIN` (`51,639,600.3×` por encima del `LLM` de Nivel 1 y `56,812.1×` por encima del `World Model` de Nivel 2)** y conservando la finalización sin colisiones en `32 / 32` (`100.0%`) casos.

---

<div id="5-empirical-verification-ii--paired-repository-structuring--multi-gear-crossing-kit-20-protocol-e1-e3-sap-f10-v1" class="anchor-alias" aria-hidden="true"></div>

## 5. Verificación empírica II: estructuración pareada de repositorios y cruce multiengranaje (`Kit #20`, protocolo `E1-E3-SAP-F10-v1`)

En la automatización de software (`RCEdit Studio`), exactamente el mismo principio separa los repositorios fríos de texto no estructurado (`Nivel 1/2`) de los repositorios indexados en un hipergrafo canónico de **Mundo Buscable** (`Nivel 3-6`). Anteriormente, en `Kit #19` (`@ fab4cf5`), evaluar la consulta en frío `G0/G1` sobre `384` solicitudes de extracción existentes (*brownfield*) no estructuradas de GitHub (`C_struct = 0`) arrojó `3 / 384 = 0.78%` (`[0.27%, 2.27%]`), demostrando que el desembolso inicial de estructuración canónica $C_{\text{struct}} > 0$ no puede omitirse.

`Kit #20` (`openie-research-experiments/kits/post-structuring-and-e1-crossing/` en el commit `652b5b6`, manifiesto `SHA-256 = 1ea6e600ed532b7c006b5468a101115347fadc5079f5c4e2fa63fa5b2f7c028b`) somete a prueba directamente ambas mitades de ese corolario bajo las derivaciones de CC de tres rieles de Jetson AGX Thor (`receipts/kit20_jetson_thor_measured.json`, `BLAKE3 = ff08b9da...`):

1. **Vía A: evaluación externa pareada en código existente antes y después de la estructuración (`N = 70` PR en `8` repositorios públicos, `SAP-F10`).** Sobre `70` solicitudes de extracción fusionadas `FAIL_TO_PASS` verificadas por oráculo en vivo en `stretchr/testify`, `expressjs/express`, `tj/commander.js`, `spf13/cobra`, `pallets/werkzeug`, `pallets/click`, `BurntSushi/ripgrep` y `rust-lang/regex` (con `G2..G5` estrictamente desactivados y `Spec ⊥ Impl` + eliminación del `100%` de mutantes de AST impuestas):
   - **`Arm 0` (`C_struct = 0`, en frío sin estructurar):** resuelve **`1 / 70 = 1.43%`** (intervalo de Wilson al `95%` `[0.25%, 7.66%]`; `1 / 25 = 4.00%` en PR de `<= 15 LOC`).
   - **Pasada inicial independiente de estructuración (`C_struct`):** indexa `44,157` hipernodos canónicos, `1,299` grupos de equivalencia de clones y `321` ranuras de guarda de entrada y firma sobre los árboles fuente base (`0` acceso a diferencias de PR, pruebas fallidas o historial de git) en `143.5 ms` a **`0.266 J` brutos de `measured_j` en `VIN`** (`0.090 J` en `VDD_CPU_SOC`).
   - **`Arm 1` (`C_struct > 0`, `G0/G1` tras la estructuración):** resuelve **`8 / 70 = 11.43%`** (Wilson al `95%` `[5.91%, 20.96%]`; **`8 / 25 = 32.00%`** `[17.21%, 51.59%]` en PR acotadas de `<= 15 LOC`), lo que supone una **ganancia pareada de `8.0×` (`7` mejoras discordantes frente a `0` regresiones, prueba exacta bilateral de McNemar $p = 0.015625$)** que cierra defectos de múltiples sentencias y múltiples archivos (`stretchr/testify` `#1337`, `#1362`, `#1485`, `#1681`, `expressjs/express` `#4893`, `#5555`, `#6525` y `tj/commander.js` `#2630`) con `0` llamadas a LLM.
2. **Vía B: cruce multiengranaje de la `Proposition E1` (`N* = 4`) y colapso de tokens de la `Proposition E3` (`M = 125` llegadas `Zipf(0.85)`).** Al enfrentar la generación pura (`Qwen3-8B-Q4_K_M` en CUDA) contra la cascada completa `C_struct + G0..G4` con cristalización inmediata en `G0` a lo largo de `125` llegadas `Zipf(0.85)` (`5` rondas × `25` tareas) en Jetson AGX Thor:
   - El `measured_j` acumulado en `VIN`, los tokens y el coste controlado en derivación a `\$1/MJ` por tarea cerrada verificada (incluido el coste inicial `C_struct = 0.266 J`) cruzan de forma permanente por debajo de la generación pura en **`N* = 4` llegadas** (`662.09 J` frente a `3,657.42 J` de `measured_j` en `VIN` por tarea cerrada = **`5.52×` menos energía por tarea resuelta**, cerrando **`30` frente a `7` tareas**).
   - En las tareas recurrentes una vez cristalizadas en `G0` (`13` aciertos `G0` en las rondas `2-5`), la proporción de tokens cae del `100%` (`67.90 J` de media en `measured_j` de `VIN` en `G4`) a **`0` tokens (`0.0%`)**, mientras que las `95 / 125` llegadas arquitectónicas no cubiertas en repositorios existentes cuantifican el residuo $1 - f$ que requiere síntesis de frontera `G5` y dirección intencional humana.

---

<div id="6-falsification-criteria-and-open-boundaries" class="anchor-alias" aria-hidden="true"></div>

## 6. Criterios de falsación y fronteras abiertas

| ID de falsador | Afirmación sometida a prueba | Condición concreta de refutación | Estado empírico actual (`@ 652b5b6`) |
|---|---|---|---|
| **`FDM-F1`** · *Ordenación estricta de seis niveles en julios* | En dinámicas físicas de múltiples pasos y planificación con obstáculos equiparadas, los despliegues físicos por `measured_j` obedecen `LLM < World Model < Formula < Compute < Searchable World < LUT` | Una replicación externa medida con derivación (`TI INA238` / `INA3221` / `INA260`) observa cualquier inversión de niveles a igualdad de tolerancias de seguridad y horizonte | Respaldado en Jetson AGX Thor (`0.008353 < 7.5925 < 45.2476 < 640.1491 < 1,311.7932 < 431,345.5815` despliegues/`VIN J`) y en caudal sobre Apple M5 Max; se invita a replicación externa independiente ([`/replication/#formulaic-dreaming-mastery`](/replication/#formulaic-dreaming-mastery)) |
| **`FDM-F2`** · *Deriva en el horizonte de los modelos neuronales del mundo* | Los modelos del mundo `MLP` densos sin restricciones presentan deriva superlineal de energía conservativa en comparación con fórmulas simbólicas comprimidas de tamaño en bytes igual o menor | Un `MLP` denso en punto flotante sin estructura simbólica de conservación incrustada iguala o supera la deriva energética del `0.189%` a `200` pasos de la fórmula de `374 B` con un tamaño de representación `<= 374 B` | El Nivel 2 (`278,544 B`) deriva un `38.806%` frente al `0.189%` del Nivel 3 (`374 B`) (brecha de `205.0×`); las distribuciones previas neuronales simplécticas híbridas (`HNN`/`LNN`) reducen la deriva cuando las coordenadas son canónicas, motivando la extracción de fórmulas de Nivel 3 en plantas parcialmente observadas |
| **`FDM-F3`** · *Compuerta de actuación en hardware (`flowRS` y `HIL`)* | Cero mutaciones agénticas no aprobadas de grafos o acciones fuera de envolvente de `LUT` de Nivel 6 alcanzan buses físicos de hardware sin superar comprobaciones deterministas `CBF`/`WCET` y firma humana `SHA-256` | Cualquier instrucción adversaria, fallo espurio de sensor o frontera de cuantización de `LUT` desencadena una escritura física no aprobada o una colisión en hardware de banco | `0 / 32` colisiones en `Kit #21` en los Niveles 5 y 6 bajo `±18%` de incertidumbre de carga útil; los ensayos de campo con brazos robóticos físicos reales y laboratorios húmedos `SiLA 2` más allá de `MuJoCo` y la simulación de banco siguen siendo fronteras abiertas activas |
| **`FDM-F4`** · *Regímenes deformables, turbulentos y parcialmente observados* | La compresión formulaica (`Pattern-Lang` + `MathGround` + `openIE CAD`) se extiende más allá de mecanismos articulados rígidos mediante cierres residuales híbridos | Escenas granulares, de fluidos turbulentos o de contacto con tejidos donde ningún cierre analítico compacto alcanza una precisión aceptable a múltiples pasos sin un residuo aprendido | **Frontera explícita de alcance:** la cinemática rígida, los circuitos `SPICE`, el `FEA` lineal o modal y los protocolos discretos se comprimen limpiamente en fórmulas exactas; la turbulencia de alto número de Reynolds y la percepción deformable requieren codificadores neuronales `JEPA` (`Nivel 2`) que alimenten invariantes formulaicos de conservación (`Nivel 3`) en lugar de descartar cualquiera de ambos |

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias

<ol data-refs>
<li>R. S. Sutton, "Dyna, an integrated architecture for learning, planning, and reacting," <i>ACM SIGART Bulletin</i> 2(4), pp. 160-163, 1991. doi:10.1145/122344.122377</li>
<li>D. Ha and J. Schmidhuber, "World Models," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 31, 2018. arXiv:1803.10122.</li>
<li>NVIDIA, "Cosmos World Foundation Model Platform for Physical AI," technical report, 2025. https://arxiv.org/abs/2501.03575</li>
<li>J. Parker-Holder et al., "Genie 2: A large-scale foundation world model," and DeepMind interactive world-model technical reports, Google DeepMind, 2024-2026. https://deepmind.google/discover/blog/genie-2-a-large-scale-foundation-world-model/</li>
<li>D. Hafner, J. Pasukonis, J. Ba, and T. Lillicrap, "Mastering Diverse Domains through World Models (DreamerV3)," <i>Nature</i>, 2025 (preprint 2023). arXiv:2301.04104.</li>
<li>M. Assran et al., "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning," Meta FAIR, 2025. arXiv:2506.09985.</li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>S. Greydanus, M. Dzamba, and J. Yosinski, "Hamiltonian Neural Networks," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 32, 2019. arXiv:1906.01563.</li>
<li>M. Cranmer, S. Greydanus, S. Hoyer, P. Battaglia, D. Spergel, and S. Ho, "Lagrangian Neural Networks," in <i>ICLR Workshop on Integration of Deep Neural Models and Differential Equations</i>, 2020. arXiv:2003.04630.</li>
<li>S. L. Brunton, J. L. Proctor, and J. N. Kutz, "Discovering governing equations from data by sparse identification of nonlinear dynamical systems (SINDy)," <i>Proceedings of the National Academy of Sciences (PNAS)</i> 113(15), pp. 3932-3937, 2016. doi:10.1073/pnas.1517384113</li>
<li>S.-M. Udrescu and M. Tegmark, "AI Feynman: A physics-inspired method for symbolic regression," <i>Science Advances</i> 6(16), eaay2631, 2020. arXiv:1905.11481.</li>
<li>K. Ellis et al., "DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning," in <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pp. 835-850, 2021. arXiv:2006.08381.</li>
<li>B. Romera-Paredes et al., "Mathematical discoveries from program search with large language models (FunSearch)," <i>Nature</i> 625, pp. 468-475, 2024 (published online December 2023). doi:10.1038/s41586-023-06924-6</li>
<li>T. H. Trinh, Y. Wu, Q. V. Le, H. He, and T. Luong, "Solving olympiad geometry without human demonstrations (AlphaGeometry)," <i>Nature</i> 625, pp. 476-482, 2024. doi:10.1038/s41586-023-06747-5</li>
<li>Genesis Authors, "Genesis: A Generative and Universal Physics Engine for Robotics and Beyond," 2024-2025. https://genesis-embodied-ai.github.io/</li>
<li>E. Todorov, T. Erez, and Y. Tassa, "MuJoCo: A physics engine for model-based control," in <i>IEEE/RSJ IROS</i>, pp. 5026-5033, 2012, and Google DeepMind <i>MuJoCo XLA (MJX) / Warp</i> GPU acceleration documentation, 2024-2026.</li>
<li>Y. Umuroglu, Y. Akhauri, N. J. Fraser, and M. Blott, "LogicNets: Co-Designed Neural Networks and Circuits for Extreme-Throughput Applications," in <i>30th International Conference on Field-Programmable Logic and Applications (FPL)</i>, pp. 291-297, 2020. arXiv:2004.03021.</li>
<li>F. Petersen, C. Borgelt, H. Kuehne, and O. Deussen, "Deep Differentiable Logic Gate Networks," in <i>Advances in Neural Information Processing Systems (NeurIPS)</i> 35, 2022. arXiv:2206.04140.</li>
<li>Open Interface Engineering, "Downward LUT6 Compilation in a Mixture of Limits Cascade," <code>openIE-dev/lut-adapt-ai</code> v4.0 commit <code>ac0346b</code>, 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>A. D. Ames, S. Coogan, M. Egerstedt, G. Notomista, K. Sreenath, and P. Tabuada, "Control Barrier Functions: Theory and Applications," in <i>18th European Control Conference (ECC)</i>, pp. 3420-3431, 2019. arXiv:1903.11199.</li>
<li>H. A. Simon and J. B. Kadane, "Optimal problem-solving search: All-or-none solutions," <i>Artificial Intelligence</i> 6(3), pp. 235-247, 1975. doi:10.1016/0004-3702(75)90002-8</li>
<li>M. Horowitz, "Computing's energy problem (and what we can do about it)," in <i>IEEE International Solid-State Circuits Conference (ISSCC)</i>, pp. 10-14, 2014. doi:10.1109/ISSCC.2014.6757323</li>
<li>L. Bai, Z. Huang, and X. Wang, "How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks," 2026. arXiv:2604.22750.</li>
<li>Open Interface Engineering, "Standalone Apache-2.0 Replication Kits #19, #20, and #21," <code>openIE-dev/openie-research-experiments</code> commit <code>652b5b6</code>, 2 December 2026. <a href="/replication/">/replication/</a></li>
</ol>
