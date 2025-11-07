# Frontend - Login / Register

Estos componentes Vue están preparados para conectarse a tu backend que ejecutas desde Visual Studio 2022.


 Archivos creados/actualizados:
 - `login.vue` — formulario de inicio de sesión y llamada a `/api/auth/login`.
 - `register.vue` — formulario de registro y llamada a `/api/auth/register`.
 - `src/services/api.js` — instancia de axios con `baseURL` configurable.
 
 Si tu proyecto es un proyecto Quasar (como parece), prefiero usar el patrón de Quasar:

 - `src/boot/axios.js` — archivo boot que inyecta `this.$axios` y exporta `api` (instancia de axios).
 - `src/components/auth/LoginForm.vue` — componente con UI basada en Quasar (`q-input`, `q-btn`).
 - `src/components/auth/RegisterForm.vue` — componente de registro para Quasar.

Cómo usarlo (resumen):

1. Instala dependencias del frontend (si no tienes proyecto aún):

```bash
npm init -y
npm install vue axios
```

2. Configura la URL de tu backend. Por ejemplo, si Visual Studio ejecuta tu API en `https://localhost:5001`, exporta la variable de entorno:
 
 2. Configura la URL del backend. Por ejemplo, si Visual Studio ejecuta tu API en `https://localhost:5001`, exporta la variable de entorno:

Windows (cmd.exe):

```cmd
set VUE_APP_BACKEND_URL=https://localhost:5001
```

O añade la variable en el archivo de configuración de tu proyecto (por ejemplo `.env`).

3. Ejecuta tu frontend (depende de cómo tengas montado tu proyecto Vue). En un proyecto creado con Vite o Vue CLI, arranca normalmente con `npm run dev` o `npm run serve`.


 Notas y recomendaciones:
 - Asegúrate de que el backend permite CORS desde el origen donde sirves el frontend.
 - Ajusta los endpoints en `login.vue` y `register.vue` si tu backend usa rutas distintas.
 - Estos componentes usan la Composition API (`<script setup>`) y requieren Vue 3.

 Si usas Quasar:
 - El boot file `src/boot/axios.js` ya fue creado y exporta `api` que usan los componentes.
 - Integra los componentes en tus páginas o rutas: por ejemplo, registra rutas con nombres `login` y `register` y usa `<LoginForm/>` y `<RegisterForm/>`.

 Ejemplo rápido de router (src/router/routes.js):

 ```js
 {
	 path: '/login',
	 name: 'login',
	 component: () => import('src/components/auth/LoginForm.vue')
 },
 {
	 path: '/register',
	 name: 'register',
	 component: () => import('src/components/auth/RegisterForm.vue')
 }
 ```

Siguientes pasos que puedo hacer por ti:
- Integrar estos componentes en una SPA con `vue-router`.
- Añadir manejo de tokens (almacenamiento seguro) y redirecciones.
- Crear componentes reutilizables y tests.
