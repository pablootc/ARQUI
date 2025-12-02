# Guía Completa de Configuración - Tienda de Mascotas Online

## Paso 1: Clonar o Descargar el Proyecto

\`\`\`bash
git clone <repo-url>
cd v0-online-pet-store
\`\`\`

## Paso 2: Configurar Backend

### 2.1 Instalar dependencias

\`\`\`bash
cd backend
npm install
\`\`\`

### 2.2 Crear archivo .env (opcional)

Crear archivo `backend/.env`:
\`\`\`
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
NODE_ENV=development
\`\`\`

Si no lo creas, usará valores por defecto.

### 2.3 Iniciar Backend

Para desarrollo con auto-reload:
\`\`\`bash
npm run dev
\`\`\`

O para producción:
\`\`\`bash
npm start
\`\`\`

**Esperado**: "Server running on http://localhost:3001"

### 2.4 Verificar Backend

- API Health: http://localhost:3001/api/health
- Swagger Docs: http://localhost:3001/api-docs
- WebSocket: ws://localhost:3001

## Paso 3: Configurar Frontend

### 3.1 Instalar dependencias

En otra terminal:
\`\`\`bash
cd frontend
npm install
\`\`\`

### 3.2 Crear archivo .env.local

Crear `frontend/.env.local`:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:3001/api
\`\`\`

### 3.3 Iniciar Frontend

\`\`\`bash
npm run dev
\`\`\`

**Esperado**: "Ready in 2.3s"

## Paso 4: Acceder a la Aplicación

1. Abre http://localhost:3000 en tu navegador
2. Verás la página de login

### Credenciales de Prueba

**Admin**:
- Email: `admin@petshop.com`
- Password: `admin123`

**Usuario Normal**:
- Email: `user@petshop.com`
- Password: `user123`

O registra una nueva cuenta.

## Verificar Funcionalidades

### Login y Registro
1. Intenta login con credenciales demo
2. O registra un nuevo usuario

### Catálogo
1. Después de login, ve a "Catálogo"
2. Verás todos los productos desde la API
3. Prueba búsqueda y filtros por categoría
4. El stock se actualiza en tiempo real desde backend

### Carrito
1. Agrega productos al carrito
2. Cierra navegador y reabre - el carrito persiste
3. Ve a "Carrito" para ver resumen

### Checkout
1. Desde carrito, ve a checkout
2. El sistema valida stock en backend
3. Completa formulario de envío y pago (simulado)
4. Se realiza compra y se reduce stock
5. Recibirás confirmación con número de orden

### Panel Admin (Solo Admin)
1. Login como admin
2. Click en "Admin" en navbar
3. Edita nombre, precio, stock, descripción de productos
4. Los cambios se guardan en backend
5. El stock se actualiza en tiempo real

## Testear API con Swagger

1. Abre http://localhost:3001/api-docs
2. Prueba cualquier endpoint
3. Para endpoints protegidos:
   - Haz login para obtener token
   - Click "Authorize" (arriba a la derecha)
   - Pega: `Bearer <tu-token>`
   - Luego prueba endpoints de admin

## Troubleshooting

### Error: "Cannot connect to API"
- Asegúrate que backend está corriendo en puerto 3001
- Verifica `NEXT_PUBLIC_API_URL` en frontend/.env.local

### Error: "Invalid token"
- El token expiró (7 días de validez)
- Haz logout y vuelve a login

### Error: "Stock insuficiente"
- El backend valida stock disponible
- No puede haber más de lo que hay en stock

### WebSocket no se conecta
- Es opcional, el app funciona sin ella
- WebSocket es solo para actualizaciones en tiempo real

### Datos no persisten
- Backend: Los datos se guardan en `/backend/data/*.json`
- Frontend: El carrito se guarda en localStorage del navegador

## Base de Datos

Los datos se almacenan en JSON en:
- `backend/data/users.json` - Usuarios con contraseñas hasheadas
- `backend/data/products.json` - Catálogo de productos

Puedes editar manualmente si necesitas resetear datos (no olvides respetar estructura).

## Endpoints Principales

### Auth
\`\`\`
POST /api/auth/register
POST /api/auth/login
GET /api/auth/profile
\`\`\`

### Productos
\`\`\`
GET /api/products
GET /api/products/:id
\`\`\`

### Admin
\`\`\`
GET /api/admin/products
PUT /api/admin/products/:id
\`\`\`

### Checkout
\`\`\`
POST /api/checkout/validate
POST /api/checkout/purchase
\`\`\`

Ver documentación completa en Swagger: http://localhost:3001/api-docs

## Deployment

### Frontend (Vercel recomendado)
\`\`\`bash
cd frontend
npm run build
# Subir a Vercel o cualquier hosting Node.js
\`\`\`

### Backend

**Opción 1: Vercel**
\`\`\`bash
cd backend
vercel deploy
\`\`\`

**Opción 2: Heroku**
\`\`\`bash
cd backend
heroku create
git push heroku main
\`\`\`

**Opción 3: DigitalOcean, AWS, etc.**
- Sube código a servidor
- Instala Node.js
- `npm install` y `npm start`

## Variables de Entorno Producción

Cambiar en producción:
\`\`\`
JWT_SECRET=cambiar-a-algo-random-y-largo
NODE_ENV=production
\`\`\`

## Notas de Seguridad

- Nunca commits `.env` a Git
- Usa HTTPS en producción
- Cambiar JWT_SECRET en producción
- Usa base de datos real (PostgreSQL) en producción
- Configura CORS correctamente en producción

## Soporte

Si tienes problemas:
1. Revisa logs en consola
2. Verifica puertos (3000 frontend, 3001 backend)
3. Limpia node_modules y reinstala si hay conflictos
4. Revisa que Node.js versión sea 16+

¡Disfruta tu tienda de mascotas!
