# Tienda de Mascotas Online - Full Stack

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/ptapiaac-2458s-projects/v0-online-pet-store)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/pLQlYmYeSCd)

## Descripción

Un proyecto de e-commerce completo para una tienda de mascotas online con:
- **Frontend**: React/Next.js 16 con interfaz moderna
- **Backend**: Express.js con autenticación JWT
- **Base de Datos**: JSON persistente
- **API Documentada**: Swagger OpenAPI 3.0
- **WebSocket**: Actualizaciones en tiempo real de stock

## Características

### Autenticación
- Registro de nuevos usuarios
- Login con JWT (tokens de 7 días)
- Tokens persistentes en localStorage
- Protección de rutas admin

### Catálogo de Productos
- Visualización de productos desde API
- Stock en tiempo real
- Búsqueda y filtrado por categoría
- Imágenes de productos

### Carrito de Compras
- Persistencia en localStorage (funciona offline)
- Agregar/quitar/modificar cantidades
- Resumen de precios en tiempo real

### Checkout
- Validación de stock en backend
- Prevención de sobreventa
- Simulación de pago
- Confirmación de pedido con ID único

### Panel de Administración
- CRUD de productos (solo admin)
- Gestión de stock
- Edición de precios y descripciones
- Notificaciones WebSocket de cambios

### API REST Documentada
- Swagger/OpenAPI 3.0 completo
- Todos los endpoints documentados
- Autenticación Bearer Token
- Disponible en: `http://localhost:3001/api-docs`

## Estructura del Proyecto

\`\`\`
/frontend      - Aplicación Next.js
/backend       - API Express.js
\`\`\`

## Instalación Rápida

### Backend
\`\`\`bash
cd backend
npm install
npm start
\`\`\`
Disponible en: `http://localhost:3001`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
Disponible en: `http://localhost:3000`

## Credenciales de Prueba

**Admin**:
- Email: `admin@petshop.com`
- Password: `admin123`

**Usuario**:
- Email: `user@petshop.com`
- Password: `user123`

## Endpoints API Principales

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/profile` - Obtener perfil (autenticado)

### Productos
- `GET /api/products` - Obtener todos
- `GET /api/products/:id` - Obtener uno

### Admin (solo administradores)
- `GET /api/admin/products` - Listar productos
- `PUT /api/admin/products/:id` - Actualizar producto

### Checkout
- `POST /api/checkout/validate` - Validar carrito
- `POST /api/checkout/purchase` - Realizar compra

## Base de Datos

Los datos se almacenan en:
- `backend/data/users.json` - Usuarios (contraseñas hasheadas)
- `backend/data/products.json` - Catálogo de productos

Las contraseñas se hashean con bcryptjs.

## Seguridad

- Autenticación con JWT
- Contraseñas hasheadas
- Validación de stock en backend
- Middleware de autenticación
- CORS habilitado

## WebSocket

Soporte para actualizaciones en tiempo real de stock:
- Conexión WebSocket en `ws://localhost:3001`
- Evento: `stock_update`
- Notificaciones automáticas cuando admin actualiza productos

## Variables de Entorno

### Frontend (`.env.local`)
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:3001/api
\`\`\`

### Backend (`.env`)
\`\`\`
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
\`\`\`

## Desarrollo

Para desarrollo con auto-reload en backend:
\`\`\`bash
cd backend
npm run dev
\`\`\`

## Deployment

### Frontend (Vercel)
\`\`\`bash
cd frontend
npm run build
\`\`\`

### Backend (Cualquier servidor Node.js)
\`\`\`bash
cd backend
npm install --production
npm start
\`\`\`

## Documentación Detallada

- **SETUP_GUIDE.md** - Guía paso a paso de configuración
- **API_TESTING.md** - Ejemplos de testing con cURL y Swagger
- **README.md** (este archivo) - Información general

## Tecnologías

### Frontend
- Next.js 16
- React 19.2
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- Node.js
- Express.js
- JWT
- bcryptjs
- Swagger/OpenAPI
- WebSocket

## Licencia

MIT

## Soporte

Para más información, consulta:
- Documentación Swagger: `http://localhost:3001/api-docs`
- SETUP_GUIDE.md para configuración detallada
- API_TESTING.md para ejemplos de testing
