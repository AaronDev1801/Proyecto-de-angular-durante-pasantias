# Contexto del proyecto: Atlas anatómico 3D interactivo

## 1. Objetivo general

Estamos desarrollando una aplicación web con **Angular 22** para un especialista en medicina natural. El objetivo a largo plazo es construir un atlas anatómico 3D interactivo que permita explorar el cuerpo humano y consultar información relacionada con:

- Anatomía superficial y, en etapas posteriores, capas anatómicas más profundas.
- Puntos de acupuntura y sus ubicaciones.
- Meridianos.
- Información contextual al seleccionar un punto.
- En una etapa posterior, conceptos y puntos relacionados con shiatsu.
- En una etapa posterior, registro y consulta de sesiones y pacientes mediante una base de datos.

La aplicación debe crecer de forma progresiva. No intentar implementar todo de una vez: priorizar una base técnica sólida, datos anatómicos fiables, una buena experiencia de usuario y una arquitectura mantenible.

## 2. Alcance actual y decisiones confirmadas

### Primera versión

- Visualizador 3D funcional.
- Modelo de superficie corporal, sin músculos ni huesos inicialmente.
- Modelos masculino y femenino como objetivo.
- Rotación, zoom y desplazamiento de cámara.
- Posteriormente, puntos de acupuntura seleccionables y un panel informativo.

### Tecnologías

- Angular 22.2.4 (la salida de npm mostró `@angular/build@22.3.0`; comprobar las versiones exactas en `package.json` antes de actualizarlas).
- TypeScript.
- SCSS.
- Three.js para renderizado 3D.
- `GLTFLoader` para cargar modelos `.glb`.
- `OrbitControls` para navegación de cámara.
- Angular Router para navegación.
- Angular Signals cuando sean apropiadas para estado de UI.

Se eligió Three.js por su flexibilidad y control sobre geometría, raycasting, cámara, materiales y escenas. No migrar a Babylon.js ni a otra librería sin una razón técnica concreta.

## 3. Estado actual confirmado

El usuario ya implementó el componente del visualizador 3D y verificó manualmente que funciona:

- El modelo carga correctamente.
- El modelo se muestra correctamente.
- Rotación con ratón funcional.
- Zoom funcional.
- Desplazamiento de cámara funcional.
- No se reportaron errores en consola.

Por tanto, no empezar de cero ni reemplazar el componente existente sin inspeccionarlo primero. El agente debe revisar el repositorio y comprender el código actual antes de modificarlo.

### Modelo actual

El archivo GLB masculino está en:

```text
public/
└── models/
    └── anatomy/
        └── male/
            ├── ATTRIBUTION.md
            └── skin.glb
```

Angular sirve el contenido de `public/` desde la raíz de la aplicación. La URL del modelo es:

```text
/models/anatomy/male/skin.glb
```

No importar el GLB desde TypeScript como módulo si se mantiene esta estructura. Cargarlo mediante `GLTFLoader` usando la URL pública.

Todavía no hay un modelo femenino confirmado en el repositorio. No inventar su ruta ni asumir que ya existe.

### Ruta actual

El usuario desea acceder al visualizador mediante una URL como:

```text
http://localhost:4200/body
```

Ya configuró el enrutamiento para mostrar el componente en `/body`. Inspeccionar `app.routes.ts`, `app.config.ts` y el componente raíz antes de cambiar rutas. La intención es mantener `/body` como entrada del atlas anatómico.

### Dependencias y auditoría

- `three` está instalado en la raíz del proyecto Angular.
- Se recomendó instalar `@types/three`; comprobar si ya está instalado antes de añadirlo.
- `npm audit` devuelve actualmente **0 vulnerabilidades**.
- `npm explain` confirmó que estas dependencias vienen del entorno de build de Angular:
  - `@parcel/watcher` desde `@angular/build` y opcionalmente Sass.
  - `esbuild` desde `@angular/build` y Vite.
  - `lmdb` opcional desde `@angular/build`.
  - `msgpackr-extract` opcional desde `msgpackr`/`lmdb`.
- El usuario revisó y aprobó individualmente los scripts de instalación de esos paquetes. No aprobar scripts indiscriminadamente ni ejecutar `npm install-scripts approve --all`.
- No ejecutar `npm audit fix --force`. Mantener el árbol de dependencias estable y revisar cualquier cambio en `package-lock.json`.

## 4. Arquitectura / organización conocida

La ubicación propuesta para el componente es:

```text
src/
└── app/
    └── features/
        └── anatomy/
            └── components/
                └── anatomy-viewer/
                    ├── anatomy-viewer.ts
                    ├── anatomy-viewer.html
                    └── anatomy-viewer.scss
```

Esta ruta debe verificarse contra el repositorio real; no asumir nombres o ubicaciones sin inspeccionarlos.

