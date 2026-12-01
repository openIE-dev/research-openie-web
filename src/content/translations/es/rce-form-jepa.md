---
title: "FormJEPA: modelos de mundo de programas canónicos sin colapso, entrenamiento federado y verificación de actuadores en lazo cerrado"
deck: "FormJEPA entrena una Arquitectura Predictiva de Incrustación Conjunta de dos niveles sobre representaciones canónicas de programas De Bruijn y trazas de ejecución deterministas mediante regularización de varianza-invarianza-covarianza y un codificador objetivo con momento. En una ejecución federada heterogénea de 4 nodos (macOS Apple Silicon, Linux x86-64, Linux aarch64 Tegra y Windows 11 x86-64), la evaluación reservada sobre 96 especificaciones no vistas alcanza un rango efectivo de valores singulares de 23,99 sobre 24, una exhaustividad de régimen del 97,92 por ciento, 96 de 96 síntesis verificadas de programas completos y cero admisiones falsas escapadas, extendiéndose a 35 módulos de grafos de llamadas multifunción, 1.280 de 1.280 operaciones de biblioteca estándar aisladas por capacidades en G0, recibos measured_j por derivación de riel de corriente continua en Linux Tegra y verificación de actuadores MuJoCo 4.0.1 en lazo cerrado a 500 Hz."
lang: "es"
source: "rce-form-jepa"
complete: true
---

<div id="formjepa-non-collapse-canonical-program-world-models-federated-training-and-closed-loop-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

