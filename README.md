# Walletfy - Gestor de Finanzas Personales

Una aplicación web moderna y elegante para gestionar tus finanzas personales, desarrollada por **Jisson Casalombo**.

## Descripción

Walletfy es una aplicación de gestión financiera personal que permite a los usuarios:

- **Definir un balance inicial** para su billetera
- **Crear eventos de ingreso y egreso** con información detallada
- **Visualizar el flujo de balance** organizado por meses
- **Adjuntar imágenes** a los eventos financieros
- **Buscar eventos** por mes y año con funcionalidad de debouncing
- **Alternar entre tema claro y oscuro** con persistencia

### Arquitectura de la Aplicación

La aplicación está construida con una arquitectura modular siguiendo el principio de **Single Responsibility**:

#### Tecnologías Principales
- **React 18** con TypeScript para la interfaz de usuario
- **Redux Toolkit** para el manejo del estado global
- **Tailwind CSS** para el diseño y estilos
- **Zod** para validación de datos
- **Moment.js** para manejo de fechas
- **UUID** para generación de identificadores únicos
- **React Tooltip** para elementos informativos

#### Estructura de Archivos

```
src/
├── components/          # Componentes React organizados por funcionalidad
│   ├── balance/        # Componentes relacionados con balance y flujo
│   ├── eventos/        # Componentes para manejo de eventos
│   ├── form/          # Formularios y validaciones
│   └── layout/        # Componentes de layout y estructura
├── hooks/             # Hooks personalizados
├── store/             # Configuración de Redux
│   └── slices/       # Slices de Redux para diferentes entidades
├── types/             # Definiciones de tipos TypeScript
└── utils/            # Funciones utilitarias
```

#### Características de Diseño
- **Paleta de colores**: Azul y blanco con variaciones para tema oscuro
- **Tipografía**: Century Gothic para una apariencia profesional
- **Diseño responsivo** optimizado para móviles, tablets y desktop
- **Animaciones suaves** y micro-interacciones
- **Persistencia local** usando localStorage

## Ejecución Local

### Requisitos Previos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos para Ejecutar

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd walletfy
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   - La aplicación estará disponible en `http://localhost:5173`
   - El servidor se recargará automáticamente con los cambios

### Comandos Disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Construye la aplicación para producción
npm run preview  # Vista previa de la build de producción
npm run lint     # Ejecuta el linter para verificar código
```

## Despliegue en Cloudflare

### Pasos para Desplegar

1. **Construir la aplicación**
   ```bash
   npm run build
   ```

2. **Inicializar el proyecto en Cloudflare Pages**
   - Ve a [Cloudflare Pages](https://pages.cloudflare.com/)
   - Conecta tu repositorio de GitHub
   - Selecciona el repositorio de Walletfy

3. **Configurar el Build**
   ```
   Build command: npm run build
   Build output directory: dist
   Root directory: /
   ```

4. **Variables de Entorno** (si aplicable)
   - No se requieren variables de entorno especiales para esta aplicación

5. **Desplegar**
   - Cloudflare automáticamente construirá y desplegará la aplicación
   - Cada push a la rama principal activará un nuevo despliegue

### Configuración de Cloudflare Pages

```yaml
# wrangler.toml (opcional)
name = "walletfy"
compatibility_date = "2024-01-15"

[build]
command = "npm run build"
cwd = "/"
publish = "dist"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

### URL de Producción
Una vez desplegada, la aplicación estará disponible en:
`https://walletfy.pages.dev` (o tu dominio personalizado)

### Actualizaciones Automáticas
- Los cambios en la rama principal se despliegan automáticamente
- Cloudflare Pages proporciona URLs de vista previa para ramas de desarrollo
- SSL automático y CDN global incluidos

## Funcionalidades Implementadas

### ✅ Requisitos Básicos
- [x] Estado con Redux Toolkit
- [x] Validación con Zod
- [x] Manejo de fechas con Moment.js
- [x] Diseño con Tailwind CSS
- [x] Arquitectura modular
- [x] Uso de funciones de orden superior
- [x] Componentes con prop children
- [x] Persistencia en localStorage
- [x] Tema claro/oscuro

### ✅ Puntos Extra Implementados
- [x] Adjuntos de imagen en base64
- [x] Modal para detalles de eventos
- [x] Búsqueda con debouncing
- [x] Tooltips informativos
- [x] Diseño responsive premium
- [x] Animaciones y transiciones suaves

## Licencia

Este proyecto fue desarrollado como parte del bootcamp de React de ESPOL por Jisson Casalombo.