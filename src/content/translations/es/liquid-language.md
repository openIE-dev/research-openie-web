---
title: "Lenguaje Líquido: una fórmula multicanal derivada, formato binario fluido (LIQB1) y arquitectura de silicio de doble riel sin reloj"
deck: "Derivación matemática de la base de canales de cinco ejes Λ*(T, ε, O) invariante bajo particiones frente a conteos taxonómicos arbitrarios, síntesis de un corpus global de 37 obras con DOI verificado en una trama binaria de 64 bytes (LIQB1) y demostración de cristalización paraconsistente de doble riel sin reloj en Lean 4 y SystemVerilog sintetizable."
source: liquid-language
lang: es
complete: true
---

<div id="liquid-language-a-derived-multi-channel-formula-fluid-binary-wire-format-liqb1-and-clockless-dual-rail-silicon-architecture" class="anchor-alias" aria-hidden="true"></div>

<ul id="terms" class="sr-only" aria-label="Acrónimos y abreviaturas definidos">
  <li>ABI: Interfaz binaria de aplicación (Application Binary Interface)</li>
  <li>ACL: Asociación de Lingüística Computacional (Association for Computational Linguistics)</li>
  <li>AI: Inteligencia artificial</li>
  <li>ALU: Unidad aritmético-lógica</li>
  <li>AND: Puerta lógica de conjunción</li>
  <li>API: Interfaz de programación de aplicaciones</li>
  <li>AQFP: Lógica superconductora adiabática de parametrón de flujo cuántico (Adiabatic Quantum-Flux-Parametron)</li>
  <li>ASAP: Sistemas, Arquitecturas y Procesadores de Aplicación Específica</li>
  <li>ASCII: Código estándar estadounidense para el intercambio de información</li>
  <li>ASL: Lengua de signos americana (American Sign Language)</li>
  <li>AST: Árbol de sintaxis abstracta</li>
  <li>BLAKE3: Función criptográfica de resumen empleada para la verificación causal de tramas</li>
  <li>BM25: Función de clasificación léxica por frecuencia de términos Best Matching 25</li>
  <li>BPE: Codificación por pares de bytes (Byte Pair Encoding)</li>
  <li>CAD: Diseño asistido por ordenador</li>
  <li>IEEE-754: Estándar de aritmética en coma flotante (usado conceptualmente sin saltos de exponente)</li>
  <li>CMOS: Semiconductor complementario de óxido metálico</li>
  <li>CODATA: Comité de Datos del Consejo Científico Internacional</li>
  <li>CPU: Unidad central de procesamiento</li>
  <li>CV: Esqueleto prosódico consonante-vocal</li>
  <li>DOI: Identificador de objeto digital (Digital Object Identifier)</li>
  <li>DSP: Procesamiento digital de señales</li>
  <li>EMNLP: Métodos Empíricos en Procesamiento del Lenguaje Natural</li>
  <li>HDL: Lenguaje de descripción de hardware</li>
  <li>HTML: Lenguaje de marcado de hipertexto</li>
  <li>IEEE: Instituto de Ingenieros Eléctricos y Electrónicos</li>
  <li>IDX: Prefijo de registro de índice de canal causal sin histogramas</li>
  <li>INA219: Monitor bidireccional de corriente y potencia de Texas Instruments</li>
  <li>INA238: Monitor digital de potencia de precisión de Texas Instruments</li>
  <li>INA260: Monitor de potencia con derivación integrada de Texas Instruments</li>
  <li>INA3221: Monitor de derivación y tensión de bus de tres canales de Texas Instruments</li>
  <li>INF: Valor excepcional de infinito en coma flotante IEEE-754</li>
  <li>IR: Representación intermedia</li>
  <li>IRE: Instituto de Ingenieros de Radio</li>
  <li>ISA: Arquitectura del conjunto de instrucciones</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>LICS: Simposio IEEE sobre Lógica en Ciencias de la Computación</li>
  <li>LIQB: Prefijo mágico binario de Lenguaje Líquido</li>
  <li>LIQB1: Formato binario de transmisión de Lenguaje Líquido versión 1 (trama de 64 bytes)</li>
  <li>LIQL: Familia de falsadores de Lenguaje Líquido</li>
  <li>LLM: Modelo de lenguaje de gran escala</li>
  <li>LNCS: Lecture Notes in Computer Science</li>
  <li>LSM: Máquina de estado líquido (Liquid State Machine)</li>
  <li>LUT: Tabla de búsqueda</li>
  <li>LUT6: Tabla de búsqueda de seis entradas</li>
  <li>MAP: Lógica anotada paraconsistente con anotación de dos valores (μ, λ)</li>
  <li>MCU: Unidad microcontroladora</li>
  <li>MDL: Longitud mínima de descripción</li>
  <li>MIT: Instituto Tecnológico de Massachusetts</li>
  <li>MRI: Imagen por resonancia magnética (en fMRI)</li>
  <li>MTJ: Unión túnel magnética (Magnetic Tunnel Junction)</li>
  <li>MUX: Multiplexor</li>
  <li>N64: Núcleo de sesenta y cuatro átomos de la Base Universal de Codificación</li>
  <li>NAN: Estado de excepción No-es-un-Número (Not-a-Number) en IEEE-754</li>
  <li>NCL: Lógica de Convención Nula (Null Convention Logic), familia asíncrona de doble riel sin reloj</li>
  <li>OR: Puerta lógica de disyunción</li>
  <li>PASS: Verificación de falsador prerregistrado superada</li>
  <li>PDF: Formato de documento portátil</li>
  <li>QCM6490: Sistema en chip industrial Qualcomm Dragonwing</li>
  <li>QCM6498: Identificador de sistema en chip hermano de Qualcomm</li>
  <li>RTL: Descripción de hardware a nivel de transferencia de registros</li>
  <li>SC: Prefijo de cota espectral (p. ej. SC-1)</li>
  <li>SHA: Algoritmo de resumen seguro</li>
  <li>SI: Sistema Internacional de Unidades</li>
  <li>STM32F7: Familia de microcontroladores Arm Cortex-M7 de STMicroelectronics</li>
  <li>STM32H7: Familia de microcontroladores de doble núcleo de alto rendimiento de STMicroelectronics</li>
  <li>TH22: Puerta de histéresis por umbral de dos de dos en Lógica de Convención Nula</li>
  <li>UCB: Base Universal de Codificación</li>
  <li>URI: Identificador uniforme de recursos</li>
  <li>URL: Localizador uniforme de recursos</li>
  <li>UTF: Formato de transformación Unicode</li>
  <li>VSA: Arquitectura simbólica vectorial</li>
  <li>XNOR: Puerta continua de coincidencia NOR exclusiva</li>
  <li>XOR: Operador reversible bit a bit OR exclusivo</li>
  <li>YAML: YAML Ain't Markup Language</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Edición impresa de archivo: <a href="/pdfs/liquid-language.pdf">HTML a PDF</a> · Recibos deterministas (<code>9 / 9</code> archivos, verificados con SHA-256 mediante <code>--verify-replay</code>): <a href="/data/liquid-language/manifest.json">/data/liquid-language/manifest.json</a> (<code>sha256: 56a8fc6142f9303b...</code>) · Registro DOI en vivo (<code>37 / 37</code> verificados): <a href="/data/liquid-language/citation-registry-verified.json">/data/liquid-language/citation-registry-verified.json</a>