*Revisión 058c0f3e, 30 de noviembre de 2026. Implementación pública de referencia: [openIE-dev/rce](https://github.com/openIE-dev/rce) en los commits `8efcd0b0` y `258cbb11` (`competence-catalog`: `src/form_jepa.rs`, `src/repo_jepa.rs`, `src/hil_mujoco.rs`, `src/runtime.rs`, `src/energy.rs`, `data/thor-ina3221-shunt-receipts.json` y `assets/mujoco/rce_actuator_cell/model.xml`). Estudios complementarios y mapa interactivo: [El Reality Code Engine](/papers/rce/), [Codificación de Mundos](/papers/rce-jepa/) y [The Language Constellation](/constellation/) (`270 / 270` lenguajes medidos por gramática al `100.0%` de cobertura de nodos con nombre en `12,117` lenguajes catalogados).*

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

La mayoría de los generadores neuronales de código proyectan tokens superficiales sobre tokens superficiales, lo que obliga a un modelo aprendido a redescubrir la equivalencia bajo renombrado de variables, la puntuación sintáctica y la semántica de ejecución hacia adelante a partir de corpus textuales. Este estudio evalúa una división alternativa del trabajo dentro del sustrato de competencias del Reality Code Engine (RCE): dado que la semántica de ejecución hacia adelante de la representación intermedia de destino es determinista y ejecutable, un modelo aprendido solo necesita orientar la búsqueda inversa en un espacio de representación canónico y libre de identificadores, mientras una compuerta determinista de repetición y especificación decide la admisión.

La implementación de referencia (`HierFormJepa` y `RepoFormJepa` en `competence-catalog`) acopla una Arquitectura Predictiva de Incrustación Conjunta de dos niveles (clasificador de régimen más predictor latente continuo) con Regularización de Varianza-Invarianza-Covarianza (`VICReg`) y un codificador objetivo por media móvil exponencial (`EMA`) ($\tau = 0.96$). Los vectores latentes clasifican y parametrizan plantillas candidatas y bucles de síntesis guiada por contraejemplos; nunca se decodifican directamente en texto no verificado. En una ejecución heterogénea de promediado federado (`FedAvg`) en 4 nodos sobre 480 pares de entrenamiento y 96 especificaciones reservadas que abarcan 8 regímenes algorítmicos, el modelo global mantiene un rango efectivo de valores singulares de `23.99 / 24.0`, una desviación estándar mínima por dimensión de `0.2737`, una separación media de energía de `11.0x` entre pares positivos y pares no coincidentes (`0.01083` frente a `0.11918`), una precisión de régimen del `97.92%` (`94/96`), una síntesis de programas completos verificada por repetición y especificación de `96/96` (`100.0%`), y `0` admisiones falsas escapadas ante entradas contradictorias. La misma arquitectura se extiende a grafos de llamadas multifunción políglotas (`35/35` módulos verificados, `0.0` de deriva de representación bajo renombrados en Rust, Python y C), ejecución en proceso de la biblioteca estándar (`1,279 / 1,280` operaciones sin privilegios y `1,280 / 1,280` = `100.0%` bajo `CapSandbox` determinista en `G0`), telemetría `measured_j` por derivación física de riel de corriente continua en Linux Tegra (`0.164 uJ` brutos / `9.17 nJ` dinámicos netos por consulta en `G0` frente a `3.62 J` brutos / `0.357 J` dinámicos netos por síntesis en frío de `RepoFormJepa`, una reducción de `38.9M x` en julios dinámicos al repetir en `G0`), y verificación de actuadores con simulación en el lazo en MuJoCo `4.0.1` en lazo cerrado a `500 Hz` (`4/4` episodios que convergen dentro de `0.48 mm` bajo una fuerza pico de `6.90 N` y una presión pico de `8,625 Pa`).

**En palabras sencillas**

1. Los modelos de código ordinarios gastan capacidad adivinando nombres de variables y reglas sintácticas. FormJEPA elimina primero los nombres de variables y de funciones auxiliares, de modo que programas equivalentes en Rust, Python y C se proyectan exactamente sobre el mismo punto estructural.
2. En lugar de generar código a ciegas a partir de un vector oculto, FormJEPA predice dónde se sitúa una solución en el espacio estructural, propone programas candidatos con bucles, ramificaciones y llamadas auxiliares, y pone a prueba cada candidato ejecutándolo realmente frente a los ejemplos e invariantes exigidos. Si ningún candidato supera todas las comprobaciones, el sistema se abstiene en lugar de adivinar.
3. Una vez resuelta y comprobada una especificación, el programa verificado se indexa mediante su firma canónica para que las solicitudes repetidas o parafraseadas se resuelvan por búsqueda directa en tabla en microjulios en lugar de repetir la búsqueda.

<div id="terms-and-labels" class="anchor-alias" aria-hidden="true"></div>

## Términos y etiquetas

<ul id="terms">
<li>RCE: Reality Code Engine, la representación intermedia determinista y el entorno de ejecución estudiados en los artículos complementarios de este sitio</li>
<li>JEPA, I-JEPA, V-JEPA: Arquitectura Predictiva de Incrustación Conjunta (Joint-Embedding Predictive Architecture), Image-JEPA y Video-JEPA, arquitecturas de modelos de mundo autosupervisados que predicen representaciones objetivo en lugar de tokens superficiales o píxeles sin procesar</li>
<li>VICReg: Regularización de Varianza-Invarianza-Covarianza (Variance-Invariance-Covariance Regularization), un objetivo no contrastivo que evita el colapso de representaciones sin bancos de memoria de pares negativos</li>
<li>BYOL, EMA: Bootstrap Your Own Latent y media móvil exponencial (exponential moving average), estabilización del codificador objetivo mediante actualizaciones de parámetros con momento</li>
<li>CEGIS, MPC: síntesis inductiva guiada por contraejemplos (counterexample-guided inductive synthesis) y control predictivo basado en modelos (model-predictive control)</li>
<li>EARS, WHEN, THE, SYSTEM, SHALL, RETURN: Sintaxis de Enfoque Sencillo para Requisitos (Easy Approach to Requirements Syntax) y sus palabras clave de cláusula en mayúsculas (`WHEN ... THE SYSTEM SHALL RETURN ...`)</li>
<li>CE: pérdida de clasificación por entropía cruzada (cross-entropy)</li>
<li>AST, IR, CFG: árbol de sintaxis abstracta, representación intermedia y grafo de flujo de control</li>
<li>SHA, UTF, JSON, XML: Algoritmo de Hash Seguro (`SHA-256`), Formato de Transformación Unicode (`UTF-8`), JavaScript Object Notation y Extensible Markup Language</li>
<li>SVD: descomposición en valores singulares, utilizada aquí para medir el rango efectivo latente</li>
<li>FedAvg: Promediado Federado (Federated Averaging) entre nodos de entrenamiento distribuidos sin centralizar trazas de código fuente sin procesar</li>
<li>G0, G1, G2, G3: niveles de la cascada en `competence-catalog`, desde la búsqueda direccionada por contenido en `G0` (suelo declarado de `1 uJ`) hasta la reparación acotada y la propuesta `JEPA` aprendida</li>
<li>CPU, SoC, OS, RAPL, AMD, AI, NVIDIA, AGX: unidad central de procesamiento, sistema en chip, sistema operativo, contadores de energía en hardware Running Average Power Limit, Advanced Micro Devices (`Ryzen AI`), inteligencia artificial, NVIDIA Corporation y plataforma embebida Jetson `AGX`</li>
<li>INA3221, INA238, TI, DC, GPU, MSS, SYS, VIN: derivación de módulo de 3 canales `INA3221` de Texas Instruments (`VDD_GPU`, `VDD_CPU_SOC_MSS`, `VIN_SYS_5V0`) y derivación de entrada de placa portadora `INA238` (`VIN_CARRIER_TOTAL`) sobre rieles de corriente continua</li>
<li>ARM64, RV64IM, ELF64, PASS: conjunto de instrucciones Arm de 64 bits, perfil de enteros y multiplicación de RISC-V de 64 bits, Formato Ejecutable y Enlazable de 64 bits y superación de comprobación de umbral</li>
<li>L1, L2, L3: niveles de telemetría de placa/riel (`L1`), encapsulado/chip (`L2`) y por proceso (`L3`) (`measured_j` por derivación de riel de CC `TI INA3221` y `TI INA238` en Jetson AGX Thor; `reported_j` mediante `IOReport` y `RAPL` en M5 Max y Ryzen AI Max+ 395)</li>
<li>MJCF, HIL, SIL, PD: formato de modelo XML de MuJoCo, hardware en el lazo (hardware-in-the-loop), simulación en el lazo (simulation-in-the-loop) y control por realimentación proporcional-derivativo</li>
<li>ISO, TS, IEC, EU: Organización Internacional de Normalización, Especificación Técnica (`ISO/TS 15066`), Comisión Electrotécnica Internacional (`IEC 61508`) y Reglamento `2023/1230` de la Unión Europea</li>
<li>PRNG, CI, MSRV: generador determinista de números pseudoaleatorios, integración continua y versión mínima soportada de Rust</li>
</ul>

Cuatro clases de telemetría permanecen estrictamente separadas (`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered`) a lo largo de todo este estudio:

- **Derivación física (`measured_j`: rieles de CC `L1` / `L2`)** denota lecturas integradas de tensión por corriente procedentes de `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0` en `/sys/class/hwmon/hwmon5`) y `TI INA238` (`VIN_CARRIER_TOTAL` en `/sys/class/hwmon/hwmon6`, registradas por separado y nunca sumadas con `INA3221`) en `NVIDIA Jetson AGX Thor` (`data/thor-ina3221-shunt-receipts.json`), condicionadas por `Falsifier 6` (deriva de línea base en reposo anterior/posterior `<= 5.0%` tras una estabilización del gobernador de `2,200 ms`).
- **Medido (recuentos, tiempos de reloj y trayectorias de simulación)** denota recuentos exactos de pruebas, valores singulares, duraciones de tiempo real y trayectorias deterministas de estado y fuerza en MuJoCo `4.0.1` reproducidas al ejecutar la batería pública de pruebas.
- **Reportado (`reported_j`: contadores de hardware `L2`)** denota lecturas de contadores de energía en chip procedentes de `IOReport` de Apple Silicon en `M5 Max` y `powercap` `intel-rapl` / `amd-rapl` de Linux en `AMD Ryzen AI Max+ 395`.
- **Declarado (`est_uj`)** denota constantes enteras analíticas de coste de engranaje (`1 uJ` para búsqueda por hash en `G0`, `5,000 uJ` para propuesta en frío) transportadas en estructuras de recibo para un ordenamiento determinista.

