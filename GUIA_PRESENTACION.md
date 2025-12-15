# Guía breve para video de presentación – Healthy Web

Esta guía te lleva paso a paso por la app para cubrir los criterios de evaluación. Incluye qué mostrar en pantalla y líneas sugeridas para narrar (sin ser demasiado técnico).

Índice:
1) Login (10%)
2) Pacientes – CRUD (15%)
3) Citas del Paciente – CRUD + filtros (20%)
4) Cita + Módulo Especializado (Notas Psicológicas) (20%)
5) Reportes web (15%)
6) Exportación CSV (15%)
7) Cierre y claridad del flujo

---

## Preparación (antes de grabar)
- Backend encendido y variable `VITE_API_BASE` configurada.
- Usuario de prueba válido.
- Abre el navegador con la app y, si quieres, ten a mano las DevTools (pestaña Network) para mostrar el token y las cabeceras.
- Limpia `localStorage` si necesitas mostrar el flujo desde cero.

Frase inicial sugerida:
- “En este video voy a mostrar el flujo completo: login, gestión de pacientes, citas, el módulo especializado de notas psicológicas, reportes y exportación a CSV.”

---

## 1) Inicio de sesión (Login Web) – 10%

Acción:
- Abre la app. Muestra la pantalla de “Iniciar Sesión”.
- Ingresa usuario y contraseña válidos.
- Verifica que navega al dashboard sin errores.
- (Opcional) Muestra en DevTools que el backend respondió con un JWT y que quedó guardado en `localStorage` como `access`.
- Refresca la página para demostrar persistencia de sesión.

Diálogo sugerido:
- “Ingreso con mi usuario y contraseña. Al autenticarse, la app guarda el token JWT y me lleva al inicio.”
- “El token va automáticamente en cada petición como ‘Authorization: Bearer ...’. Si recargo, mi sesión se mantiene gracias al almacenamiento local.”
- “Si no tengo token, las rutas privadas redirigen al login.”

Qué se evalúa (menciona brevemente):
- “Login real con JWT, manejo adecuado del token y persistencia sin errores.”

---

## 2) Lista de Pacientes (CRUD Web) – 15%

Acción:
- En el menú, entra a “Pacientes”.
- Muestra la lista paginada.
- Usa el buscador por nombre/apellido y el filtro por género.
- Crea un nuevo paciente (botón “Nuevo paciente”), guarda y vuelve a la lista.
- Edita un paciente (botón “Editar”), guarda cambios y muestra que se reflejan.
- Elimina un paciente (confirmación) y verifica que la tabla se actualiza.
- Navega entre páginas si es necesario.

Diálogo sugerido:
- “Aquí vemos la lista de pacientes. Puedo buscar por nombre y filtrar por género.”
- “Creo un paciente nuevo y al guardar se muestra en la tabla.”
- “Ahora edito un registro y confirmo que los cambios aparecen.”
- “También puedo eliminar un paciente; el sistema confirma y actualiza la lista.”
- “Esta vista consume el endpoint ‘/pacientes/’ con paginación, filtros y operaciones CRUD.”

Qué se evalúa:
- “Consumo correcto de ‘/pacientes/’, paginación, filtros y operaciones CRUD sin errores.”

---

## 3) Lista de Citas del Paciente – 20%

Acción:
- Desde Pacientes, usa el botón “Citas” en un paciente para entrar a “/pacientes/:id/citas” (lista de citas ya filtrada por ese paciente).
- Alternativamente, entra a “Citas” y filtra por Paciente, Tipo, Fecha inicio/fin.
- Crea una nueva cita (botón “Nueva cita”), selecciona paciente, tipo y fecha/hora; guarda.
- Edita una cita existente y guarda cambios.
- Elimina una cita y confirma que la tabla se actualiza.