</p>

> **Conclusión fundamental: una base física derivada, no un conteo finito de escuelas ni un histograma plano de tokens.** Los sistemas contemporáneos de `AI` serializan invariantes físicos, unidades, incertidumbre epistémica y restricciones temporales mediante tokens `BPE` unidimensionales fusionados por frecuencia y vectores coseno cuantizados. Esa canalización basada en histogramas colapsa pares críticos (`11 / 32` colisiones bajo `BPE` + coseno `int8`), infla las representaciones entre `4.625×-7.375×` y borra la evidencia contradictoria. En lugar de imponer un censo arbitrario de escuelas (`7`, `8`, `9` o `1,000`), el **Lenguaje Líquido** (partitura fuente `.liq` y formato binario `LIQB1` de `64` bytes) deriva su base minimal de canales de cinco ejes `Λ*(T, ε, O)` directamente de leyes de conservación física y demuestra la invarianza bajo particiones taxonómicas (`B*(Π_1) = B*(Π_2)`), además de la minimalidad de cinco ejes en `Lean 4.36.0`. Al compilarse a `LIQB1`, produce `0 / 32` colisiones falsas, exploración `XOR` reversible sin borrado, histéresis `NCL` `TH22` de doble riel sin reloj libre de sesgo de reloj y borrado de Landauer exacto a `300 K` (`2.870979 zJ/bit`) únicamente en la cristalización asentada.

---

<div id="abstract" class="anchor-alias" aria-hidden="true"></div>

## Resumen

Los tokenizadores estándar de `LLM` y las arquitecturas de cómputo síncronas clásicas comparten un cuello de botella fundacional: ambos colapsan la intención multicanal sobre una única secuencia 1D rígida gobernada ya sea por entropía de canal puramente shannoniana [1] sin rieles semánticos ni pragmáticos, o por borrado booleano de bits sincronizado globalmente y restringido por el piso físico de disipación de Landauer `k_B T ln 2` [2]. Aunque la computación lógicamente reversible evita la disipación obligatoria de calor antes de la lectura final [3] y la teoría algorítmica de la estructura separa núcleos invariantes deterministas de conjuntos estadísticos de ruido [4], las interfaces de software modernas aún aplanan el significado transcanal, como la tasa articulatoria acoplada a la densidad de información en las lenguas humanas habladas [5], en histogramas lineales de frecuencia de subpalabras `BPE` [6] y espacios vectoriales coseno anisotrópicos [7].

Para eliminar tanto la erosión por histogramas de frecuencia como la enumeración taxonómica arbitraria (`7`, `8`, `9` o `N` escuelas nombradas), la Sección 1 formaliza la **Fórmula Universal de Canal Líquido `Λ*(T, ε, O)`** a partir de observables físicos restringidos (`@root`, `@flux`, `@epist`, `@tempo`, `@joule`), demostrando en `Lean 4` (`lean/UCB/Liquid.lean`, teoremas `L1`-`L8`) que la **invarianza bajo particiones taxonómicas** garantiza bases derivadas idénticas independientemente de cómo se agrupe la literatura empírica, mientras que la minimalidad estricta por eliminación demuestra que ningún subconjunto de 4 ejes es inyectivo. La Sección 2 instancia un conjunto empírico abierto y extensible monótonamente (`37` estudios primarios que abarcan lingüística global, cibernética, morfología no concatenativa, sustitutos del habla no léxicos, lógica paraconsistente y silicio no convencional o sin reloj [8-37], con `37 / 37` `DOI` verificados en Crossref). La Sección 3 mide la **erosión por histogramas** en `32` pares de invariantes críticos (`11 / 32` colisiones bajo `BPE` + coseno `int8` frente a `0 / 32` en `LIQB1`). La Sección 4 cuantifica la **redundancia frente a la fluidez** en `16` especificaciones canónicas (expansión 1D de `4.625×-7.375×` frente a `64` bytes de `LIQB1`, `100%` de corrupción silenciosa a `d_H = 1` frente a `0%` en `LIQB1`, y decaimiento progresivo `1 / N` en `@flux`). La Sección 5 define el formato binario de `64` bytes `LIQB1` y los operadores de puerta. La Sección 6 especifica la **síntesis de silicio `NCL` de doble riel sin reloj** (`liqb1-ncl-fluid-alu.sv`) y la indexación objetiva de canales causales sin histogramas. Las Secciones 7 y 8 presentan falsadores prerregistrados (`LIQL-F1`-`LIQL-F8`), resúmenes deterministas de reproducción (`sha256: 56a8fc6142f9303b...`) y fronteras de ortogonalidad entre clases de medición.

---

<div id="1-formula-over-enumeration-deriving-lambda-t-epsilon-o-and-proving-partition-invariance" class="anchor-alias" aria-hidden="true"></div>

## 1. Fórmula sobre enumeración: derivación de Λ*(T, ε, O) y prueba de invarianza bajo particiones

Cada vez que una síntesis multidisciplinaria anuncia un conteo fijo de escuelas (un número predeterminado de corrientes), invita a una objeción de hombre de paja fatal: *¿por qué no `7`, `9` o `1,000` escuelas?* Las listas enumeradas finitas miden fronteras de curaduría bibliográfica antes que necesidad estructural (una falla metodológica examinada en el trabajo complementario sobre primitivas mínimas de programación en [`/papers/ideal-language-derivation/`](/papers/ideal-language-derivation/)). Los sistemas físicos y algorítmicos de comunicación evitan el sesgo censal únicamente derivando la base de canales desde una **fórmula variacional** y demostrando que el reagrupamiento taxonómico deja invariante la base derivada.