<div id="1-related-work-and-architectural-motivation" class="anchor-alias" aria-hidden="true"></div>

## 1. Trabajo relacionado y motivación arquitectónica

Las Arquitecturas Predictivas de Incrustación Conjunta predicen la representación de una señal objetivo a partir de una señal de contexto dentro del espacio latente, en lugar de reconstruir píxeles o tokens sin procesar (LeCun, 2022; Assran et al., 2023; Bardes et al., 2024). En dominios visuales y corporizados (`I-JEPA`, `V-JEPA 2`), tanto el codificador como la dinámica hacia adelante del entorno deben aprenderse a partir de observaciones porque el mundo físico subyacente solo se observa parcialmente. Análisis recientes de modelos generativos latentes muestran asimismo que entrenar un decodificador directo de tokens o píxeles sobre una representación `JEPA` congelada degrada la calidad de generación a menos que el espacio latente se regularice explícitamente para la inversión, lo que motiva aquí la regla de que los vectores latentes clasifiquen y orienten la búsqueda en lugar de emitir directamente código sin verificar.

La síntesis de programas ocupa un régimen distinto: la semántica de transición hacia adelante de una representación intermedia bien definida (`Stmt` y el entorno de ejecución de `RCE`) es exacta, determinista y rápida de ejecutar. Esto conecta la planificación mediante modelos de mundo directamente con dos tradiciones consolidadas de síntesis:

1. **Síntesis Inductiva Guiada por Contraejemplos (`CEGIS`)** (Solar-Lezama et al., 2006; Alur et al., 2013), en la que un sintetizador propone una implementación candidata y un verificador o bien la acepta o bien devuelve una entrada testigo concreta en la que la candidata falla.
2. **Aprendizaje de bibliotecas y abstracción vigilia-sueño** (Ellis et al., 2021, *DreamCoder*; Bowers et al., 2023, *Stitch*), en la que las soluciones verificadas se comprimen en abstracciones reutilizables y componibles para que las tareas posteriores requieran una búsqueda menos profunda.

`FormJEPA` combina estas vertientes:

- **Codificador objetivo con varianza nula ante el renombrado alfa.** Los procedimientos fuente se someten a elevación hacia árboles `Stmt` canónicos (`Let`, `Assign`, `If`, `While`, `Return`, más `LetFn`, `LetCall` y `Call` en el ámbito de módulo), se normalizan a índices posicionales de De Bruijn y se evalúan sobre vectores sonda deterministas. Renombrar variables locales o funciones auxiliares deja el vector de características objetivo idéntico hasta la precisión de máquina en punto flotante (deriva de Manhattan `0.0`).
- **Entrenamiento autosupervisado sin colapso.** Los codificadores de contexto leen especificaciones estructuradas de intención (cláusulas `EARS`, firmas de sondas y tokens en lenguaje natural) y predicen tanto una distribución gruesa de `8` regímenes algorítmicos como un vector latente continuo de `24` dimensiones. El entrenamiento minimiza la invarianza de `VICReg`, la varianza con bisagra ($\gamma = 0.30$) y las penalizaciones de covarianza fuera de la diagonal (Bardes, Ponce y LeCun, 2022) frente a un codificador objetivo `EMA` con momento ($\tau = 0.96$, Grill et al., 2020).
- **`MPC` + `CEGIS` orientados por latentes bajo una compuerta de repetición.** Dada una especificación, el predictor ordena los regímenes estructurales, inicializa cotas afines y de bucle mediante interpolación de testigos en forma cerrada, despliega programas `Stmt` candidatos más mutaciones de un solo paso frente a todas las sondas testigo e invariantes `EARS`, y admite un candidato si y solo si supera todas las comprobaciones. Los programas admitidos cristalizan en una tabla de firmas en `G0`.

<div id="2-non-collapse-objective-and-canonical-representation" class="anchor-alias" aria-hidden="true"></div>

## 2. Objetivo sin colapso y representación canónica

Sea $x$ una especificación de intención (`IntentSpec`: resumen en lenguaje natural, cláusulas `EARS` y sondas testigo de entrada-salida) e $y$ una implementación verificada (`Stmt`). El codificador de contexto en línea $f_\theta$ proyecta $x$ sobre logits de régimen $g_\theta(x) \in \mathbb{R}^8$ y una representación continua $\hat{z} = p_\theta(f_\theta(x)) \in \mathbb{R}^D$ ($D = 24$). El codificador objetivo $f_\xi$, actualizado por media móvil exponencial $\xi \leftarrow \tau \xi + (1 - \tau)\theta$ con $\tau = 0.96$, proyecta el programa canonizado $y$ sobre $z = f_\xi(y) \in \mathbb{R}^D$.

Sobre un lote $Z = [z_1, \dots, z_B]^\top \in \mathbb{R}^{B \times D}$ y predicciones $\hat{Z} = [\hat{z}_1, \dots, \hat{z}_B]^\top$, el objetivo de entrenamiento combina cuatro términos:

$$
\mathcal{L}(\theta) = \lambda_{\text{inv}} \frac{1}{B} \sum_{i=1}^{B} \|\hat{z}_i - \text{sg}(z_i)\|_2^2 + \lambda_{\text{var}} \frac{1}{D} \sum_{d=1}^{D} \max\!\left(0, \gamma - \sqrt{\text{Var}(\hat{Z}_{:,d}) + \varepsilon}\right) + \lambda_{\text{cov}} \frac{1}{D} \sum_{d \neq d'} \text{Cov}(\hat{Z})_{d,d'}^2 + \lambda_{\text{reg}} \mathcal{L}_{\text{CE}}(g_\theta(x), r(y))
$$

donde $\text{sg}(\cdot)$ detiene los gradientes a través de la rama objetivo con momento, $\gamma = 0.30$ impone dispersión por dimensión, la covarianza fuera de la diagonal decorrelaciona las coordenadas latentes y $\mathcal{L}_{\text{CE}}$ supervisa los `8` regímenes estructurales (`LinearAffine`, `RatioDifference`, `ClampFloorCeiling`, `PiecewiseBranch`, `BoundedLoopSum`, `QuadraticPolynomial`, `DiscreteControlPD` y `Modular Bitwise`).

Para auditar cuantitativamente el colapso de representación, sean $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_D \ge 0$ los valores singulares de la matriz centrada de incrustaciones reservadas. Las probabilidades singulares normalizadas $p_k = \sigma_k / \sum_{j=1}^{D} \sigma_j$ definen el rango efectivo espectral (Roy y Vetterli, 2007):

$$
\text{erank}(Z) = \exp\!\left(-\sum_{k=1}^{D} p_k \ln p_k\right) \in [1, D]
$$

Un codificador colapsado concentra la varianza en una o unas pocas direcciones ($\text{erank} \ll D$), mientras que una incrustación isotrópica de rango completo se aproxima a $D = 24.0$.

<div id="3-heterogeneous-4-node-federated-training-fedavg" class="anchor-alias" aria-hidden="true"></div>

## 3. Entrenamiento federado heterogéneo en 4 nodos (`FedAvg`)

