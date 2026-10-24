# Portfolio Multipágina – TP2

**Alumno:** Lucca Ritorto
**Comisión:** 7
**Materia:** Programación – Tecnicatura Universitaria en Programación (UTN FRT)

## Descripción

Portfolio personal desarrollado con React, que continúa el portfolio del TP1 y lo transforma en una aplicación multipágina. La navegación entre secciones se realiza con React Router DOM, sin recargar la página.

La interfaz está dividida en dos áreas: un menú lateral fijo (aproximadamente 30% del ancho) con las opciones de navegación, donde la opción activa se resalta, y un área de contenido (aproximadamente 70%) que muestra la página seleccionada. El diseño es responsive: en pantallas chicas el menú pasa a la parte superior.

## Páginas

- **Inicio (`/`):** presentación personal y perfil profesional.
- **Sobre mí (`/about`):** formación, intereses y objetivos profesionales.
- **Habilidades (`/skills`):** tecnologías y herramientas que utilizo, con su nivel.
- **Proyectos (`/projects`):** proyectos reales con su nivel de desarrollo, un botón "Ver más" para mostrar información adicional y enlace al repositorio cuando corresponde.
- **Contacto (`/contact`):** correo y enlaces a mis perfiles.
- **Página 404:** se muestra al ingresar una dirección inexistente.

## Funcionalidades

- Navegación con `BrowserRouter`, `Routes`, `Route` y `NavLink`.
- Componentes reutilizables que reciben datos mediante props (Header, SkillCard, ProjectCard, ContactItem y Sidebar).
- Listas generadas dinámicamente a partir de arrays con `map()` y `key`.
- Interacción con `useState` y `onClick` para mostrar u ocultar la información de cada proyecto.

## Tecnologías

- React
- Vite
- React Router DOM
- Tailwind CSS
- JavaScript (JSX)
- Git y GitHub

## Instalación

```
git clone https://github.com/LuccaRDP/tp2-com7-ritorto-lucca.git
cd tp2-com7-ritorto-lucca
npm install
```

## Ejecución

```
npm run dev
```

Luego abrir en el navegador la dirección que muestra la terminal (normalmente http://localhost:5173).

## Repositorio

[github.com/LuccaRDP/tp2-com7-ritorto-lucca](https://github.com/LuccaRDP/tp2-com7-ritorto-lucca)