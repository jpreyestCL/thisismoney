# Revisión del 24 de diciembre de 2026

Mantener la compatibilidad de las partidas del juego original mientras v2 conserve su copia pública. La integración en este repositorio no actualiza automáticamente esa copia.

| PR | Acción recomendada antes de integrar |
|---|---|
| #24 | Revisar por separado la configuración del entorno y permisos. No afecta a partidas. |
| #44 | Resolver conflictos en una rama nueva y separar misiones, mercado y combate. Probar una partida antigua antes de integrar. |
| #47 | Revisar primero la mecánica de aspiración y consumo de carga. |
| #51 | Reproducir el agotamiento de arena sobre #47 y conservar la corrección si aún falla. |
| #52 | Probar el cronómetro al guardar, reanudar y completar. Puede revisarse aparte. |
| #53 | Establecer el escenario base para comparar las siguientes cuatro propuestas. |
| #54 | Contrastar la ubicación del horno con #57 y conservar una sola definición. |
| #55 | Medir carga y memoria móvil antes de aceptar el aumento de granos. |
| #56 | Probar colisiones de playa sobre la geometría final de #55. |
| #57 | Verificar salida del horno y acceso desde la cabina sobre la combinación final. |

Estas decisiones se basan en los títulos y la fusionabilidad. Falta validar jugabilidad en dispositivo. No cerrar propuestas solo porque se solapan.