Diálogo sugerido:
- “Desde un paciente puedo ver sus citas directamente. La lista soporta filtros por paciente, tipo y rango de fechas.”
- “Creo una nueva cita asociada al paciente, la edito y también puedo eliminarla.”
- “El módulo funciona con el endpoint ‘/citas/’ para GET/POST/PUT/DELETE y respeta el filtro por paciente.”

Qué se evalúa:
- “Funcionamiento completo de ‘/citas/’, filtrado por paciente y relación paciente–cita sin errores.”

---

## 4) Vista de Cita + Módulo Especializado (Notas Psicológicas) – 20%

Acción:
- En la tabla de Citas, usa “Registrar nota” para ir a Notas con la cita preseleccionada (?cita=ID). Alternativamente “Editar nota”.
- Muestra que la página de Notas resalta la cita seleccionada y bloquea filtros que no aplican.
- Crea/edita la nota psicológica asociada a esa cita y guarda.
- Vuelve a la lista y verifica que la nota quedó ligada a la cita.

Diálogo sugerido:
- “Al abrir una cita, puedo acceder al módulo especializado de notas psicológicas. La nota se asocia directamente con la cita.”
- “La interfaz lo deja claro: se resalta la cita seleccionada y los filtros se adaptan.”
- “Puedo registrar o editar la información sin errores y permanece vinculada a la cita correspondiente.”

Qué se evalúa:
- “Claridad del diseño, integración correcta con la cita, carga y edición de la información especializada.”

---

## 5) Reportes Web – 15%

Acción:
- Entra a “Reportes”.
- Selecciona filtros: Paciente (opcional), Tipo de cita y fechas.
- Presiona “Generar reporte”.
- Muestra la tabla con los resultados.

Diálogo sugerido:
- “Desde reportes puedo obtener el conjunto de citas filtradas por paciente, tipo y fechas.”
- “Genero el reporte y aquí veo los resultados en la tabla, listos para revisión o exportación.”

Qué se evalúa:
- “Funcionamiento del módulo de reportes, filtros correctos y datos esperados.”

---

## 6) Exportación CSV – 15%

Acción:
- Con el reporte en pantalla, presiona “Exportar CSV”.
- Abre el archivo descargado y muestra su contenido (cabeceras + filas).
- Verifica que coincide con lo mostrado en la web.

Diálogo sugerido:
- “Exporto el reporte a CSV. El archivo incluye cabeceras y los datos coinciden con los resultados en pantalla.”
- “El formato es compatible para abrir en Excel o Google Sheets.”

Qué se evalúa:
- “Exportación correcta, estructura adecuada y datos consistentes.”

---

## 7) Cierre: claridad del flujo y explicación final

Acción:
- Resume brevemente el recorrido.
- Destaca estabilidad, coherencia y dominio del flujo.

Diálogo sugerido:
- “Hicimos login con token persistente, gestionamos pacientes y citas, registramos la nota psicológica de una cita, generamos reportes y exportamos a CSV.”
- “La navegación es estable, los filtros funcionan y todas las operaciones CRUD responden sin errores.”
- “Con esto concluye la demostración.”

---

## Apéndice útil (por si lo preguntas brevemente)
- Seguridad y rutas privadas:
  - “Las rutas privadas requieren token; sin token, la app redirige a /login.”
  - “El token se guarda en `localStorage` (‘access’) y Axios lo envía en cada petición como Bearer.”
- Rutas rápidas:
  - `/login`, `/` (dashboard), `/pacientes`, `/pacientes/nuevo`, `/pacientes/:id/editar`
  - `/citas`, `/citas/nueva`, `/citas/:id/editar`, `/pacientes/:id/citas`
  - `/notas`, `/notas/nueva?cita=ID`, `/notas/:id/editar`
  - `/reportes`

Consejos de grabación:
- Mantén la voz en presente y frases cortas.
- Si algo falla, menciona el manejo de errores visible (mensajes en rojo) y repite la acción.
- Deja 1–2 segundos en silencio al cambiar de vista para que el evaluador vea los cambios.
