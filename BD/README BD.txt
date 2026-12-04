ESQUEMA MNTC - MEDICINA NATURAL Y TRATAMIENTOS COMPLEMENTARIOS (VITAL)

Convenciones
Estructura de nombres de tablas: {Prefijo}_{Tipo}_{Nombre}
MNT : Prefijo asignado al modulo de Medicina Natural y Tratamientos Complementarios.

Constraints e indices:
PRK_ para llaves primarias.
UQK_ para llaves unicas.
FRK_ para llaves foraneas.
CHK_ para validaciones CHECK.

Comentarios: Cada tabla incluye COMMENT ON TABLE en el script SQL, mas porque lo pide la convencion que por otra cosa,
prefiero los comentarios sobre el script.

Integracion con otros esquemas: Las columnas marcadas como FK simulada
(ID_REFERENCIA_EXT, ID_ADMISION_EXT, ID_EXPEDIENTE_EXT, ID_CONSULTA_EXT, ID_PERSONAL_*) apuntan a tablas ya
existentes en otros esquemas de VITAL, pero no se como se ven realmente, debemos cambiarlas luego.

ESTRUCTURA

Buzon y Admision
MNT_MST_BUZON_REFERENCIA: Recibe unicamente el ID de referencia generado en Consulta Externa (ID_REFERENCIA_EXT) y controla
su estado en el buzon(PENDIENTE, ADMISIONADA, RECHAZADA, CANCELADA). Todos los datos de la referencia (motivo, especialidad,
expediente, paciente, medico que envia) se consultan del esquema de origen sin duplicarlos.

MNT_MST_ADMISION: Admisiona al paciente en MNTC soportando dos origenes:

VITAL: Enlazado a ID_BUZON.
PAPEL: Para centros sin VITAL; se enlaza a la admision/expediente
general y registra NUMERO_HOJA_PAPEL y CENTRO_PROCEDENCIA_PAPEL.

Estados: ADMISIONADO, EN_PROCESO_DE_ATENCION, FINALIZADO, CANCELADO.

Catalogos

MNT_CAT_VALORACION: Catalogo unificado para los selectores de valoracion fisica (COLOR, ASPECTO, CAPA_LENGUA,
ZONA_LENGUA, OLOR, CANTIDAD, CONSISTENCIA, FRECUENCIA, PARTE_CUERPO, HORA_DIA, EMOCION, SABOR). Se pobla
mediante INSERT y el frontend filtra por TIPO_PARAMETRO y APLICA_A.

MNT_CAT_TIPO_TERAPIA: Catalogo maestro de las 15 terapias complementarias disponibles.

Consulta MNTC y Valoracion Fisica

MNT_MST_CONSULTA: Enlaza la admision (ID_ADMISION) y la consulta externa (ID_CONSULTA_EXT, donde ya vive el SOAP).
Registra emocion predominante, sabor favorito, color favorito (campo libre) y observaciones propias de MTC.

Tablas de examen fisico:
MNT_DET_EXAMEN_TEGUMENTARIO: Cabello, Piel y Unas (color y aspecto).
MNT_DET_EXAMEN_LENGUA: Color, capa y zona afectada.
MNT_DET_EXAMEN_HECES: Color, olor, cantidad, consistencia y frecuencia.
MNT_DET_EXAMEN_ORINA: Color, olor, cantidad y frecuencia.
MNT_DET_EXAMEN_SUDORACION: Parte del cuerpo, hora del dia y olor.

Prescripcion, Medicina Natural y Sesiones

MNT_DET_PRESCRIPCION_TERAPIA: Terapias recetadas en consulta (ID_TIPO_TERAPIA), cantidad de sesiones, frecuencia y especificaciones.

MNT_DET_MEDICINA_NATURAL: Tratamientos naturales de tipo COCIMIENTO, INFUSION o POMADA con campos libres para preparado,
ingredientes, dosis, via y duracion.

MNT_MST_SESION_TERAPIA: Controla cada cita/sesion a la que asiste el paciente (NUMERO_SESION, FECHA_SESION,
PROXIMA_CITA, ESTADO_SESION, OBSERVACIONES_SESION).

Evaluacion de Dolor y Bienestar (Antes y Despues)

MNT_DET_EVALUACION_DOLOR: Registra las 4 escalas del 1 al 10 (ESCALA_DOLOR, ESCALA_MALESTAR_SINTOMA,
ESCALA_ACTIVIDAD_AFECTADA, ESCALA_BIENESTAR_GENERAL) en MOMENTO (ANTES / DESPUES). Puede vincularse a
ID_CONSULTA (evaluacion base) o a ID_SESION (sesiones posteriores).

MNT_DET_UBICACION_DOLOR: Guarda las zonas anatomicas, lateralidad, intensidad y coordenadas (COORD_X, COORD_Y)
marcadas en el diagrama corporal del frontend.

