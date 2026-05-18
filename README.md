# Landing LSA

Landing page para servicios de Lengua de Señas Argentina construida con Astro, React y Vue.

## Comandos

```sh
npm install
npm run dev
npm run build
npm run preview
```

# 📘 Especificación Técnica y Funcional
## Plataforma LSA Accesible

---

# 📌 Descripción General

LSA Accesible es una plataforma web orientada a mejorar la accesibilidad digital mediante contenidos audiovisuales y herramientas interactivas relacionadas con Lengua de Señas Argentina (LSA).

El sistema permite visualizar servicios, reproducir videos explicativos, acceder a recursos educativos y generar consultas mediante formularios dinámicos.

---

# 🎯 Objetivos Funcionales

- Facilitar el acceso a información en LSA.
- Mejorar la inclusión digital.
- Permitir consultas rápidas sobre servicios accesibles.
- Brindar recursos educativos interactivos.
- Incorporar contenido multimedia accesible.

---

# 👥 Usuarios Objetivo

- Personas sordas o hipoacúsicas.
- Instituciones educativas.
- Entidades médicas.
- Organismos judiciales.
- Empresas.
- Público general interesado en LSA.

---

# ⚙️ Funcionalidades Principales

## 1. Visualización de Servicios

El sistema permite visualizar distintos servicios mediante tarjetas dinámicas.

### Características
- Video preview automático.
- Navegación por rutas.
- Vista responsive.
- Acceso a detalle individual.

---

## 2. Página de Detalle

Cada servicio posee:
- video explicativo,
- descripción,
- valor referencial,
- navegación integrada.

---

## 3. Diccionario LSA

Módulo educativo orientado al aprendizaje visual.

### Funcionalidades
- navegación por provincias,
- integración SVG interactiva,
- reproducción de videos cortos,
- futura escalabilidad educativa.

---

## 4. Formulario de Contacto

Formulario dinámico con:
- validaciones básicas,
- estados visuales,
- animaciones,
- barra de progreso,
- generación automática de mensajes.

### Flujo funcional
1. Usuario completa datos.
2. Selecciona tipo de consulta.
3. Genera mensaje sugerido.
4. Envía formulario.
5. Sistema muestra confirmación visual.

---

## 5. Integración WhatsApp

Acceso rápido mediante botón flotante.

---

# 🧱 Arquitectura Técnica

## Frontend

### Tecnologías
- Vue.js
- React
- Vite
- JavaScript ES6+
- CSS3

### Arquitectura
- Componentes reutilizables
- Separación por páginas
- Modularización de estilos
- Rutas dinámicas

---

# 📂 Organización del Proyecto

```bash
src/
│
├── components/
├── pages/
├── assets/
├── services/
├── router/
└── App.jsx

# ✨ Funcionalidades

- 🎥 Vista previa de videos en LSA
- 📱 Diseño responsive
- 🧩 Arquitectura modular por componentes
- 📚 Diccionario visual de señas
- 🗺️ Mapa interactivo de provincias (en desarrollo)
- 📩 Formulario de contacto dinámico
- ⚡ Animaciones y microinteracciones modernas
- 💬 Integración con WhatsApp
- 🐳 Entorno Dockerizado

---

# 🛠️ Tecnologías utilizadas

## Frontend
- Vue.js
- React
- Vite
- JavaScript
- CSS3

## Herramientas
- Docker
- Git
- GitHub

## Multimedia
- Cloudinary
- SVG interactivo
- Video MP4

---

# 📂 Estructura del proyecto

```bash
src/
│
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── WhatsAppButton/
│
├── pages/
│   ├── Home/
│   ├── Contacto/
│   ├── Diccionario/
│   ├── DetallePage/
│
├── assets/
│   ├── videos/
│   ├── images/
│   ├── mapas/
│
└── App.jsx