Sea `W` un conjunto empírico abierto de mecanismos testigo lingüísticos, semióticos y de hardware físico, y sea `ν(w) ∈ P(A ∪ O)` el mapeo de cada testigo `w` hacia los observables físicos ortogonales que requiere. Para una temperatura física `T`, una precisión de aproximación objetivo `ε` y observables opcionales de extensión de dominio `O`, la **Fórmula Universal de Canal Líquido** resuelve:

`Λ*(T, ε, O) = argmin_{B ⊆ A ∪ O} Σ_{a ∈ B} w_a · I_erased(a) · k_B T ln 2   subject to   d_eff(B) ≥ ⌈log₂(1 / ε)⌉  and  H(S_ext | B) = 0`

donde `I_erased(a)` mide los bits lógicamente irreversibles borrados a lo largo del eje `a` antes de la lectura terminal [2, 3], `d_eff(B)` es la profundidad efectiva de planos de bits que preserva la precisión continua `ε`, y `H(S_ext | B) = 0` exige entropía residual cero sobre las restricciones de invarianza en estructura, magnitud, polaridad, orden causal y contabilidad energética [4].

Evaluar `Λ*` aísla cinco observables físicos núcleo irreducibles `A_5`:

1. **`@root` (`Bit 0`: invariante estructural reversible):** Índice biyectivo rol-relleno / esqueleto relacional donde la composición algebraica `XOR` incurre en cero borrado lógico de bits (`(x ⊕ r) ⊕ r = x`).
2. **`@flux` (`Bit 1`: dispersión progresiva en el continuo):** Profundidad acotada de planos de bits que preserva escalado gradual de precisión `1 / N` bajo ruido de un solo bit sin desbordamiento de exponente [5].
3. **`@epist` (`Bit 2`: polaridad paraconsistente de cuatro estados):** Evidencia frente a refutación de doble riel `(μ, λ)` que distingue `NULL (0,0)`, `AFFIRMED (1,0)`, `REFUTED (0,1)` y `CONFLICT (1,1)` sin colapso escalar [6, 7].
4. **`@tempo` (`Bit 3`: llegada causal no conmutativa y fase):** Separación de sincronización temporal y frente de onda insensible al retardo [5].
5. **`@joule` (`Bit 4`: disipación física y retículo de clases de medidor):** Semiretículo monótono que impone límites estrictos de medición física (`measured_j != reported_j != est_j != unmetered`) y tarifa la lectura irreversible en `k_B T ln 2` [2].

### 1.1 Demostración mecanizada en Lean 4 de invarianza bajo particiones y minimalidad de rango 5

La afirmación matemática de que `Λ*` no depende de ningún conteo de escuelas elegido está mecanizada sin axiomas ni marcadores de posición (`0 sorry`, `0` axiomas propios) en `Lean 4.36.0` (`lean/UCB/Liquid.lean`, teoremas `L1`-`L8`) y reverificada empíricamente en [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json):

| ID de teorema | Enunciado formal (`lean/UCB/Liquid.lean`) | Garantía científica |
| :--- | :--- | :--- |
| **`L1_partition_invariance`** | `p1.flatten = p2.flatten -> basisOfPartition p1 = basisOfPartition p2` | Agrupar testigos en `1, 3, 5, 7, 8, 9, 12, 18` o `37` clústeres produce exactamente la misma base `0x1F`. |
| **`L2_idempotent_witness_saturation`** | `join w b = b -> join b w = b` | Añadir más literaturas empíricas cubiertas por `A_5` agrega cero ejes redundantes; los ejes externos amplían `ext_mask`. |
| **`L3a`-`L3e`** | `∃ s1 s2, s1 ≠ s2 ∧ dropAxis_k s1 = dropAxis_k s2` | Eliminar cualquier estrato individual (`@root`, `@flux`, `@epist`, `@tempo` o `@joule`) provoca colisión de estados físicos; `rank = 5` es minimal. |
| **`L4_xor_reversible_zero_erasure`** | `(filler ^^^ role) ^^^ role = filler` | La composición algebraica reversible preserva la información completa con `0` bits borrados antes del compromiso. |
| **`L5_dual_rail_crystallizes_iff_xor`** | `dualRailCrystallizes (mu, lam) ↔ mu != lam` | Ni el vacío `(0,0)` ni la contradicción `(1,1)` se congelan prematuramente en lógica sólida de búsqueda. |
| **`L6_ncl_th22_spacer_hysteresis`** | Retención de reinicio, aserción y sesgo de llegada `TH22` | Las puertas asíncronas de doble riel sin reloj eliminan de raíz los fallos por sesgo de reloj global. |
| **`L7_meter_lattice_non_promotion`** | `combineMeter a b = .measured_j ↔ a = .measured_j ∧ b = .measured_j` | Las estimaciones de software o analíticas jamás pueden blanquearse como telemetría de derivación en hardware. |
| **`L8_one_d_projection_non_injective`** | `∃ s1 s2, s1 ≠ s2 ∧ projectRigid1D s1 = projectRigid1D s2` | Cualquier aplanamiento 1D de `Λ*` sobre la sintaxis únicamente borra de forma demostrable significados físicos distintos. |

![Figura 1: Partitura líquida de cinco estratos, formato binario LIQB1 de 64 bytes y puerta de cristalización de líquido a sólido](/figures/liquid-language/five-tier-liquid-score.svg)

---

<div id="2-open-global-empirical-witness-corpus-37-doi-verified-sources" class="anchor-alias" aria-hidden="true"></div>

## 2. Corpus empírico global abierto de testigos (37 fuentes con DOI verificado)

En lugar de encerrar la investigación en un club numerado arbitrario, [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) indexa un corpus empírico testigo abierto y extensible (`37` obras primarias arbitradas y de archivo distribuidas entre continentes, modalidades comunicativas y sustratos físicos de cómputo no convencionales, con `37 / 37` verificados en vivo mediante resolución `DOI` de Crossref y Handle).

### 2.1 Fundamentos semántico-pragmáticos y topologías más allá de cintas 1D de tokens

