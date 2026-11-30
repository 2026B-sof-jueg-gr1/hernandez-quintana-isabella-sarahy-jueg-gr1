# Game Design Document

## ¡Huye, amiga, huye!

**Autora** · Isabella Sarahy Hernández Quintana  
**Modalidad** · Entrega individual  
**Prototipo** · Desde la portada `index.html`, pulsa **JUGAR** para abrir `juego/`. El navegador necesita conexión a Internet para cargar Phaser.

## 1. High Concept

| Ficha técnica | Descripción |
|---|---|
| Género | Arcade 2D de evasión y recolección con narrativa ramificada. |
| Plataforma | Navegador web en escritorio y móvil. |
| Público | Adolescentes y jóvenes que disfrutan partidas cortas, humor universitario y decisiones narrativas. |
| Estilo visual | Pixel art en vista cenital, jardines en tonos pastel y paneles inspirados en una comedia romántica. |
| Modos | Historia, con tres rutas, e Infinito, con récord local de etapa. |

**Elevator pitch**

> Después de una fiesta universitaria, cruza cinco jardines, recoge corazones y esquiva a quienes insisten en que vuelvas.  
> Elige a Alex, Nico o Martín para descubrir lo que pasó esa noche y decide cómo cerrar la historia.

## 2. Pilares MDA

| Pilar | Mecánica y regla de diseño | Dinámica | Emoción objetivo |
|---|---|---|---|
| Cada desvío cuesta | La salida solo se abre al recoger todos los corazones. Las jardineras bloquean el paso. | La jugadora decide qué corazones recoger primero y cambia de rumbo al ver un perseguidor. | Tensión al desviarse y alivio al llegar a la salida. |
| Pedir ayuda tiene valor | Sami, Paul y Ali aportan un rescate cada uno. El rescate manual exige un perseguidor cerca. | La jugadora decide cuándo gastar un rescate y cuánto riesgo tomar con Martín. | Confianza en sus amistades y urgencia cuando quedan pocos rescates. |
| El cierre se elige | Después del quinto jardín se puede cerrar la relación o jugar el postgame. El epílogo queda disponible también al salir del postgame. | La jugadora decide cuánto tiempo quiere seguir explorando la relación y ve un cierre distinto en cada ruta. | Autonomía, alivio y curiosidad por un nuevo comienzo. |

## 3. Core Loop y tabla de mecánicas

```mermaid
flowchart LR
    A[Explorar el jardín] --> B[Recoger un corazón]
    B --> C[Evadir perseguidores y banderas]
    C --> D{Todos los corazones}
    D -->|Faltan| A
    D -->|Completo| E[Alcanzar la puerta verde]
    E --> F[Avanzar o resolver la historia]
```

| Mecánica | Input | Regla | Feedback |
|---|---|---|---|
| Desplazarse | Flechas, WASD o joystick táctil. | Movimiento en ocho direcciones con velocidad diagonal normalizada. Las jardineras y los bordes limitan el recorrido. | La protagonista se mueve y cambia su orientación horizontal. |
| Recoger corazones | Pasar sobre un corazón. | Cada corazón cuenta una vez. La cuota de Historia aumenta de 4 a 8 entre los jardines 1 y 5. | El corazón desaparece y se actualiza el contador. |
| Abrir y cruzar la salida | Completar la cuota y acercarse al portón. | Se requieren todos los corazones. Cruzar el portón abierto completa la etapa. | La puerta cambia a verde, aparece un aviso y se muestra el resumen. |
| Evadir perseguidores | Cambiar de dirección y rodear obstáculos. | Alexander y Nicolás siguen a la protagonista. Un contacto fuera de la inmunidad gasta el primer rescate disponible o causa derrota. | El rescate muestra un destello y un aviso. La derrota identifica al perseguidor. |
| Esquivar banderas | Apartarse de su trayectoria. | Las banderas salen desde los bordes hacia la posición que ocupaba la protagonista al aparecer. El impacto la ralentiza si es vulnerable. | Bandera roja visible, cambio de velocidad y contador de banderas esquivadas. |
| Pedir rescate | Teclas 1, 2 o 3, o botones táctiles de Sami, Paul y Ali. | Uso único por amistad. La activación manual requiere un perseguidor a 175 unidades o menos. El rescate traslada a un punto seguro, da 3,2 s de inmunidad y congela a los perseguidores al menos 2,6 s. | Destello, nombre de quien ayuda y actualización del HUD. |
| Acercarse a Martín | Entrar en su radio de contacto cuando esté disponible. | 50 % de traslado seguro, 25 % de foto y ralentización de 2,8 s, 25 % de cobro y ralentización de 3,5 s. Tiempo de espera habitual de 12 s entre encuentros. | Aviso contextual, foto en uno de los resultados y cambio de opacidad durante la espera. |
| Elegir el cierre | Pulsar un botón al superar el quinto jardín en Historia. | Cerrar lleva al epílogo. Dar otra oportunidad abre tres rondas extra con un rescate inicial. | Decisión y epílogo específicos de la ruta. |

