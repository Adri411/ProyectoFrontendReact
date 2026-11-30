# PURO FUTBOL

Avance sobre la estructura original. Se han separado las páginas, los componentes, los estilos y los tipos sin añadir funcionalidades.

## Ejecutar

Arranca el backend Express con MongoDB. Copia `.env.example` a `.env` y comprueba el puerto. Ejecuta `npm install` y `npm run dev`. Usa una cuenta real del backend; el listado de usuarios requiere el rol Administrador.

## Implementado

- Login y cierre de sesión; token en memoria para consultas privadas.
- Buscador local, ordenación, paginación y ficha de jugadores originales.
- Perfil con los datos del login.
- Listado de usuarios del backend, con paginación y acceso de administrador.
- Navegación sencilla mediante estado.

## Pendiente

React Router, contexto, recuperación de sesión al recargar, custom hooks, tema compartido, CRUD, búsqueda HTTP con debounce, inicio y 404. No es la entrega final.

## Organización

- `App.tsx`: sesión y navegación.
- `pages`: pantallas y su lógica.
- `components`: menú, barra superior y ficha de jugador.
- `styles/estilos.ts`: estilos de Emotion existentes.
- `types/tipos.ts`: interfaces existentes.
- `services/api.ts`: dirección del backend.