Diversos programas independientes de teoría de la información identificaron por qué la transmisión puramente estadística de canal destruye el significado y el contexto:
- **Tríadas sintáctico-semántico-pragmáticas y nubes de incertidumbre (China):** Zhong [8] demostró que los bits sintácticos de Shannon deben vincularse conjuntamente al contenido semántico y a la utilidad pragmática (`@root + @flux + @epist + @tempo`), mientras que Li, Liu y Gan [9] formalizaron la dispersión suave de conceptos cualitativos a cuantitativos mediante gotas de nube de tres parámetros `(Ex, En, He)`.
- **Información pragmática y cualitativa en cibernética (Alemania, Polonia, Italia):** Siguiendo la dualidad novedad por confirmación de von Weizsäcker, Atmanspacher y Scheingraber [10] midieron la información pragmática en inestabilidades dinámicas; la escuela cibernética polaca de Mazur analizada por Kiełpiński [11] separó la transinformación de la parainformación y la pseudoinformación en lazos de control autónomos; y Floridi [12] estableció la atestiguación alética fuertemente semántica (`@epist`).
- **Conservación de recursos y semántica de campos dinámicos (Francia, Japón):** La lógica lineal de Girard [13] sustituyó la copia ilimitada y el borrado silencioso por contabilidad lineal de recursos físicos (`@joule + @root`), mientras que Tsuda [14] formalizó campos neuronales dinámicos *Ba* que acoplan trayectorias de estado con postura contextual en un espacio de fase continuo en lugar de cadenas concatenadas de tokens.

### 2.2 Sistemas de codificación humanos no concatenativos, multimodales y no léxicos

La comunicación humana natural y formal desarrolló estrategias diversas que muestran que el texto lineal 1D es solo una proyección con pérdida de la señalización multicanal:
- **Gramática relacional, predicación jaina, morfología semítica multicinta y geometría de rasgos:** La reconstrucción formal de Kiparsky del *Vyākaraṇa* de Pāṇini [15] desacopla los grafos estructurales relacionales *kāraka* del orden lineal de palabras (`@root`); Priest [16] formalizó las aserciones de verdad parametrizadas *Syādvāda / Saptabhaṅgī* del jainismo preservando los estados afirmado, refutado, ambos e indeterminado (`@epist`); Kiraz [17] modeló la morfología no lineal de raíz y patrón del árabe y el siríaco como cintas paralelas sincronizadas de estados finitos (`@root + @tempo`); y Taylor [18] analizó el *Hunminjeongeum* coreano donde la geometría articulatoria física se mapea directamente en bits de rasgo subglíficos.
- **Sistemas visoespaciales signados, percutidos, silbados, anudados en cuerdas y evidenciales:** Brentari [19] demostró que las lenguas de signos (`ASL` y afines) transmiten articuladores manuales concurrentes sincronizados con estratos gramaticales prosódicos no manuales (`@root + @flux + @tempo`). Seifart et al. [20] midieron cómo los tambores de hendidura *Manguaré* del pueblo amazónico *Bora* comprimen enunciados hablados en intervalos rítmicos entre vocales y tonos léxicos (`@flux + @tempo`), mientras que el estudio transcultural clásico de Stern sobre lenguajes sustitutos [21] documentó por qué truncar canales espectrales obliga a una expansión compensatoria de `5×-8×`. Rialland [22] y Carreiras et al. [23] (neuroimagen fMRI del *Silbo Gomero*) demostraron que los circuitos neuronales del lenguaje decodifican de forma nativa modulaciones de frecuencia continuas no léxicas. Hyland [24] documentó cómo las cuerdas andinas *Khipu* codifican registros multicapa cromáticos, de torsión/cabo y de nudos más allá de la escritura plana 1D (`@root + @flux + @epist`). Barnes [25] estableció cómo el *Tuyuca* amazónico incrusta un riel epistémico evidencial obligatorio de cinco vías en cada verbo finito (`@epist`), y Levinson [26] demostró la invarianza translingüística de marcos geométricos (`@root + @flux`).

### 2.3 Lógica no clásica y computación física en silicio sin relojes ni flotantes IEEE

Corrientes independientes de lógica e ingeniería de hardware implementaron primitivas líquidas de forma nativa en circuitos binarios:
- **Cálculos formales paraconsistentes y hardware `MAP` de 2 rieles:** da Costa [27] construyó lógicas no explosivas que evitan que las contradicciones locales trivialicen el estado global, y Abe, Akama y Nakamatsu [28] tradujeron retículos anotados de dos rieles `(μ, λ)` directamente en circuitos `CMOS` de hardware `MAP` que separan señales no asentadas `(0,0)`, afirmadas `(1,0)`, refutadas `(0,1)` y en conflicto `(1,1)`.
- **Enlace `XOR` reversible, planos de bits estocásticos, prefijos infinitos y reservorios fluidos:** Kanerva [29] introdujo la codificación dispersa binaria `XOR` de ancho fijo con inversión algebraica de `0` borrado (`@root`). Gaines [30] demostró que los flujos de cómputo estocástico de una sola puerta `AND`/`MUX` logran mezcla continua suave con tolerancia a fallos `1 / N`. Escardó [31] mostró que el cómputo real exacto sobre flujos perezosos de prefijos `2^N` evita el truncamiento prematuro en coma flotante, y Maass, Natschläger y Markram [32] formalizaron las Máquinas de Estado Líquido (`LSM`) dinámicas que separan perturbaciones transitorias antes de la cristalización por lectura lineal.
- **Hardware codificado en fase, de doble riel sin reloj, adiabático y de espín estocástico:** El Parametrón japonés de Goto [33] representó valores binarios como desplazamientos de fase de oscilación subarmónica biestable (`0` frente a `π`). Fant y Brandt [34] introdujeron la **Lógica de Convención Nula (`NCL`)** de doble riel sin reloj, eliminando el sesgo del árbol de reloj global mediante detección de terminación autotemporizada `(NULL, DATA_0, DATA_1)` (puertas de histéresis `TH22`). Takeuchi, Yamanashi y Yoshikawa [35] demostraron puertas superconductoras adiabáticas de parametrón de flujo cuántico (`AQFP`) operando por debajo de los límites estáticos de disipación por conmutación `k_B T ln 2`, mientras que Camsari et al. [36] y Borders et al. [37] implementaron lógica Ising probabilística bidireccional invertible `p-bit` / `MTJ` impulsada de forma nativa por ruido térmico.

---