**Victoria en Historia.** Superar cinco jardines recogiendo la cuota de cada uno y cruzando cada puerta. La decisión final se desbloquea al salir del quinto jardín. El postgame se completa al salir del octavo y ofrece el epílogo como siguiente paso.

**Derrota.** Alexander o Nicolás alcanza a la protagonista cuando ya no quedan rescates y terminó la inmunidad. En Historia se puede empezar otra partida. En el postgame se puede reintentar la ronda con un rescate o ir al epílogo.

**Modo Infinito.** Cada puerta habilita otro jardín. La partida termina al ser atrapada después de agotar los rescates. El récord conserva la mayor etapa alcanzada al perder.

## 4. Mundo y actores

Al salir de una fiesta universitaria, la protagonista quiere volver a casa. La cita que elige al principio muestra cómo llegó hasta allí. Alex prometía invitarla mientras ella pagaba todo. Nico pedía tiempo y cancelaba planes. Martín convertía en bromas las cosas que ella le pedía tomar en serio.

Para llegar a casa debe cruzar cinco jardines. Alex y Nico insisten en hablar, Martín patrulla en su moto y sus amistades pueden rescatarla. Al cerrar cada historia, la protagonista retoma un proyecto propio y conoce a alguien que respeta sus decisiones.

| Actor | Comportamiento en el juego |
|---|---|
| Protagonista | Personaje controlable. Recoge corazones, decide cuándo usar rescates y elige cómo cerrar la relación. Se puede personalizar su nombre, cabello, ojos y ropa. |
| Alexander | Perseguidor activo. Su ruta gira alrededor del esfuerzo económico que la protagonista sostuvo sola. |
| Nicolás | Perseguidor activo. Su ruta gira alrededor de promesas ambiguas y planes que nunca se concretan. |
| Martín | Patrulla cuatro puntos en moto. Un encuentro puede proteger o ralentizar a la protagonista. Su ruta trata sobre el respeto a sus límites. |
| Sami, Paul y Ali | Apoyo del jugador. Cada quien aporta un rescate manual o automático. |
| Gabriel, Mateo y Julián | Personajes de epílogo. Gabriel celebra el ascenso de la protagonista, Mateo comparte su interés por la radio y Julián respeta el ritmo que ella marca durante un paseo. |

## 5. Niveles

| Jardín de Historia | Corazones | Jardineras | Intención de la etapa |
|---|---:|---:|---|
| 1. El primer visto | 4 | 4 | Aprender el recorrido entre corazones y puerta. |
| 2. El jardín del casi algo | 5 | 4 | Recorrer más zonas del mapa antes de salir. |
| 3. La universidad de las indirectas | 6 | 5 | Cambiar de corredor bajo mayor presión. |
| 4. El laberinto de los límites | 7 | 5 | Administrar los rescates y anticipar banderas más frecuentes. |
| 5. Mi paz primero | 8 | 6 | Completar el recorrido más exigente de Historia y desbloquear la decisión. |

El jardín usa una arena de 960 × 600. La protagonista empieza a la izquierda y la salida está abajo a la derecha. Las ubicaciones de corazones se eligen al iniciar cada etapa a partir de posiciones predefinidas. Los obstáculos se agregan en etapas posteriores y el ritmo de los perseguidores y las banderas aumenta.

**Boceto conceptual del jardín 1**

```text
┌───────────────────────────────────────────────────────────┐
│             ♥               NICO                 MARTÍN  │
│             [JARDINERA]           [JARDINERA]             │
│ INICIO →            ♥          ♥                          │
│                      [JARDINERA]      [JARDINERA]          │
│        ♥                                      ALEX  META  │
└───────────────────────────────────────────────────────────┘
```

`♥` = ubicación posible de corazón. La meta se activa con la cuota completa. Las jardineras se rodean por cualquiera de sus extremos.

| Postgame | Cuota por ronda | Diferencia |
|---|---:|---|
| Alex · La cuenta nunca termina | 9 | Perseguidores más rápidos y banderas cada 650 ms. |
| Nico · Tres citas pendientes | 8 | Banderas cada 560 ms, la cadencia más alta de las tres rutas. |
| Martín · Tres vueltas de más | 9 | Banderas cada 790 ms y Martín vuelve a estar disponible tras 6,5 s. |

Las tres rutas permiten ir al epílogo después de una ronda extra o desde la pantalla de derrota del postgame.

