# USO DE REACT

## Vite

- Vite es una herramienta de construcción (build tool) para aplicaciones web modernas.

- Fue creada por Evan You (creador de Vue.js), pero funciona con muchos frameworks: React, Vue, Svelte, Preact, Lit, etc.

- Su principal objetivo es ofrecer un entorno de desarrollo mucho más rápido y eficiente que herramientas tradicionales como Create React App (CRA) o Webpack.

**¿Para qué se usa con React?**

- Levantar un servidor local para ver la app en el navegador.
- Compilar JSX (el HTML mezclado con JavaScript que usa React).
- Empaquetar el proyecto para producción (optimizar, minificar, etc.).

[Pagina de Vite](https://vite.dev/)

**Para iniciar un proyecto con vite**

```bash
npm create vite@latest
```

## Variantes en Vite para React

![Variantes de react](./img/variantes.png)

### 1. TypeScript
- Configura el proyecto para usar **React con TypeScript**.  
- TypeScript es un *superset* de JavaScript que añade **tipado estático**.  
- **Beneficio:** detecta errores antes de ejecutar y hace que el código sea más mantenible.  

---

### 2. TypeScript + SWC
- Igual que el anterior, pero usando **SWC** (un compilador en Rust, mucho más rápido que Babel).  
- Compila y transpila el código de forma más veloz.  
- **Beneficio:** arranques y recargas más rápidas, ideal para proyectos grandes.  

---

### 3. JavaScript
- Configura React con **JavaScript puro** (sin tipado).  
- Es la opción más simple y directa.  
- **Beneficio:** no necesitas aprender TypeScript, todo es JS estándar.  

---

### 4. JavaScript + SWC
- Igual que el anterior, pero usando **SWC** como compilador.  
- **Beneficio:** mismo React con JS normal, pero con compilación más rápida.  

---

### 5. React Router v7
- Agrega **React Router v7** ya preconfigurado.  
- React Router es la librería más usada para manejar **rutas y navegación** en aplicaciones React (ejemplo: `/login`, `/dashboard`).  
- **Beneficio:** si tu app necesita varias páginas, ya lo tienes listo.  

---

### 6. TanStack Router
- Alternativa más nueva y avanzada a React Router.  
- Tiene un sistema de rutas más **declarativo** y pensado para proyectos grandes.  
- **Beneficio:** mejor manejo de datos + rutas modernas (aunque menos popular que React Router).  

---

### 7. RedwoodSDK
- Opción avanzada relacionada con **RedwoodJS**, un framework que combina React con GraphQL y otras herramientas.  
- **Uso recomendado:** no suele usarse en proyectos simples, más para entornos complejos.  

---

### 8. RSC (React Server Components)
- Configura el proyecto para usar **React Server Components**.  
- Funcionalidad experimental que permite renderizar parte de la app en el **servidor** en lugar del navegador.  
- **Beneficio:** mejor rendimiento en aplicaciones grandes, aunque aún es una tecnología emergente.  


**Instalar dependecias (Modulos)**

```bash
npm install
```

**Levantar el servidor**
```bash
npm run dev
```

## React Bootstrap

React Bootstrap es una librería que combina React con Bootstrap, uno de los frameworks de CSS más usados en el mundo.

Bootstrap proporciona componentes visuales ya diseñados (botones, menús, formularios, modales, etc.) y un sistema de grid (rejilla) para hacer interfaces responsivas fácilmente.

**Instalacion**

```bash
npm install react-bootstrap bootstrap
```

**Aplicacion de los estilos de bootstrap de forma global**

En nuestro archivo main.jsx debemos agreagar:

```javascript
import 'bootstrap/dist/css/bootstrap.min.css';
```