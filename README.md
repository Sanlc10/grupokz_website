# Grupo KZ - Sitio Web Corporativo

Sitio web profesional para Grupo KZ, fabricante líder de bolsas de polietileno y celofán con más de 30 años de experiencia en Puebla, México.

## Stack Tecnológico

- **Vite 5.4** - Build tool y dev server ultrarrápido
- **React 18.3** - Librería de UI moderna
- **React Router 6.22** - Navegación SPA
- **Tailwind CSS 3.4** - Framework de estilos utility-first
- **Lucide React** - Iconos modernos y accesibles

## Características

- Diseño responsive (mobile-first)
- Navegación fluida entre páginas
- Formulario de contacto con validación
- Componentes modulares y reutilizables
- Sistema de diseño consistente basado en `style.json`
- Header sticky con menú móvil animado
- Optimizado para SEO
- Accesibilidad WCAG AA

## Estructura del Proyecto

```
grupokz_web/
├── public/
│   └── images/              # Imágenes del sitio (placeholders)
├── src/
│   ├── components/
│   │   ├── common/          # Componentes reutilizables
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   └── Section.jsx
│   │   ├── home/            # Componentes específicos de Home
│   │   │   ├── Hero.jsx
│   │   │   ├── TrustBadge.jsx
│   │   │   ├── Benefits.jsx
│   │   │   └── Products.jsx
│   │   └── layout/          # Layout principal
│   │       ├── Header.jsx
│   │       ├── Footer.jsx
│   │       └── Layout.jsx
│   ├── pages/               # Páginas principales
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   └── Contact.jsx
│   ├── App.jsx              # Configuración de rutas
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales + Tailwind
├── tailwind.config.js       # Configuración de Tailwind
├── vite.config.js           # Configuración de Vite
├── package.json
└── README.md
```

## Instalación y Configuración

### Prerrequisitos

- Node.js 18+
- npm 9+

### Instalación

1. Clonar el repositorio o descargar los archivos

2. Instalar las dependencias:
```bash
npm install
```

### Scripts Disponibles

#### Modo Desarrollo
```bash
npm run dev
```
Inicia el servidor de desarrollo en `http://localhost:5173`
- Hot Module Replacement (HMR)
- Recarga automática al guardar cambios

#### Build de Producción
```bash
npm run build
```
Genera los archivos optimizados en la carpeta `dist/`
- Minificación de código
- Tree shaking
- Optimización de assets

#### Preview de Producción
```bash
npm run preview
```
Sirve los archivos del build de producción localmente para testing

## Páginas del Sitio

### 1. Inicio (`/`)
- Hero section con CTA principal
- Trust badges (30 años, cobertura nacional, etc.)
- Grid de beneficios (4 cards)
- Catálogo de productos (6 categorías)

### 2. Nosotros (`/nosotros`)
- Historia y misión de la empresa
- Sección de experiencia con imagen
- Alcance nacional
- Grid de valores corporativos

### 3. Productos (`/productos`)
- Producto destacado: Bolsa con Pegol
- Características y beneficios
- Usos ideales (6 categorías)
- Catálogo completo

### 4. Contacto (`/contacto`)
- Formulario de cotización con validación
- Información de contacto
- Horarios de atención
- Mapa de ubicación (placeholder)

## Componentes Principales

### Button
Botón reutilizable con variantes:
- `primary` - Fondo verde, texto blanco
- `secondary` - Outline verde
- `outline` - Borde gris

Tamaños: `sm`, `md`, `lg`

```jsx
<Button href="/contacto" variant="primary" size="lg" icon={ArrowRight}>
  Cotizar Ahora
</Button>
```

### Card
Tarjeta versátil para contenido:
```jsx
<Card
  icon={Award}
  title="Título"
  description="Descripción"
  footer={<Button>Acción</Button>}
/>
```

### Section
Wrapper para secciones con spacing consistente:
```jsx
<Section background="cream" padding="lg">
  {children}
</Section>
```

## Personalización de Estilos

El sistema de diseño se basa en `style.json` y está configurado en [tailwind.config.js](tailwind.config.js):

### Colores Principales
- `primary` - Verde bosque: `#1a4d2e`
- `primary-dark` - Verde oscuro: `#0f3a1f`
- `primary-light` - Verde claro: `#2d6a4f`
- `cream` - Fondo alternativo: `#faf9f6`

### Tipografía
- Fuente: Inter (Google Fonts)
- Tamaños: Sistema escalado de Tailwind

### Espaciado
Rhythm basado en múltiplos de 8px: 16, 24, 32, 48, 64, 80, 120

## Contenido Multimedia

### Imágenes Implementadas ✓
Todas las imágenes están integradas usando Unsplash:

**Página de Inicio:**
- Hero section: Producción industrial de empaques (`photo-1586528116311-ad8dd3c8310d`)

**Página Nosotros:**
- Imagen de fábrica: Interior de instalaciones modernas (`photo-1581091226825-a6a2a5aee158`)
- Imagen de maquinaria: Equipos industriales (`photo-1565793298595-6a879b1d9492`)

**Página Productos:**
- Producto destacado: Bolsas resellables transparentes (`photo-1625740890099-7b143ec0aeb0`)

**Características de las imágenes:**
- Carga lazy (`loading="lazy"`)
- Alt texts descriptivos en español
- Responsive con `object-cover`
- URLs optimizadas con parámetros `w` y `q`

### Google Maps ✓
Mapa interactivo integrado en la página de contacto:
- Ubicación: AV. LIBERTAD 3208, COL. STA. CATARINA, Puebla
- Iframe responsive con aspect-ratio
- Carga lazy para optimización
- Controles de zoom y navegación completos

## Próximos Pasos

### Formulario de Contacto
Actualmente el formulario es simulado. Integrar con:
- Backend API
- Servicio de email (SendGrid, Mailgun)
- CRM o sistema de gestión de leads

### SEO
- Añadir meta tags específicos por página
- Implementar Schema.org markup
- Sitemap.xml
- robots.txt

### Analytics
- Google Analytics 4
- Facebook Pixel (si se usa publicidad)
- Hotjar o similar para heatmaps

### Performance
- Lazy loading de imágenes
- Code splitting por ruta (ya implementado)
- Preload de recursos críticos
- Service Worker / PWA

## Navegación

- `/` - Inicio
- `/nosotros` - Acerca de la empresa
- `/productos` - Catálogo de productos
- `/contacto` - Formulario y datos de contacto

## Soporte de Navegadores

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Licencia

Copyright © 2024 Grupo KZ. Todos los derechos reservados.

## Contacto

**Grupo KZ**
AV. LIBERTAD 3208
COL. STA. CATARINA
C.P. 72595
Puebla, México

Horario: Lun - Sáb: 8:00 AM – 6:00 PM

---

Desarrollado con React + Vite + Tailwind CSS
