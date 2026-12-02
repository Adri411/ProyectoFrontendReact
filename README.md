# PURO FUTBOL

Aplicación de gestión de jugadores de fútbol y usuarios, desarrollada con React, TypeScript y Emotion. Utiliza una API REST de Node.js y Express conectada a MongoDB.

## Instalación y ejecución

1. En el proyecto del backend, instala las dependencias con `npm install`.
2. Configura su `.env` con tu conexión a MongoDB, el secreto JWT y el puerto. Para desarrollo, permite el origen del frontend (`http://localhost:5173`) en `CORS_ORIGINS`.
3. Arranca el backend con `npm start`.
4. En la carpeta del frontend, instala las dependencias con `npm install`.
5. Copia `.env.example` a `.env` y comprueba la dirección del backend:

```env
VITE_API_URL=http://localhost:3000
```

6. Ejecuta `npm run dev` y abre la dirección que indique Vite (normalmente `http://localhost:5173`).

Para comprobar los tipos usa `npx tsc -b`. Para compilar usa `npm run build`. No se necesita `json-server` para esta aplicación.

## Funcionalidades implementadas

- Inicio y cierre de sesión mediante JWT y acceso al perfil.
- Listado de jugadores, búsqueda local, ordenación, paginación y ficha.
- Creación, edición y eliminación de jugadores y usuarios mediante la API REST.
- Carga del registro desde el servidor al abrir la edición, con `useEffect`, ID seleccionado y cancelación de peticiones.
- Validación de formularios, confirmación antes de eliminar y gestión de errores.
- Listado de usuarios reservado a administradores; modificación de jugadores reservada a administradores y moderadores.
- Estilos con Emotion y un tema compartido mediante `ThemeProvider`.
- Navegación mediante React Router.
- Rutas dinámicas para editar jugadores y usuarios.
- Obtención del identificador mediante useParams.
- Carga de datos actualizados mediante useEffect.

## Organización

- `App.tsx`: sesión y navegación mediante estado.
- `pages/`: pantallas, listados y carga de datos.
- `components/`: menús, ficha y formularios reutilizables.
- `services/api.ts`: dirección de la API y peticiones de modificación.
- `styles/`: componentes estilizados, tema y tipos de Emotion.
- `types/`: interfaces de los datos.

## Usuario de pruebas

Utiliza una cuenta de administrador ya existente en tu backend de desarrollo para probar ambos CRUD. Si necesitas crear una cuenta de prueba, el endpoint `POST /api/auth/register` admite nombre, email y password; el rol por defecto es Usuario. En tu propia base de datos de pruebas, puedes asignar el rol Administrador a esa cuenta desde MongoDB Compass o Atlas. No utilices cuentas ni datos reales para las pruebas de eliminación. No se incluyen credenciales ni secretos en el repositorio.

## Pruebas y estado actual

Consulta `PRUEBAS.md` para los resultados de la revisión y las pruebas manuales pendientes.

Queda por implementar React Router (incluida la recarga de edición al cambiar el ID de la URL), AuthContext y recuperación de sesión, custom hooks, búsqueda HTTP con debounce de 400 ms, página de inicio y página 404. La navegación actual utiliza `useState` y la edición depende del ID seleccionado en la tabla. El proyecto aún no cumple todos los requisitos de la práctica.