Dado que las representaciones objetivo dependen únicamente de la estructura canónica de De Bruijn y de trazas de sondas deterministas, clientes que mantienen repositorios privados de código fuente en distintos lenguajes pueden entrenar copias locales de `FormJEPA` y agregar pesos mediante Promediado Federado (`FedAvg`, McMahan et al., 2017) sin intercambiar identificadores fuente ni código sin procesar.

Un corpus de `480` pares (`60` pares verificados de especificación y programa en cada uno de los `8` regímenes) se particionó entre `4` máquinas físicas (`120` pares locales por nodo, `3` rondas de comunicación `FedAvg`, `4` épocas locales por ronda) junto con un conjunto reservado disjunto de `96` especificaciones no vistas (`12` por régimen):

| Nodo | Hardware y SO | Arquitectura | Tiempo real de entrenamiento local | Energía de entrenamiento local (`reported_j`) | Consulta `G0` frente a comprobación de 3 etapas (`reported_j`) |
|---|---|---|---|---|---|
| Nodo 1 | Apple MacBook Pro (`M5 Max`, `macOS`) | `aarch64` | `0.021 s` (`3` rondas) | `949,594 uJ` (`0.950 J`, `IOReport`) | `39.19 uJ` vs `202,714 uJ` (`5,172.3x`) |
| Nodo 2 | Estación de trabajo Framework (`AMD Ryzen AI Max+ 395`, `Linux`) | `x86_64` | `0.024 s` (`3` rondas) | `3,006,663 uJ` (`3.007 J`, `RAPL`) | `107.44 uJ` vs `648,510 uJ` (`6,035.9x`) |
| Nodo 3 | NVIDIA Jetson AGX Thor (`Linux` Tegra) | `aarch64` | `0.025 s` (`3` rondas) | Privilegio de contador no habilitado en la ejecución | Resumen `SHA-256` exacto bit a bit verificado |
| Nodo 4 | Estación de trabajo Intel Core i7 (`Windows 11 Pro`) | `AMD64` (`x86_64`) | `0.027 s` (`3` rondas) | Privilegio de contador no habilitado en la ejecución | Resumen `SHA-256` exacto bit a bit verificado |

Sobre las `96` especificaciones reservadas no vistas, el modelo `FedAvg` agregado alcanzó las siguientes métricas medidas:

| Métrica sobre `96` especificaciones reservadas no vistas | Valor medido | Umbral sin colapso / de seguridad |
|---|---|---|
| Rango efectivo espectral $\text{erank}(Z)$ | `23.99 / 24.0` | `>= 18.0` |
| Desviación estándar mínima por dimensión | `0.2737` | `>= 0.25` |
| Energía latente media de pares positivos $\|\hat{z} - z\|_2^2$ | `0.01083` | `< 0.03` |
| Energía latente media de pares negativos (pares no coincidentes) | `0.11918` (razón `11.0x`) | `> 3.0x` energía positiva |
| Precisión top-1 de régimen estructural | `97.92%` (`94 / 96`) | `>= 85.0%` |
| Exhaustividad top-3 de régimen (`Recall@3`) | `97.92%` (`94 / 96`) | `>= 95.0%` |
| Síntesis de programa completo verificada por repetición + `EARS` | `100.0%` (`96 / 96`) | `>= 90.0%` |
| Admisiones falsas escapadas en especificaciones contradictorias | `0` | `0` (compuerta estricta) |

Incluso en las `2 / 96` especificaciones en las que la clasificación de régimen top-1 situó al régimen verdadero en segundo lugar, el despliegue acotado de `MPC` sobre los regímenes mejor clasificados encontró y verificó por repetición una implementación exacta (`96 / 96`), mientras que los conjuntos de testigos contradictorios (`WHEN x = 2 RETURN 4` emparejado con `WHEN x = 2 RETURN 9`) fueron rechazados de forma determinista (`0` admisiones falsas).

<div id="4-scaling-to-multi-function-call-graphs-repoformjepa" class="anchor-alias" aria-hidden="true"></div>

## 4. Escalado a grafos de llamadas multifunción (`RepoFormJepa`)

La síntesis de un único procedimiento deja abierta la cuestión de si la codificación objetivo canónica sobrevive en módulos multifunción con llamadas internas a funciones auxiliares. `src/repo_jepa.rs` extiende la elevación, la codificación canónica y la composición guiada por `JEPA` a módulos multiprocedimiento (`Stmt::LetFn`, `Stmt::LetCall`, `Stmt::Call`):

