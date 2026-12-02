# Pruebas de PURO FUTBOL

## Comprobaciones realizadas

| Prueba | Resultado |
| --- | --- |
| TypeScript (`tsc -b`) | Correcto, sin errores |
| Servicio HTTP: métodos POST, PUT, DELETE, cabecera JWT y cuerpo JSON | Correcto con `fetch` simulado |
| Servicio HTTP: respuesta 403 y fallo de conexión | Correcto con `fetch` simulado |
| Compilación Vite | No comprobada: falta el módulo nativo de Rolldown para Linux en las dependencias suministradas |
| Integración con Express y MongoDB reales | Pendiente: no se ha conectado a la base de datos |

Las pruebas con `fetch` simulado comprueban el servicio HTTP de forma aislada, no los CRUD completos ni la interfaz.

- [ ] Navegación entre jugadores, usuarios y perfil.
- [ ] Edición de jugadores mediante el ID de la URL.
- [ ] Edición de usuarios mediante el ID de la URL.
- [ ] Navegación hacia atrás y adelante del navegador.
- [ ] Carga correcta de datos al cambiar el ID.

## Pruebas manuales pendientes

Arranca el backend y el frontend según el README. Utiliza una base de datos de pruebas y crea registros desechables para las operaciones destructivas. Marca cada casilla solo después de comprobar el resultado.

- [ ] Iniciar sesión con una cuenta válida y comprobar que el perfil muestra su nombre, correo y rol.
- [ ] Introducir credenciales incorrectas: debe aparecer un error y no entrar en la aplicación.
- [ ] Iniciar sesión como administrador: aparecen ambos listados; un usuario normal no ve el menú de usuarios ni los botones de modificación de jugadores.
- [ ] Crear un jugador de prueba y comprobar que aparece en el listado después de recargar los datos.
- [ ] Buscar por nombre con y sin tilde y probar la ordenación y la paginación.
- [ ] Abrir la ficha de un jugador: debe mostrar sus datos.
- [ ] Editar un jugador: en la pestaña Red/Network de las herramientas del navegador debe aparecer `GET /jugadores/:id`; el formulario se rellena con la respuesta. Guardar y comprobar los cambios en el listado.
- [ ] Cancelar la edición, abrir otro jugador y comprobar que se cargan los datos del nuevo ID, no los del anterior.
- [ ] Crear un usuario de prueba y comprobar que aparece en el listado.
- [ ] Editar ese usuario: comprobar `GET /usuarios/:id` con autorización Bearer, campos precargados y actualización del nombre, edad o fecha de nacimiento.
- [ ] Pulsar Eliminar en ambos recursos y cancelar: no deben desaparecer registros. Confirmar después únicamente con los registros de prueba y comprobar su desaparición. La eliminación de usuarios requiere que MongoDB admita transacciones (por ejemplo, Atlas o un replica set).
- [ ] Probar campos vacíos, datos inválidos y correo duplicado: deben mostrarse errores y no confirmar operaciones fallidas.
- [ ] Con la interfaz abierta, detener el backend y pulsar Editar: debe aparecer un mensaje de error y permitir volver al listado. Reiniciar después el backend.
- [ ] Con una conexión lenta, abrir y cancelar una edición o cambiar de sección: no debe aparecer el resultado de una petición cancelada.
- [ ] Comprobar que los estilos originales se mantienen con el tema; cambiar temporalmente el color principal en `src/styles/theme.ts` y comprobar el menú lateral. Restaurar el color original.
- [ ] Cerrar sesión y comprobar que vuelve al login.
- [ ] Ejecutar `npm run build` en el ordenador de desarrollo con las dependencias instaladas para su sistema operativo.

## Limitaciones conocidas

Todavía no existen rutas de React Router ni persistencia de sesión tras recargar, así que las pruebas de edición mediante URL y recuperación de sesión no se consideran superadas. Falta también el debounce HTTP obligatorio y los custom hooks. Estas pruebas son una revisión intermedia, no una certificación de la práctica completa.
