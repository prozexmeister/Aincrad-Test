# Skills de pstack para Aincrad

Selección de [cursor/plugins, revisión 6e5454d3](https://github.com/cursor/plugins/tree/6e5454d3122958dd6a90e7299668a37cf2440ec3/pstack/skills). Se conservan las guías originales en inglés con su [licencia MIT](LICENSE).

En cada encargo, consulta solo la guía pertinente de tu fila por su enlace local. Las dos son complementarias. Aplica sus criterios dentro del alcance autorizado por Dirección y las normas de [AGENTS.md](../../AGENTS.md) y [EQUIPO.md](../../EQUIPO.md). La lectura es explícita y funciona sin instalar Cursor ni activar comandos automáticos. Una guía no autoriza a eliminar pruebas, cambiar permisos, delegar, publicar ni hacer commits.

| Perfil | Guías | Ejemplo de aplicación |
|---|---|---|
| Dirección | [sequence-verifiable-units](skills/principle-sequence-verifiable-units/SKILL.md) · [encode-lessons-in-structure](skills/principle-encode-lessons-in-structure/SKILL.md) | Dividir el hito en entregas comprobables y convertir errores repetidos en controles previos. |
| Arquitectura | [type-system-discipline](skills/principle-type-system-discipline/SKILL.md) · [boundary-discipline](skills/principle-boundary-discipline/SKILL.md) | Separar los datos de red de los contratos tipados de simulación. Verificar que la vista no decide el daño. |
| Combate | [model-the-domain](skills/principle-model-the-domain/SKILL.md) · [test-behavior-not-implementation](skills/principle-test-behavior-not-implementation/SKILL.md) | Representar fases y transiciones explícitas. Contrastar el daño justo dentro y fuera del alcance. |
| Red y cooperativo | [make-operations-idempotent](skills/principle-make-operations-idempotent/SKILL.md) · [boundary-discipline](skills/principle-boundary-discipline/SKILL.md) | Validar intenciones en el anfitrión y comprobar que repetir el mismo evento tras reconectar no duplica la victoria. |
| Mundo | [model-the-domain](skills/principle-model-the-domain/SKILL.md) · [experience-first](skills/principle-experience-first/SKILL.md) | Describir las restricciones de los pisos 1 y 100 y recorrer la ruta desde el punto de aparición. |
| Balance | [explain-the-number](skills/principle-explain-the-number/SKILL.md) · [test-behavior-not-implementation](skills/principle-test-behavior-not-implementation/SKILL.md) | Definir qué resultado cambiaría una decisión. Comparar recompensas con semillas iguales e informar de la dispersión. |
| Arte y UI | [experience-first](skills/principle-experience-first/SKILL.md) · [exhaust-the-design-space](skills/principle-exhaust-the-design-space/SKILL.md) | Comparar variantes de un aviso de ataque en el mismo encuadre. Evaluar la silueta y la lectura junto al HUD. |
| Calidad | [prove-it-works](skills/principle-prove-it-works/SKILL.md) · [fix-root-causes](skills/principle-fix-root-causes/SKILL.md) | Reproducir el fallo sobre el artefacto real, aislar la primera causa y verificar de nuevo sin editar la implementación. |

Para cifras de rendimiento, Balance y Calidad pueden consultar también [benchmark-checklist](skills/benchmark-checklist/SKILL.md). Distingue hipótesis de mediciones y anota escenario, repeticiones, variación y errores. En Balance, Claude ejecuta las simulaciones técnicas y Codex interpreta los datos.

En la entrega, indica qué observaste y qué falta comprobar. Los ejemplos son criterios para futuros encargos.
