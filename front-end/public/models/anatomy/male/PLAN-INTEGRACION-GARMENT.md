# Plan para integrar `garment.glb`

## Objetivo

Mostrar el cuerpo anatómico con la prenda `garment.glb` de Acu361, manteniendo la piel, los puntos de acupuntura y las interacciones actuales del visor. La prenda será una capa de presentación: no se modificarán las coordenadas originales del modelo ni del conjunto de puntos.

## Estado actual y referencias

- El visor carga `skin.glb` con Three.js y `GLTFLoader` en [anatomy-viewer.ts](../../../../src/app/features/anatomy/components/anatomy-viewer/anatomy-viewer.ts).
- El visor centra el cuerpo y aplica ese desplazamiento a las capas de puntos y meridianos, implementadas en [acupuncture-layers.ts](../../../../src/app/features/anatomy/three/acupuncture-layers.ts).
- El archivo de prenda esperado está junto a la piel: [`garment.glb`](./garment.glb).
- Acu361 carga la prenda aparte y recorta la piel que queda cubierta; su implementación de referencia está en [body.ts](https://github.com/Elwyn921/Acu361/blob/main/site/src/viewer/body.ts).
- La atribución existente cubre `skin.glb`; no se debe asumir que la licencia de la piel también cubre la prenda. Revisar [ATTRIBUTION.md](./ATTRIBUTION.md) y confirmar los permisos de `garment.glb` antes de distribuirlo.

## Fases

### 1. Confirmar procedencia y permiso de uso

1. Identificar la procedencia exacta del archivo local `garment.glb` y comprobar que corresponde al archivo de presentación de Acu361.
2. Confirmar con los autores la licencia o autorización aplicable al modelo de la prenda.
3. Si no se puede confirmar el permiso para el uso previsto, detener la integración y no publicar ni redistribuir el archivo.

**Criterio de salida:** origen y permiso de uso documentados.

### 2. Comprobar escala, orientación y ajuste

1. Cargar temporalmente la prenda junto con `skin.glb`.
2. Aplicar a la prenda el mismo desplazamiento de centrado que al cuerpo.
3. Comparar ambos modelos de frente, atrás y laterales; revisar que la prenda cubra correctamente la pelvis y no flote ni atraviese visiblemente la piel.
4. Verificar los ejes y la escala con el modelo real. No copiar límites de recorte de la demo sin comprobar que corresponden a este archivo.

**Criterio de salida:** prenda alineada con el cuerpo en todas las vistas.

### 3. Integrar la carga y el ciclo de vida de la prenda

1. Cargar `garment.glb` como una malla independiente, sin reemplazar `skin.glb`.
2. Aplicarle el mismo transformado de posición que al cuerpo y asignarle un material opaco adecuado.
3. Gestionar errores de carga explícitamente para que un fallo no se presente como una integración exitosa.
4. Liberar geometrías y materiales de la prenda al destruir el visor, siguiendo la gestión de recursos existente.

**Criterio de salida:** la prenda carga y se libera correctamente junto con el visor.

### 4. Resolver la piel que queda debajo de la prenda

1. Probar primero la superposición de las mallas y revisar si la prenda oculta la piel sin artefactos.
2. Si hay partes de piel visibles por fuera de la prenda, ocultar los triángulos cubiertos, siguiendo el enfoque de Acu361.
3. Mantener intacto el archivo original `skin.glb`; realizar el recorte en memoria o en una copia de presentación.
4. Comprobar que el recorte no genere huecos visibles al girar o acercar la cámara.

**Criterio de salida:** no hay piel sobresaliendo de la prenda ni agujeros visibles alrededor de sus bordes.

### 5. Tratar los puntos y meridianos cubiertos

1. Identificar qué puntos y segmentos de meridianos quedan debajo de la prenda.
2. Decidir su comportamiento visual: ocultarlos, dejarlos cubiertos o proyectar los puntos cubiertos sobre la superficie de la prenda.
3. Si se proyectan, conservar las coordenadas originales del dataset y aplicar el ajuste solo a la representación visual.
4. Verificar que la selección, el marcador y el panel informativo sigan funcionando con los puntos ajustados.

**Criterio de salida:** los puntos cubiertos se presentan de forma intencional y siguen siendo seleccionables sin cambiar los datos anatómicos fuente.

### 6. Validar visualmente y actualizar atribuciones

1. Revisar la prenda con todas las vistas, niveles de zoom y controles del visor.
2. Confirmar que no interfiera con la selección del cuerpo, los puntos, los meridianos ni el redimensionamiento.
3. Probar errores de carga y destrucción/recreación del visor para detectar fugas de recursos.
4. Actualizar [ATTRIBUTION.md](./ATTRIBUTION.md) con el origen, licencia, enlace y modificaciones de la prenda, una vez confirmados.
5. Ejecutar la compilación del frontend y las pruebas relacionadas después de implementar los cambios.

**Criterio de salida:** integración estable, validada y con atribución correcta.

## Alcance recomendado

La primera entrega puede limitarse a las fases 1–4: mostrar una prenda bien alineada y evitar artefactos en la piel. La fase 5 puede abordarse aparte si se decide que los puntos cubiertos también deben aparecer sobre el short, como en la demostración de Acu361.

El principal riesgo técnico no es cargar el GLB, sino preservar la alineación con el centrado que realiza el visor y decidir correctamente cómo representar la piel y los puntos bajo la prenda.