<div id="3-quantifying-histogram-erosion-bpe-cosine-collisions-vs-liqb1" class="anchor-alias" aria-hidden="true"></div>

## 3. Cuantificación de la erosión por histogramas: colisiones BPE + coseno frente a LIQB1

La evaluación determinista sobre `32` pares de invariantes críticos en [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) contrasta la tokenización por frecuencia de corpus (`BPE` + incrustaciones de bolsa cuantizadas en `int8` evaluadas al umbral coseno `0.92`) frente al descenso directo a `LIQB1` en cinco familias de riesgo:
- **Inversiones de frontera de comparadores** (`x < 100` frente a `x <= 100`, `v > 0` frente a `v >= 0`).
- **Vecinos cercanos de identificadores de piezas de hardware** (`INA3221` frente a `INA238`, `STM32H7` frente a `STM32F7`, `QCM6490` frente a `QCM6498`).
- **Etiquetas dimensionales físicas `SI` frente a sistema imperial** (`unit=lbf_s` frente a `unit=N_s`, `torque=mN_m` frente a `torque=N_m`).
- **Invariantes de riel paraconsistente y aritmética envolvente/verificada** (`confirmed(1,0)` frente a `conflicted(1,1)`, `u32_wrapping_add` frente a `i32_checked_add`).
- **Separación de autoridad de clase de medidor** (`measured_j` frente a `reported_j`, `measured_j` frente a `est_j`, `est_j` frente a `unmetered`).

Bajo agregación determinista `BPE` + coseno `int8`, **`11 / 32` (`34.38%`)** de los pares invariantes colisionan por encima del coseno `0.92`, tratando límites de seguridad opuestos, monitores de hardware o regímenes energéticos como vecinos indistinguibles. Descendidos a `LIQB1` (bits rasgales `@root` + prefijo `BLAKE3` de `16` bytes), colisionan **`0 / 32` (`0.00%`)** pares (`min d_H = 197` bits entre tramas de `64` bytes de idéntica longitud).

---

<div id="4-redundancy-vs-fluidity-and-graceful-1-n-bitplane-scaling" class="anchor-alias" aria-hidden="true"></div>

## 4. Redundancia frente a fluidez y escalado gradual 1/N de planos de bits

La evaluación de `16` especificaciones de sistema multiestrato canónicas (`S01`-`S16`) en [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) cuantifica ambos extremos de la trampa clásica de representación 1D:

| Régimen de representación | Carga frente a `64 B` `LIQB1` | Corrupción silenciosa por inversión de un bit | Error suave en el continuo (`8..256` bits) | Tasa catastrófica de exponente / INF |
| :--- | :--- | :--- | :--- | :--- |
| **Texto 1D de tokens concatenativos** | `4.625× - 7.375×` (media `5.703×`, acorde a sustitutos del habla [21]) | Variable (tokens de cadena sin protección) | Requiere análisis ASCII verboso | Alta ante desajuste del analizador flotante |
| **Empaquetado denso 1D (`d_H = 1`)** | `0.219× - 0.312×` (`14-20 B`) | `100.0%` de corrupción silenciosa (alias de aspecto válido) | No aplica | No aplica |
| **Planos flotantes fijos IEEE-754** | Escalar fijo de `32` o `64` bits | Asimétrico según posición de bit | Hasta `43.8%` (salto `>= 2×` o `NAN`/`INF` [30]) | `28.1% - 62.5%` |
| **Líquido de cinco estratos (`LIQB1`)** | `1.000×` (línea de caché fija de `64 B`) | `0.0%` (`100%` de detección por prefijo `BLAKE3`) | Estricto **`1 / N`** (`[0.125, 0.0625, 0.03125, 0.015625, 0.003906]`) | **`0.0%`** en `8..256` bits |

---

<div id="5-wire-format-liqb1-and-zero-erasure-vs-crystallization-operations" class="anchor-alias" aria-hidden="true"></div>

## 5. Formato de transmisión (LIQB1) y operaciones sin borrado frente a cristalización

Cada partitura `.liq` se compila de manera determinista en una trama binaria de línea de caché de `64` bytes (`LIQB1`), cuyos vectores dorados bit a bit residen en [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json):

| Desplazamiento en bytes | Ancho | Estrato | Contenido del campo |
| :--- | :--- | :--- | :--- |
| `0..8` | `8 B` | Cabecera | Número mágico `LIQB\x01\x00\x00\x00` + versión de esquema |
| `8..16` | `8 B` | `@root` | Bits de combinador rasgal `L*_φ`, estrato, operador relacional, código de unidad `SI` |
| `16..24` | `8 B` | `@flux` | Palabra de densidad en el continuo de plano de bits estocástico (codificación por peso de Hamming `1 / N`) |
| `24..32` | `8 B` | `@epist` (μ) | Máscara de bits de evidencia afirmativa positiva |
| `32..40` | `8 B` | `@epist` (λ) | Máscara de bits de evidencia de refutación negativa |
| `40..48` | `8 B` | `@tempo` + `@joule` | Índice de fase, cota espectral `SC-1`, ID de clase de medidor, techo de Landauer, política de viscosidad |
| `48..64` | `16 B` | Integridad | Prefijo de verificación causal `BLAKE3` separado por dominio |

Durante la exploración estructural reversible, la composición rol-relleno calcula `C = A ⊕ rotl(B, r)` (`0` bits borrados lógicamente = `0 k_B T ln 2` de calor irreversible [3, 29]). La disipación irreversible de Landauer queda aislada estrictamente en la cristalización sólida terminal (`C(z) = 1`), donde `448` bits fluidos colapsan en una clave de búsqueda comprometida de `64` bits (`448 × 2.870979 zJ/bit = 1,286.198592 zJ = 1.286199 aJ`, límite inferior `CODATA 2022` a `300 K`).

---

<div id="6-clockless-dual-rail-ncl-silicon-synthesis-and-non-histogram-causal-indexing" class="anchor-alias" aria-hidden="true"></div>

## 6. Síntesis en silicio NCL de doble riel sin reloj e indexación causal sin histogramas