Tablas de Procedimiento por Terapia (15 Terapias)

Cada terapia cuenta con su tabla MNT_DET_* que puede vincularse a ID_CONSULTA (para definir que se le va a
aplicar al paciente antes de la evaluacion) o a ID_SESION (para registrar lo ejecutado en cada sesion):

1. MNT_DET_ACUPUNTURA
2. MNT_DET_MOXIBUSTION
3. MNT_DET_VENTOSAS
4. MNT_DET_SONIDOTERAPIA
5. MNT_DET_SHIATSU
6. MNT_DET_ANMA_MASAJE
7. MNT_DET_TAICHI
8. MNT_DET_QIGONG
9. MNT_DET_MEDITACION
10. MNT_DET_REFLEXOLOGIA_PODAL
11. MNT_DET_TERAPIA_NEURAL
12. MNT_DET_CRANEOPUNTURA
13. MNT_DET_FARMACOPUNTURA
14. MNT_DET_ELECTROACUPUNTURA
15. MNT_DET_AURICULOPUNTURA

FLUJO COMPLETO DE EJEMPLO (REFERENCIA DIGITAL: ACUPUNTURA POR DOLOR LUMBAR)

1. Llegada al Buzon
Desde Consulta Externa se emite la referencia digital.
INSERT en MNT_MST_BUZON_REFERENCIA con ID_REFERENCIA_EXT y ESTADO_BUZON = 'PENDIENTE'.

2. Admision en MNTC
UPDATE en MNT_MST_BUZON_REFERENCIA a ESTADO_BUZON = 'ADMISIONADA'.
INSERT en MNT_MST_ADMISION (ORIGEN_REFERENCIA = 'VITAL', ID_BUZON, ID_EXPEDIENTE_EXT, ESTADO = 'ADMISIONADO').

3. Consulta MNTC (Valoracion y Planificacion)
UPDATE en MNT_MST_ADMISION a ESTADO = 'EN_PROCESO_DE_ATENCION'.
INSERT en MNT_MST_CONSULTA (enlazando ID_ADMISION e ID_CONSULTA_EXT, mas emocion, sabor y color favorito).
INSERT en MNT_DET_EXAMEN_TEGUMENTARIO, MNT_DET_EXAMEN_LENGUA, MNT_DET_EXAMEN_HECES, MNT_DET_EXAMEN_ORINA y
MNT_DET_EXAMEN_SUDORACION usando IDs de MNT_CAT_VALORACION.
INSERT en MNT_DET_PRESCRIPCION_TERAPIA (seleccionando Acupuntura desde MNT_CAT_TIPO_TERAPIA, numero de sesiones y frecuencia).
(Opcional) INSERT en MNT_DET_MEDICINA_NATURAL si se indica pomada, cocimiento o infusion.

Detalle previo del procedimiento:
INSERT en MNT_DET_ACUPUNTURA con ID_CONSULTA (definiendo puntos/meridianos, calibre, tecnica y tiempo de retencion
que se aplicara al paciente).

Evaluacion base (Antes y Despues):
INSERT en MNT_DET_EVALUACION_DOLOR (ID_CONSULTA, MOMENTO = 'ANTES') + MNT_DET_UBICACION_DOLOR (zona lumbar en el diagrama).
Al finalizar la atencion inicial, INSERT en MNT_DET_EVALUACION_DOLOR (ID_CONSULTA, MOMENTO = 'DESPUES') +
MNT_DET_UBICACION_DOLOR.

4. Sesiones de Terapia (Sesion 2, 3, ... N)
MNT_MST_ADMISION.ESTADO se mantiene en 'EN_PROCESO_DE_ATENCION'.

Por cada sesion a la que asiste el paciente:
INSERT en MNT_MST_SESION_TERAPIA (ID_CONSULTA, NUMERO_SESION, ESTADO_SESION = 'REALIZADA', OBSERVACIONES_SESION, PROXIMA_CITA).
Evaluacion ANTES: INSERT en MNT_DET_EVALUACION_DOLOR (ID_SESION, MOMENTO = 'ANTES') + MNT_DET_UBICACION_DOLOR.
Procedimiento ejecutado: INSERT en MNT_DET_ACUPUNTURA con ID_SESION registrando los puntos, respuesta De Qi y tiempo aplicados en esa sesion.
Evaluacion DESPUES: INSERT en MNT_DET_EVALUACION_DOLOR (ID_SESION, MOMENTO = 'DESPUES') + MNT_DET_UBICACION_DOLOR.

5. Finalizacion
Al completar todas las sesiones:
UPDATE en MNT_DET_PRESCRIPCION_TERAPIA a ESTADO = 'COMPLETADA'.
UPDATE en MNT_MST_ADMISION a ESTADO = 'FINALIZADO'.