## 6. Dirección de arte, audio y UI/UX

### Arte y referencias visuales

Pixel art con siluetas reconocibles a tamaño reducido. Los retratos conservan su paleta y vestuario entre las escenas y la partida. Las jardineras ordenan la arena y el contraste entre una bandera roja y la salida verde ayuda a reconocer el peligro y la meta.

| Muestra | Uso |
|---|---|
| Rosa suave `#FFF4F9` | Suelo del primer jardín. |
| Menta `#B6E9D8` | Bordes del segundo jardín. |
| Lavanda `#D6C7FF` | Bordes del tercer jardín. |
| Durazno `#FFDCB4` | Bordes del cuarto jardín. |
| Ciruela `#A53575` | Títulos y paneles narrativos. |

**Moodboard del prototipo**

![Referencia visual de sprites en pixel art del proyecto](pixel-preview.png)

Referencias de dirección propias del juego. Jardines vistos desde arriba con jardineras compactas, tarjetas rosa con tipografía gruesa, retratos pixelados y una luz cálida para los epílogos.

### Diseño de audio

La música y los efectos son una propuesta para una iteración posterior. En el prototipo, el color, los avisos y los cambios de estado transmiten la información de juego.

| Audio previsto | Momento y propósito |
|---|---|
| Música ambiental de jardín | Bucle instrumental ligero con percusión discreta. Mantiene el pulso sin competir con los efectos. |
| Música de postgame | Variación del tema con percusión más marcada para señalar el aumento de dificultad. |
| Música de epílogo | Acordes cálidos y ritmo lento para acompañar el cambio de escena. |
| SFX de corazón | Nota breve al sumar una unidad. |
| SFX de puerta | Acorde ascendente al desbloquear la salida. |
| SFX de bandera | Silbido al entrar en la arena y golpe suave al impactar. |
| SFX de rescate | Timbre corto al activarse una ayuda. |
| SFX de Martín | Motor breve al comenzar un encuentro y obturador al mostrar la foto. |
| SFX de cierre | Transición corta al completar una etapa o caer en derrota. |

### Boceto de HUD y flujo de menús

```text
┌──────────────────────────────────────────────────────────┐
│ ETAPA 2/5  ·  CORAZONES 3/5  ·  42,1 s  ·  BANDERAS 7      │
│ SAMI DISPONIBLE  ·  PAUL USADO  ·  ALI DISPONIBLE          │
├──────────────────────────────────────────────────────────┤
│                      ARENA DE JUEGO                      │
├──────────────────────────────────────────────────────────┤
│ Mensaje contextual o frase del personaje                 │
└──────────────────────────────────────────────────────────┘
    Móvil: joystick y botones de Sami, Paul y Ali
```

```mermaid
flowchart TD
    M[Menú principal] --> P[Personalización]
    P --> M
    M --> G[Galería de frases]
    G --> M
    M --> H[Historia]
    M --> I[Modo Infinito]
    H --> C[Elegir a Alex, Nico o Martín]
    I --> C
    C --> T[Prólogo e introducción]
    T --> J[Jardines]
    J --> X[Derrota o siguiente jardín]
    J -->|Quinto jardín en Historia| D[Decisión]
    D --> E[Epílogo]
    D --> R[Postgame de tres rondas]
    R --> E
    E --> M
```

## 7. Alcance MVP

**Motor y herramientas.** Phaser 3.90 con física Arcade, JavaScript, HTML y CSS. Los sprites y escenarios se dibujan con gráficos del juego. `localStorage` guarda personalización, historias superadas y récord de Infinito en el navegador. Git y Markdown mantienen el código y el diseño en el repositorio.

| MoSCoW | Alcance | Criterio de aceptación |
|---|---|---|
| Must Have | Menú, controles de escritorio y móvil, cinco jardines, tres rutas, postgames y epílogos, corazones, perseguidores, banderas, tres rescates y HUD. | Desde Historia se puede elegir a cualquiera de los tres personajes, superar cinco jardines y llegar a su epílogo directamente o pasando por el postgame. La captura sin rescates muestra derrota. |
| Should Have | Modo Infinito con récord local, personalización y galería de frases. Música y efectos para una iteración posterior. | Las funciones presentes se abren desde el menú. El audio, cuando se implemente, debe reforzar los cambios de estado del HUD. |
| Won't Have | Multijugador, cuentas, historial en la nube y editor de niveles. | La entrega funciona como prototipo individual mediante archivos web estáticos. |

**Verificación del prototipo.** Recorrer una ruta con teclado y otra con controles táctiles. Comprobar la salida con cuota incompleta y completa, el rescate manual y automático, la derrota sin rescates, los dos caminos de la decisión y el regreso al menú desde cada epílogo.