1. **Elevación multifunción políglota (`lift_repo_module`).** Los módulos escritos en Rust (`pub fn` / `fn` con anotaciones de tipos), Python (`def`) y C (funciones `int` / `long`) se elevan a un grafo de llamadas `Stmt` ejecutable y unificado, analizado mediante extracción de aristas de llamada `xref`.
2. **Invarianza alfa del grafo de llamadas (`encode_repo_module_raw`).** Una representación de módulo de `48` dimensiones combina histogramas de construcciones, espectros de grado de entrada del grafo de llamadas, profundidad de cadena y trazas de ejecución deterministas de De Bruijn. En una canalización de 2 funciones auxiliares más llamador implementada en Rust (`scale_step` -> `floor_zero`), Python (`helper_one` -> `helper_two`) y C (`f_a` -> `f_b`) con identificadores distintos de parámetros y funciones auxiliares, la distancia de Manhattan por pares entre representaciones es `< 10^-12` (`0.0` de deriva medida) y `repo_structural_key` produce el mismo resumen `SHA-256` en los tres lenguajes.
3. **Síntesis componible de funciones auxiliares (`RepoFormJepa`).** La combinación de competencias auxiliares verificadas (`clamp0`, `abs_val`, `min2`, `tri_sum`, `sq_term`) con código de enlace del llamador sintetizado sobre sondas testigo e invariantes `EARS` admitió `35 / 35` (`100.0%`) módulos multifunción que abarcan `>= 70` aristas estáticas de llamada con `0` admisiones falsas escapadas. Las especificaciones repetidas parafraseadas acertaron en la caché `G0` con `0` evaluaciones de candidatos (`12 / 12` comprobaciones de repetición).

<div id="5-general-g0-standard-library-executor-closure-and-physical-ina3221-dc-shunt-measured_j" class="anchor-alias" aria-hidden="true"></div>

## 5. Cierre general del ejecutor de biblioteca estándar en `G0` y `measured_j` por derivación física de CC `INA3221`

Para que la competencia cristalizada se ejecute sin invocar un compilador externo ni un modelo neuronal, el puente de ejecución en proceso (`RuntimeBridge::call_general` en `src/runtime.rs`) debe serializar argumentos JSON hacia Formas tipadas de `RCE` en toda la biblioteca estándar (`1,280` operaciones públicas en `data/stdlib-basis-index.json`).

La ampliación de `struct-registry.json` (`173` estructuras de biblioteca estándar que incluyen el sistema de archivos virtual `Fs`, `Rng` determinista, `Ratchet`, `Event` y `Client`), `kind-registry.json` (`23` tipos suma recursivos con ordenamiento determinista de constructores mediante `BTreeMap` y resolución de módulos calificada por sufijo para `events.Jv`, `linalg.Mat`, `xml.Xml`, `enc.JsonDoc` y `enc.Cbor`), la conversión de `Map[K, V]` y `Option[T]`, la instanciación de retornos genéricos no ligados (`()->Plan[T0]`, `()->Deque[T0]`, `()->OrdMap[K,V]`), las guardas contra ocultamiento de tipos en el módulo llamador y las políticas explícitas de anfitrión `CapSandbox` (`src/runtime.rs`, commit `258cbb11`) llevaron la auditoría activa en proceso `sweep_coverage` a:

- **`1,279 / 1,280` (`99.92%`) operaciones de la biblioteca estándar ejecutadas en proceso bajo `CapSandbox::unprivileged()`**, donde únicamente `rand.det.from_entropy` (`Cap[Entropy]`) es rechazada de forma determinista con `capability refused: missing Cap[Entropy]`.
- **`1,280 / 1,280` (`100.00%`) operaciones de la biblioteca estándar cubiertas bajo `CapSandbox::deterministic_fixture()`**, compuestas por `988` operaciones que devuelven valores concretos convertidos y `292` operaciones que ejercitan trampas deterministas de dominio (`DivisionByZero`, `BadSeed`, `FsErr`, guardas de precondición), con `0` operaciones sin cubrir.

Para anclar la razón de cristalización `G3 -> G0` en rieles físicos de corriente continua (`measured_j`), `examples/thor_shunt_bench.rs` (`data/thor-ina3221-shunt-receipts.json` en `258cbb11`) muestreó la derivación de módulo de 3 canales `TI INA3221` (`VDD_GPU + VDD_CPU_SOC_MSS + VIN_SYS_5V0`) y la derivación independiente de placa portadora `TI INA238` en `NVIDIA Jetson AGX Thor` (`Linux 6.8.12-1021-tegra aarch64`) tras una estabilización del gobernador de `2,200 ms` antes de ventanas de reposo anterior y posterior de `400 ms`:

| Carga de trabajo en Jetson AGX Thor (`measured_j` por derivación de módulo `TI INA3221`) | Actos | Deriva en reposo pre/post (`Falsifier 6 <= 5.0%`) | `measured_j` bruto de módulo por acto | `measured_j` dinámico neto de módulo por acto | `measured_j` de ventana bruta en portadora `TI INA238` (separado) |
|---|---|---|---|---|---|
| Consulta individual en `G0` (`150,000` lotes de `1,000` = `150M` consultas) | `150,000,000` | `0.21%` (`PASS`) | `0.164 uJ` (`163.87 nJ`) | `0.00917 uJ` (`9.17 nJ`) | `34.78 J` (`1.193 s`) |
| Compilación soberana de 4 artefactos (`ARM64` + `x86-64` + `RV64IM` + `ELF64`) | `20,000` | `3.04%` (`PASS`) | `1,102.81 uJ` (`1.103 mJ`) | `59.84 uJ` | `31.62 J` (`1.061 s`) |
| Síntesis en frío de grafo de llamadas multifunción con `RepoFormJepa` | `25` | `0.00%` (`PASS`) | `3,618,674 uJ` (`3.619 J`) | `357,259 uJ` (`0.357 J`) | `125.15 J` (`4.188 s`) |
| Certificación de gemelo de actuador en lazo cerrado a `500 Hz` (`hil::certify`) | `25` | `0.88%` (`PASS`) | `3,817,783 uJ` (`3.818 J`) | `360,995 uJ` (`0.361 J`) | `131.75 J` (`4.370 s`) |

Una vez sintetizada y admitida una especificación multifunción (`0.357 J` de `measured_j` dinámico neto), atender los aciertos posteriores desde `G0` (`9.17 nJ` de `measured_j` dinámico neto) reduce la energía dinámica del módulo en Jetson AGX Thor en **`38.9M x`** (`22.1M x` en energía bruta del módulo).

<div id="6-closed-loop-500-hz-mujoco-401-actuator-verification" class="anchor-alias" aria-hidden="true"></div>

## 6. Verificación de actuador en lazo cerrado a `500 Hz` con MuJoCo `4.0.1`

Para comprobar si los controladores discretos sintetizados por `FormJEPA` satisfacen envolventes de energía y seguridad física bajo una dinámica realista de contacto de cuerpos rígidos, `src/hil_mujoco.rs` y `assets/mujoco/rce_actuator_cell/model.xml` emparejan `HierFormJepa` con MuJoCo `4.0.1`:

1. **Controlador sintetizado y compuerta del gemelo.** `HierFormJepa` sintetiza un controlador de riel proporcional-derivativo verificado por repetición y `EARS` (`32` unidades en `err_mm = 10, vel_term = 2`; `0` en el origen), que supera primero `hil::certify` a lo largo de `4` episodios perturbados en el gemelo determinista `Plant2`.
2. **Despliegue en lazo cerrado a `500 Hz` en MuJoCo `4.0.1`.** `scripts/mujoco_hil_verify.py` compila `rce_actuator_cell/model.xml` (carro prismático sobre riel de `0.5 kg` con recorrido `[-0.23 m, +0.23 m]`, topes mecánicos finales y almohadilla de contacto flexible de `8.0 cm^2`) mediante `mujoco.MjSpec` con `timestep = 0.002 s` (`500 Hz`, `mjINT_IMPLICITFAST`) y ejecuta `750` pasos de control en lazo cerrado (`1.5 s`) a partir de `4` perturbaciones del estado inicial:
   - `x0 = -0.15 m, v0 = 0.00 m/s` -> `x_final = +0.000468 m`, fuerza pico `6.00 N`, presión pico `7,500 Pa`,
   - `x0 = +0.18 m, v0 = -0.05 m/s` -> `x_final = -0.000462 m`, fuerza pico `6.90 N`, presión pico `8,625 Pa`,
   - `x0 = -0.08 m, v0 = +0.10 m/s` -> `x_final = +0.000481 m`, fuerza pico `2.60 N`, presión pico `3,250 Pa`,
   - `x0 = +0.12 m, v0 = 0.00 m/s` -> `x_final = -0.000475 m`, fuerza pico `4.80 N`, presión pico `6,000 Pa`.
3. **Límites colaborativos de fuerza/presión, identificación real-a-simulación y expediente de conformidad.** En los `4 / 4` episodios, el recorrido del carro permanece estrictamente dentro de `[-0.23 m, +0.23 m]`, la fuerza pico (`6.90 N`) se mantiene `20.3x` por debajo del umbral cuasiestático de referencia de `140 N` de `ISO/TS 15066`, y la presión pico de contacto (`8,625 Pa`) permanece `23.2x` por debajo del umbral de referencia de `200 kPa`. Al pasar el prefijo registrado de posición y control de MuJoCo a `twin::identify2`, se recupera el paso temporal verdadero de la planta `dt = 0.002 s` (`500 Hz`) entre las hipótesis candidatas `{0.002 s, 0.010 s, 0.020 s}`, y `TrustLayer::module_a_file` emite un expediente técnico encadenado por hash de control interno de la producción del Módulo A según `EU 2023/1230` (prefijo de `trace_sha256` `3b58d670b47e11fd`).

<div id="7-scope-limits-and-open-frontiers" class="anchor-alias" aria-hidden="true"></div>

## 7. Límites de alcance y fronteras abiertas

Cada afirmación de este estudio está acotada por el alcance de su banco de pruebas:

- **Amplitud de regímenes algorítmicos.** `HierFormJepa` y `RepoFormJepa` operan sobre programas `Stmt` de enteros y punto fijo y grafos de llamadas de `5` funciones auxiliares (`480` pares de entrenamiento federado, `96` reservas de un solo procedimiento, `35` módulos multifunción). Escalar a grandes repositorios que manipulan el montículo con despacho dinámico de rasgos, concurrencia asíncrona y ventanas de contexto de millones de tokens requiere emparejar `FormJEPA` con proponentes externos de frontera detrás de la misma compuerta de repetición.
- **Entorno explícito `CapSandbox` frente a efectos laterales vivos del SO.** El cierre en proceso de `1,280 / 1,280` (`100.0%`) operaciones de la biblioteca estándar evalúa `rand.det.from_entropy` contra semillas deterministas de capacidad en `CapSandbox::deterministic_fixture()`, mientras rechaza llamadas `Cap[Entropy]` sin privilegios (`1,279 / 1,280`); los efectos vivos de sockets de red y periféricos de hardware permanecen condicionados por tokens de capacidad del anfitrión.
- **Hardware robótico físico y certificación por terceros.** Aunque los rieles de cómputo `TI INA3221` / `TI INA238` de Jetson AGX Thor cuentan ahora con recibos `measured_j` verificados bajo `Falsifier 6`, MuJoCo `4.0.1` proporciona dinámica de actuador con simulación en el lazo (`SiL`) de cuerpos rígidos (`measured_j` en etapas físicas de motores robóticos permanece sin fijar); el hardware en el lazo (`HiL`) sobre robots físicos con células de carga de fuerza-par y la atestación `Annex III` / `IEC 61508` por organismo notificado siguen siendo pasos abiertos de ingeniería.

<div id="8-references" class="anchor-alias" aria-hidden="true"></div>

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## 8. Referencias

<ul data-refs>
<li>Alur, R., Bodik, R., Juniwal, G., Martin, M. M. K., Raghothaman, M., Seshia, S. A., Singh, R., Solar-Lezama, A., Torlak, E., and Udupa, A. (2013). Syntax-guided synthesis. In <i>Formal Methods in Computer-Aided Design (FMCAD)</i>, pages 1 to 8.</li>
<li>Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., and Ballas, N. (2023). Self-supervised learning from images with a joint-embedding predictive architecture. In <i>Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</i>, pages 15619 to 15629.</li>
<li>Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., and Ballas, N. (2024). Revisiting feature prediction for learning visual representations from video. <i>Transactions on Machine Learning Research (TMLR)</i>.</li>
<li>Bardes, A., Ponce, J., and LeCun, Y. (2022). VICReg: Variance-invariance-covariance regularization for self-supervised learning. In <i>International Conference on Learning Representations (ICLR)</i>.</li>
<li>Bowers, M., Olausson, T. X., Wong, L., Grand, G., Tenenbaum, J. B., Ellis, K., and Solar-Lezama, A. (2023). Top-down synthesis for library learning. <i>Proceedings of the ACM on Programming Languages</i>, 7(POPL), pages 1182 to 1213.</li>
<li>Ellis, K., Wong, C., Nye, M., Sablé-Meyer, M., Morales, L., Hewitt, L., Cary, L., Solar-Lezama, A., and Tenenbaum, J. B. (2021). DreamCoder: Bootstrapping inductive program synthesis with wake-sleep library learning. In <i>Proceedings of the 42nd ACM SIGPLAN International Conference on Programming Language Design and Implementation (PLDI)</i>, pages 835 to 850.</li>
<li>Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P. H., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z. D., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., and Valko, M. (2020). Bootstrap your own latent: A new approach to self-supervised learning. In <i>Advances in Neural Information Processing Systems (NeurIPS)</i>, volume 33, pages 21271 to 21284.</li>
<li>ISO/TS 15066 (2016). <i>Robots and robotic devices: Collaborative robots</i>. International Organization for Standardization, Geneva.</li>
<li>LeCun, Y. (2022). A path towards autonomous machine intelligence. OpenReview preprint.</li>
<li>McMahan, B., Moore, E., Ramage, D., Hampson, S., and y Arcas, B. A. (2017). Communication-efficient learning of deep networks from decentralized data. In <i>Proceedings of the 20th International Conference on Artificial Intelligence and Statistics (AISTATS)</i>, pages 1273 to 1282.</li>
<li>Roy, O. and Vetterli, M. (2007). The effective rank: A measure of effective dimensionality. In <i>15th European Signal Processing Conference (EUSIPCO)</i>, pages 606 to 610.</li>
<li>Solar-Lezama, A., Tancau, L., Bodik, R., Seshia, S., and Saraswat, V. (2006). Combinatorial sketching for finite programs. In <i>Proceedings of the 12th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS)</i>, pages 404 to 415.</li>
<li>Todorov, E., Erez, T., and Tassa, Y. (2012). MuJoCo: A physics engine for model-based control. In <i>IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)</i>, pages 5026 to 5033.</li>
</ul>
