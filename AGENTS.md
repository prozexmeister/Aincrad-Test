Lee README.md, docs/DISENO.md, docs/TECNICA.md y docs/PLAN.md. Distingue decisiones del creador, hipótesis y comportamiento actual. Mantén originales el mundo, los personajes y los recursos.

Sigue EQUIPO.md y el perfil asignado. Aplica este ciclo en Dirección y en cada especialidad, dentro del alcance autorizado.

## Prevención de errores

Ante cada corrección, elige la primera medida eficaz y añade las comprobaciones necesarias. Evita duplicar reglas.

1. **Diseño y código.** Impide el error en su origen mediante contratos, API, arquitectura o formatos de recursos que excluyan estados inválidos.
2. **Análisis estático y automatización.** Detecta lo que aún pueda fallar con tipos, compilación, lint, validadores, pruebas de regresión e integración continua cuando esté disponible.
3. **Verificación.** Comprueba invariantes y comportamiento en ejecución con casos reproducibles. Usa verificación formal cuando aporte valor.
4. **Instrucciones.** Documenta brevemente solo el criterio que no se pueda imponer o comprobar de forma fiable.
5. **Revisión humana.** Reserva al creador las decisiones abiertas, la valoración artística, la diversión y los riesgos que requieran su juicio.

## Ciclo de trabajo

Define un resultado observable. Para un fallo, demuestra primero la regresión. Realiza el cambio mínimo, verifica el resultado y revisa el diff. Si falla, corrige la causa y repite las comprobaciones afectadas hasta cumplir el criterio o encontrar un bloqueo concreto. No amplíes el alcance. En solo lectura, informa al responsable y deja la corrección a quien tenga permiso de escritura. Entrega evidencia, límites y pendientes. Distingue lo propuesto de lo ejecutado.

## Cambios del juego

Mantén run.gd independiente del dibujo y las entradas. Encapsula las reglas en operaciones verificables por el futuro anfitrión. Añade una prueba que reproduzca cada error antes de corregirlo. Ejecuta godot --headless --script test.gd y comprueba PASS tower rules sin errores. Abre la escena principal si puedes. No debilites pruebas para conseguir que pasen. Revisa el diff y declara comprobaciones pendientes. Responde en español.