Los registros CMOS síncronos con reloj obligan a cada señal líquida intermedia a obedecer un pulso de reloj global de camino crítico de peor caso, reintroduciendo riesgos temporales cada vez que difiere la llegada multicanal. Descender `.liq` / `LIQB1` a **`NCL` de doble riel sin reloj** (`fant_brandt_1996` [34], mecanizado en el teorema `L6_ncl_th22_spacer_hysteresis`) codifica tanto la polaridad de datos como la detección de terminación en los mismos rieles diferenciales `(μ, λ)`:
- `NULL_WAIT (0,0)`: llegada incompleta / espaciador de evidencia insuficiente.
- `AFFIRMED (1,0)` y `REFUTED (0,1)`: asentamiento completo de ganador único (`C(z) = μ ⊕ λ = 1`).
- `CONFLICT (1,1)`: tensión paraconsistente (`μ ∧ λ = 1`), bloqueada frente a un compromiso prematuro de búsqueda hasta que una síntesis externa o medición resuelva la tensión [28].

Dado que la histéresis `TH22` retiene la salida previa en transiciones parciales `(1,0)` o `(0,1)` hasta que ambos rieles llegan limpiamente, `16 / 16` vectores de transición de puerta verificados se ejecutan libres de fallos por sesgo (`causal-channel-index-benchmark.json`), emitidos directamente como SystemVerilog sintetizable (`liqb1_ncl_fluid_alu` en `ucb-liquid`). Junto a las puertas físicas, la indexación causal de 5 estratos preserva `0 / 32` solapamientos allí donde las bolsas de frecuencia de términos `BM25` clásicas sufren `11 / 32` colisiones por inversión de invariante ([`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json)).

![Figura 2: Fórmula Universal de Canal Λ* derivada, invarianza bajo particiones sobre agrupamientos arbitrarios y silicio NCL de doble riel sin reloj](/figures/liquid-language/derived-channel-formula-and-ncl-silicon.svg)

---

<div id="7-pre-registered-falsifiers-liql-f1-liql-f8-and-bit-exact-replay" class="anchor-alias" aria-hidden="true"></div>

## 7. Falsadores prerregistrados (LIQL-F1-LIQL-F8) y reproducción exacta bit a bit

Los ocho falsadores prerregistrados en [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) se reproducen bit por bit de forma idéntica mediante `scripts/liquid-language/run_liquid_experiments.py --verify-replay`:

| Falsador | Hipótesis sometida a prueba | Resultado medido | Veredicto |
| :--- | :--- | :--- | :--- |
| **`LIQL-F1`** | `>= 9 / 32` pares críticos colisionan bajo `BPE` + coseno `int8` frente a `0 / 32` en `LIQB1` | `11 / 32` frente a `0 / 32` (`min d_H = 197` bits) | `PASS` |
| **`LIQL-F2`** | Los flujos de tokens concatenativos 1D se expanden `4.6×-7.4×` respecto a `LIQB1` de `64` bytes | `4.625×-7.375×` (media `5.703×`) | `PASS` |
| **`LIQL-F3`** | El empaquetado serial `d_H = 1` sufre `100%` de corrupción silenciosa de `1` bit frente a `0%` en `LIQB1` | `100%` frente a `0.0%` (el prefijo `BLAKE3` detecta `100%`) | `PASS` |
| **`LIQL-F4`** | Los planos de bits `@flux` se degradan estrictamente como `1 / N` en `8..256` bits (`0%` `NAN`/`INF`) | `[0.125 .. 0.003906]`, `0.0%` de picos | `PASS` |
| **`LIQL-F5`** | Las puertas `MAP` `CMOS` de `2` rieles `(μ, λ)` preservan conflicto `(1,1)` y vacío `(0,0)` | `16 / 16` vectores de puerta exactos | `PASS` |
| **`LIQL-F6`** | El enlace `XOR` borra `0` bits; el compromiso `C(z) = 1` borra `448` bits a `300 K` | `A_recovered == A`; piso de `1,286.198592 zJ` | `PASS` |
| **`LIQL-F7`** | `Λ*` derivada es invariante bajo particiones para `K ∈ {1,3,5,7,8,9,12,18,37}`, rango `5`, `37/37` `DOI` | `0x1F` en todo `K`; `5` pares de eliminación; `37/37` `DOI` | `PASS` |
| **`LIQL-F8`** | La histéresis `NCL` `TH22` sin reloj está libre de fallos; el índice causal sin histogramas separa fase de `4` estados y medidores | `16 / 16` `TH22` a prueba de sesgo; `0 / 32` colisiones de índice | `PASS` |

### Manifiesto completo de artefactos verificados (`/data/liquid-language/`)

Los `9` archivos JSON deterministas bajo `/data/liquid-language/` se reproducen bit a bit (`REPLAY_OK: 9/9`, manifiesto `sha256: 56a8fc6142f9303bb68dc35229d77653eee0c531e09a4240637bed84f9e68c35`):

| Ruta del artefacto | Tamaño (B) | Prefijo SHA-256 | Contenido científico |
| :--- | :--- | :--- | :--- |
| [`/data/liquid-language/universal-channel-formula.json`](/data/liquid-language/universal-channel-formula.json) | `3,308` | `f6c747904a04a306...` | Derivación variacional `Λ*`, pruebas `L1`-`L8` en `Lean 4`, invarianza bajo particiones `K ∈ {1..37}`, minimalidad de rango `5` |
| [`/data/liquid-language/global-witness-corpus.json`](/data/liquid-language/global-witness-corpus.json) | `23,358` | `e44e1961491b3628...` | Conjunto testigo abierto de `37` obras sobre modalidades globales y hardware no convencional (`37 / 37` `DOI` verificados) |
| [`/data/liquid-language/citation-registry-verified.json`](/data/liquid-language/citation-registry-verified.json) | `22,700` | `dab21a3d0729a1c1...` | Registro de verificación en vivo `200 OK` de Crossref + Handle para las `37` referencias bibliográficas |
| [`/data/liquid-language/anti-histogram-erosion.json`](/data/liquid-language/anti-histogram-erosion.json) | `19,260` | `5c8849fde9ecfc9b...` | `32` pares de invariantes críticos (`11/32` colisiones `BPE`+`int8` frente a `0/32` en `LIQB1`) |
| [`/data/liquid-language/redundancy-vs-fluidity.json`](/data/liquid-language/redundancy-vs-fluidity.json) | `8,308` | `effc87dbb3b2621f...` | `16` especificaciones (`4.625×-7.375×` 1D frente a `LIQB1`, `d_H = 1`) + curva `1 / N` de `8..256` bits |
| [`/data/liquid-language/liqb1-fluid-binary-vectors.json`](/data/liquid-language/liqb1-fluid-binary-vectors.json) | `11,364` | `d9463d6e92c0f613...` | Tramas doradas `LIQB1` de `64` bytes, `XOR` sin borrado, `16` vectores `CMOS` de `2` rieles, Landauer a `300 K` |
| [`/data/liquid-language/causal-channel-index-benchmark.json`](/data/liquid-language/causal-channel-index-benchmark.json) | `2,956` | `27a8e00e4baaa8a9...` | Transiciones de histéresis `NCL` `TH22` sin reloj + índice causal sin histogramas frente a `BM25` |
| [`/data/liquid-language/falsifier-report-liql.json`](/data/liquid-language/falsifier-report-liql.json) | `3,129` | `c9612688c9895d4a...` | Evaluación determinista `LIQL-F1`-`LIQL-F8` (`8 / 8 PASS`) |
| [`/data/liquid-language/manifest.json`](/data/liquid-language/manifest.json) | - | `56a8fc6142f9303b...` | Libro mayor de resúmenes `SHA-256` direccionados por contenido sobre los `8` archivos de datos |

---

<div id="8-scope-boundaries-and-measurement-orthogonality" class="anchor-alias" aria-hidden="true"></div>

## 8. Límites de alcance y ortogonalidad de medición

Todos los puntos de referencia empíricos calculados por `scripts/liquid-language/run_liquid_experiments.py` representan ejecuciones deterministas en software (`unmetered`) junto con constantes físicas analíticas exactas (`2.870979 zJ/bit` = `k_B T ln 2` de `CODATA 2022` a `300 K`, lo que arroja `1,286.198592 zJ` por colapso de `448` bits). Por el Teorema `L7_meter_lattice_non_promotion`, ningún límite inferior analítico ni ejecución simulada en software se etiqueta como potencia de pared en placa (`measured_j`), ni se suma ni se divide frente a contadores en chip (`reported_j`) o estimaciones de conmutación (`est_j`).

---

<div id="references" class="anchor-alias" aria-hidden="true"></div>

## Referencias (100% DOI verificados en vivo en Crossref y Handle)

<ol data-refs="1">
  <li>C. E. Shannon, "A Mathematical Theory of Communication," <i>Bell System Technical Journal</i>, vol. 27, no. 3, pp. 379–423, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
  <li>R. Landauer, "Irreversibility and Heat Generation in the Computing Process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical Reversibility of Computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. N. Kolmogorov, "Three Approaches to the Quantitative Definition of Information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>C. Coupé, Y. M. Oh, D. Dediu, and F. Pellegrino, "Different languages, similar encoding efficiency: Comparable information rates across the human communicative niche," <i>Science Advances</i>, vol. 5, no. 9, eaaw2594, 2019. doi:<a href="https://doi.org/10.1126/sciadv.aaw2594">10.1126/sciadv.aaw2594</a></li>
  <li>R. Sennrich, B. Haddow, and A. Birch, "Neural Machine Translation of Rare Words with Subword Units," in <i>Proceedings of ACL</i>, pp. 1715–1725, 2016. doi:<a href="https://doi.org/10.18653/v1/P16-1162">10.18653/v1/P16-1162</a></li>
  <li>K. Ethayarajh, "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings," in <i>Proceedings of EMNLP-IJCNLP</i>, pp. 55–65, 2019. doi:<a href="https://doi.org/10.18653/v1/D19-1006">10.18653/v1/D19-1006</a></li>
  <li>Y. Zhong, "A theory of semantic information," <i>China Communications</i>, vol. 14, no. 1, pp. 1–17, 2017. doi:<a href="https://doi.org/10.1109/CC.2017.7839754">10.1109/CC.2017.7839754</a></li>
  <li>D. Li, C. Liu, and W. Gan, "A new cognitive model: Cloud model," <i>International Journal of Intelligent Systems</i>, vol. 24, no. 3, pp. 357–375, 2009. doi:<a href="https://doi.org/10.1002/int.20340">10.1002/int.20340</a></li>
  <li>H. Atmanspacher and H. Scheingraber, "Pragmatic information and dynamical instabilities in a multimode continuous-wave dye laser," <i>Canadian Journal of Physics</i>, vol. 68, no. 7–8, pp. 728–737, 1990. doi:<a href="https://doi.org/10.1139/p90-105">10.1139/p90-105</a></li>
  <li>K. Kiełpiński, "Informacja pozorna i fałszywa w jakościowej teorii informacji (Marian Mazur's Qualitative Information Theory)," <i>Cybersecurity and Law</i>, vol. 10, no. 2, 2023. doi:<a href="https://doi.org/10.35467/cal/169305">10.35467/cal/169305</a></li>
  <li>L. Floridi, "Outline of a Theory of Strongly Semantic Information," <i>Minds and Machines</i>, vol. 14, no. 2, pp. 197–222, 2004. doi:<a href="https://doi.org/10.1023/B:MIND.0000021684.50925.c9">10.1023/B:MIND.0000021684.50925.c9</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>I. Tsuda, "Toward an interpretation of dynamic neural activity in terms of chaotic dynamical systems," <i>Behavioral and Brain Sciences</i>, vol. 24, no. 5, pp. 793–810, 2001. doi:<a href="https://doi.org/10.1017/S0140525X01000097">10.1017/S0140525X01000097</a></li>
  <li>P. Kiparsky, "On the Architecture of Pāṇini's Grammar," in <i>Sanskrit Computational Linguistics</i>, LNCS, Springer, pp. 33–94, 2009. doi:<a href="https://doi.org/10.1007/978-3-642-00155-0_2">10.1007/978-3-642-00155-0_2</a></li>
  <li>G. Priest, "Jaina Logic: A Contemporary Perspective," <i>History and Philosophy of Logic</i>, vol. 29, no. 3, pp. 263–278, 2008. doi:<a href="https://doi.org/10.1080/01445340701690233">10.1080/01445340701690233</a></li>
  <li>G. A. Kiraz, "Multitiered Nonlinear Morphology Using Multitape Finite Automata: A Case Study on Syriac and Arabic," <i>Computational Linguistics</i>, vol. 26, no. 1, pp. 77–105, 2000. doi:<a href="https://doi.org/10.1162/089120100561647">10.1162/089120100561647</a></li>
  <li>I. Taylor, "The Korean Writing System: An Alphabet? A Syllabary? A Logography?," in <i>Processing of Visible Language</i>, Springer, pp. 67–82, 1980. doi:<a href="https://doi.org/10.1007/978-1-4684-1068-6_5">10.1007/978-1-4684-1068-6_5</a></li>
  <li>D. Brentari, <i>A Prosodic Model of Sign Language Phonology</i>, MIT Press, 1998. doi:<a href="https://doi.org/10.7551/mitpress/5644.001.0001">10.7551/mitpress/5644.001.0001</a></li>
  <li>F. Seifart, J. Meyer, S. Grawunder, and L. Dentel, "Reducing language to rhythm: Amazonian Bora drummed language exploits speech rhythm for long-distance communication," <i>Royal Society Open Science</i>, vol. 5, 170354, 2018. doi:<a href="https://doi.org/10.1098/rsos.170354">10.1098/rsos.170354</a></li>
  <li>T. Stern, "Drum and Whistle Languages: An Analysis of Speech Surrogates," <i>American Anthropologist</i>, vol. 59, no. 3, pp. 487–506, 1957. doi:<a href="https://doi.org/10.1525/aa.1957.59.3.02a00070">10.1525/aa.1957.59.3.02a00070</a></li>
  <li>A. Rialland, "Phonological and phonetic aspects of whistled languages," <i>Phonology</i>, vol. 22, no. 2, pp. 237–271, 2005. doi:<a href="https://doi.org/10.1017/S0952675705000552">10.1017/S0952675705000552</a></li>
  <li>M. Carreiras, J. López, F. Rivero, and D. Corina, "Neural processing of a whistled language," <i>Nature</i>, vol. 433, pp. 31–32, 2005. doi:<a href="https://doi.org/10.1038/433031a">10.1038/433031a</a></li>
  <li>S. Hyland, "Writing with Twisted Cords: The Inscriptive Capacity of Andean Khipus," <i>Current Anthropology</i>, vol. 58, no. 3, pp. 412–419, 2017. doi:<a href="https://doi.org/10.1086/691682">10.1086/691682</a></li>
  <li>J. Barnes, "Evidentials in the Tuyuca Verb," <i>International Journal of American Linguistics</i>, vol. 50, no. 3, pp. 255–271, 1984. doi:<a href="https://doi.org/10.1086/465835">10.1086/465835</a></li>
  <li>S. C. Levinson, <i>Space in Language and Cognition: Explorations in Cognitive Diversity</i>, Cambridge University Press, 2003. doi:<a href="https://doi.org/10.1017/CBO9780511613609">10.1017/CBO9780511613609</a></li>
  <li>N. C. A. da Costa, "On the theory of inconsistent formal systems," <i>Notre Dame Journal of Formal Logic</i>, vol. 15, no. 4, pp. 497–510, 1974. doi:<a href="https://doi.org/10.1305/ndjfl/1093891487">10.1305/ndjfl/1093891487</a></li>
  <li>J. M. Abe, S. Akama, and K. Nakamatsu, <i>Introduction to Annotated Logics: Foundations for Paracomplete and Paraconsistent Reasoning</i>, Springer, 2015. doi:<a href="https://doi.org/10.1007/978-3-319-17912-4">10.1007/978-3-319-17912-4</a></li>
  <li>P. Kanerva, "Binary spatter-coding of ordered k-tuples," in <i>Artificial Neural Networks (ICANN 96)</i>, LNCS vol. 1112, pp. 869–873, 1996. doi:<a href="https://doi.org/10.1007/3-540-61510-5_146">10.1007/3-540-61510-5_146</a></li>
  <li>B. R. Gaines, "Stochastic Computing Systems," in <i>Advances in Information Systems Science</i>, vol. 2, pp. 37–172, 1969. doi:<a href="https://doi.org/10.1007/978-1-4899-5841-9_2">10.1007/978-1-4899-5841-9_2</a></li>
  <li>M. H. Escardó, "Infinite sets that admit fast exhaustive search," in <i>Proceedings of the 22nd IEEE Symposium on Logic in Computer Science (LICS)</i>, pp. 443–452, 2007. doi:<a href="https://doi.org/10.1109/LICS.2007.25">10.1109/LICS.2007.25</a></li>
  <li>W. Maass, T. Natschläger, and H. Markram, "Real-Time Computing Without Stable States: A New Framework for Neural Computation Based on Perturbations," <i>Neural Computation</i>, vol. 14, no. 11, pp. 2531–2560, 2002. doi:<a href="https://doi.org/10.1162/089976602760407955">10.1162/089976602760407955</a></li>
  <li>E. Goto, "The Parametron, a Digital Computing Element which Utilizes Parametric Oscillation," <i>Proceedings of the IRE</i>, vol. 47, no. 8, pp. 1304–1316, 1959. doi:<a href="https://doi.org/10.1109/JRPROC.1959.287195">10.1109/JRPROC.1959.287195</a></li>
  <li>K. M. Fant and S. A. Brandt, "NULL Convention Logic: A Complete and Consistent Logic for Asynchronous Digital Circuit Synthesis," in <i>Proceedings of IEEE ASAP</i>, pp. 261–273, 1996. doi:<a href="https://doi.org/10.1109/ASAP.1996.542821">10.1109/ASAP.1996.542821</a></li>
  <li>N. Takeuchi, Y. Yamanashi, and N. Yoshikawa, "Energy efficiency of adiabatic superconductor logic," <i>Superconductor Science and Technology</i>, vol. 28, no. 1, 015003, 2015. doi:<a href="https://doi.org/10.1088/0953-2048/28/1/015003">10.1088/0953-2048/28/1/015003</a></li>
  <li>K. Y. Camsari, R. Faria, B. M. Sutton, and S. Datta, "Stochastic p-Bits for Invertible Logic," <i>Physical Review X</i>, vol. 7, no. 3, 031014, 2017. doi:<a href="https://doi.org/10.1103/PhysRevX.7.031014">10.1103/PhysRevX.7.031014</a></li>
  <li>W. A. Borders, A. Z. Pervaiz, S. Fukami, K. Y. Camsari, H. Ohno, and S. Datta, "Integer factorization using stochastic magnetic tunnel junctions," <i>Nature</i>, vol. 573, pp. 390–393, 2019. doi:<a href="https://doi.org/10.1038/s41586-019-1557-9">10.1038/s41586-019-1557-9</a></li>
</ol>