Los modelos se mantienen en `public/models/anatomy/`. El archivo `ATTRIBUTION.md` acompaña al modelo para conservar su atribución y licencia.

## 5. Procedencia, licencias y rigor anatómico

Se han considerado como posibles fuentes de modelos/datos:

- Acu361: https://github.com/Elwyn921/Acu361
- Z-Anatomy: https://github.com/z-anatomy

Acu361 se mencionó como posible fuente de un modelo masculino y datos de puntos de acupuntura (se habló de 361 puntos estandarizados, ubicaciones bilaterales y 14 meridianos). Sin embargo, no se ha verificado por completo la licencia exacta de cada archivo, la escala, la geometría ni la precisión anatómica. Tampoco se ha confirmado un modelo femenino equivalente.

**No asumir que el modelo masculino de Acu361 incluye un modelo femenino o coordenadas femeninas. No copiar automáticamente las coordenadas masculinas sobre el modelo femenino.** Cualquier transferencia o adaptación de coordenadas debe validarse anatómicamente y documentarse.

Licencias:
- Revisar el `LICENSE`, README y atribuciones específicas de cada repositorio y archivo.
- No asumir que la licencia del código fuente cubre los modelos 3D o los datos.
- Se mencionó CC BY-SA 4.0 como posible licencia para determinados recursos, pero debe verificarse para cada asset concreto antes de redistribuirlo.
- Si corresponde, conservar atribución, indicar modificaciones y cumplir condiciones ShareAlike.
- Mantener atribuciones por asset y ofrecer una sección de créditos/licencias en la aplicación en una etapa apropiada.
- No eliminar ni sobrescribir `ATTRIBUTION.md` sin comprobar su contenido.

La precisión es especialmente importante para puntos de acupuntura: no inventar coordenadas ni presentar ubicaciones aproximadas como médicamente exactas. Separar datos verificados, aproximaciones visuales y contenido pendiente de validación profesional.

## 6. Siguiente etapa recomendada

El visualizador básico ya funciona. La siguiente etapa debe mejorar la interacción y preparar la arquitectura para puntos de acupuntura.

Orden recomendado:

### Etapa A: inspección y estabilización

1. Inspeccionar la estructura real del proyecto, `package.json`, rutas y componente actual.
2. Leer el código completo del visualizador y entender cómo carga, centra y escala el GLB.
3. Confirmar que la carga asíncrona gestiona errores correctamente.
4. Comprobar que `ResizeObserver`, renderer, controles y listeners se limpian al destruir el componente.
5. Revisar la liberación de recursos Three.js: geometrías, materiales, texturas y recursos asociados al GLB. Evitar fugas de memoria.
6. No reescribir código funcional si no hay una necesidad demostrable.

### Etapa B: vistas anatómicas predefinidas

Agregar controles para orientar la cámara hacia:
- Anterior / frontal.
- Posterior / espalda.
- Lateral izquierdo.
- Lateral derecho.

Consideraciones:
- Las vistas deben mover la cámara, no rotar ni deformar el modelo.
- Mantener el centro de órbita (`OrbitControls.target`) correctamente alineado con el modelo.
- Usar transiciones suaves si son apropiadas.
- No asumir orientación del GLB. Primero inspeccionar su orientación real y probar las vistas.
- Evitar que una vista deje el modelo fuera de pantalla.
- Añadir una acción para restablecer la vista inicial.

### Etapa C: preparación para selección 3D

Preparar la selección mediante `THREE.Raycaster`:
- Detectar clics sobre el modelo.
- Obtener intersección y coordenadas locales/mundiales.
- Diferenciar el clic de selección del gesto de arrastre de OrbitControls.
- No implementar todavía coordenadas clínicas inventadas.
- Diseñar una interfaz limpia entre la escena Three.js y el estado Angular.

### Etapa D: interfaz de información

Preparar un panel lateral o contextual que más adelante muestre:
- Código/nombre del punto.
- Meridiano.
- Localización anatómica.
- Descripción.
- Indicaciones y otra información que se valide.
- Fuente y referencias de los datos.

Por ahora puede ser un panel vacío o de demostración, pero no debe presentar información clínica ficticia como real.

### Etapa E: modelos masculino y femenino

- Incorporar un selector de modelo cuando el modelo femenino esté disponible y su licencia esté revisada.
- Mantener una única ruta `/body`.
- Cargar y descargar modelos de forma segura.
- Mantener una configuración independiente para cada modelo, incluyendo escala, orientación, centro y datos de puntos.
- No asumir que ambos modelos comparten topología, proporciones o coordenadas.

### Etapa F: integración de datos de acupuntura y meridianos

**Objetivo:** integrar los datos de acupuntura de Acu361 en el visualizador anatómico 3D.

#### Estado inicial

- [x] Identificar Acu361 como fuente de datos.
- [x] Incorporar `points.json`, `meridians.json`, `rulers.json` y `ATTRIBUTION.md` en `public/data/acupuncture/`.
- [x] Incorporar el modelo anatómico `skin.glb` procedente de Acu361.

#### Normalización y estructura

- Verificar la nomenclatura, codificación e identificadores de los puntos.
- Documentar la procedencia, versión, licencia, unidades y sistema de coordenadas.
- Definir una estructura de datos independiente de Three.js y de los componentes de Angular.
- Mantener los datos originales separados de cualquier adaptación necesaria para el visualizador.

#### Integración y representación 3D

- Implementar la lectura y procesamiento de los archivos JSON.
- Representar los puntos de acupuntura mediante una capa independiente.
- Representar las trayectorias de los meridianos mediante otra capa independiente.
- Permitir activar y desactivar ambas capas.
- Incorporar interacción para seleccionar puntos y consultar su información.

#### Validación

- Comprobar la correspondencia entre las coordenadas de los datos y el modelo anatómico.
- Validar visualmente una muestra representativa de puntos.
- Contrastar las ubicaciones con documentación anatómica fiable.
- Someter la información anatómica y clínica a revisión profesional antes de presentarla como información validada.
- Evitar cargar geometría o información innecesaria que pueda afectar el rendimiento.

**Criterio de finalización:** los puntos y meridianos se representan correctamente sobre el modelo anatómico, permiten interacción y consulta, y permanecen desacoplados de la representación 3D.


## 7. Principios técnicos importantes

- Mantener Angular como aplicación principal; Three.js debe encargarse del renderizado 3D.
- Mantener la lógica de escena encapsulada y evitar mezclar innecesariamente DOM, estado Angular y lógica Three.js.
- Usar `NgZone.runOutsideAngular()` para el bucle de renderizado cuando corresponda, evitando ciclos de detección de cambios por frame.
- Usar Signals para estado de interfaz que Angular necesite representar (carga, errores, modelo seleccionado, punto seleccionado), no para actualizar cada frame.
- Usar `OnPush` si encaja con el componente.
- Gestionar el ciclo de vida: inicialización, carga asíncrona, redimensionamiento, destrucción y liberación de recursos.
- Evitar crear múltiples render loops o múltiples `ResizeObserver` al reinicializar.
- Respetar la accesibilidad: controles con etiquetas, estados visibles y soporte de teclado cuando sea razonable.
- Mantener SCSS en los estilos del componente.
- No agregar librerías nuevas sin explicar qué necesidad cubren.
- No actualizar Angular, Three.js u otras dependencias por iniciativa propia; primero justificar y pedir autorización.
- No modificar archivos ajenos al alcance.
- Seguir el estilo y convenciones que ya tenga el repositorio.

## 8. Forma de trabajar con el usuario

El usuario está aprendiendo Angular y TypeScript. Tiene experiencia previa con JavaScript y C, pero se considera principiante en TypeScript.

Por tanto:
- Explicar los cambios en español.
- Trabajar por etapas pequeñas y verificables.
- Antes de modificar, inspeccionar el código actual y explicar brevemente el plan.
- Evitar grandes refactorizaciones sin necesidad.
- Al terminar cada etapa, resumir archivos modificados, decisiones y comandos de prueba.
- Ejecutar build/lint/tests disponibles cuando corresponda y reportar resultados reales.
- Si algo falla, explicar el error y corregirlo antes de avanzar.
- No afirmar que algo fue probado si no se ejecutó.
- Hacer preguntas solo cuando falte una decisión que realmente afecte la implementación.

## 9. Primer encargo para el agente

Empieza inspeccionando el repositorio, sin modificar archivos todavía.

Entrega un breve diagnóstico con:
1. Estructura real del feature de anatomía.
2. Contenido/funcionamiento actual de `anatomy-viewer.ts`, HTML y SCSS.
3. Configuración real de rutas.
4. Versiones instaladas de Angular, Three.js y `@types/three`.
5. Cómo se centra y escala actualmente el modelo.
6. Cómo se gestionan errores, redimensionamiento y limpieza de recursos.
7. Cualquier problema técnico concreto que convenga corregir antes de añadir funciones.

Después propone un plan pequeño para implementar las **vistas anatómicas predefinidas** (frontal, posterior, lateral izquierda y lateral derecha), teniendo en cuenta la orientación real del GLB. Espera la aprobación del usuario antes de hacer cambios.

## 10. Resultado final deseado

Una aplicación web mantenible que permita explorar un cuerpo humano 3D con modelos masculino y femenino, consultar puntos de acupuntura y meridianos con datos trazables y validados, y posteriormente integrar información de sesiones y pacientes.

La prioridad no es acumular funciones rápidamente: es construir un atlas anatómico fiable, preciso, usable y extensible.
