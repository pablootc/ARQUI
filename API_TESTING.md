# Guía de Testing de API

## Herramientas

- Swagger UI: http://localhost:3001/api-docs (visual)
- cURL: Terminal
- Postman: Cliente desktop

## Testing con cURL

### 1. Registro

\`\`\`bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'
\`\`\`

Response:
\`\`\`json
{
  "user": {
    "id": "uuid",
    "email": "test@example.com",
    "name": "Test User",
    "isAdmin": false
  },
  "token": "eyJhbGc..."
}
\`\`\`

### 2. Login

\`\`\`bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@petshop.com",
    "password": "admin123"
  }'
\`\`\`

### 3. Obtener Productos

\`\`\`bash
curl http://localhost:3001/api/products
\`\`\`

### 4. Admin: Obtener Productos (requiere token)

\`\`\`bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3001/api/admin/products
\`\`\`

### 5. Admin: Actualizar Producto

\`\`\`bash
curl -X PUT http://localhost:3001/api/admin/products/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "Nuevo Nombre",
    "price": 49.99,
    "stock": 30,
    "description": "Nueva descripción"
  }'
\`\`\`

### 6. Validar Carrito

\`\`\`bash
curl -X POST http://localhost:3001/api/checkout/validate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "items": [
      {"productId": "1", "quantity": 2}
    ]
  }'
\`\`\`

### 7. Realizar Compra

\`\`\`bash
curl -X POST http://localhost:3001/api/checkout/purchase \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "items": [
      {"productId": "1", "quantity": 1, "price": 45.99}
    ],
    "shipping": {
      "name": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St"
    },
    "payment": {
      "cardNumber": "4111111111111111"
    }
  }'
\`\`\`

## Códigos HTTP Esperados

- `200` - OK
- `201` - Created (nuevo recurso)
- `400` - Bad Request (error en datos)
- `401` - Unauthorized (sin token)
- `403` - Forbidden (sin permisos)
- `404` - Not Found
- `500` - Server Error

## Testing Completo

1. **Registra usuario**
   - POST /auth/register
   - Copia el token

2. **Obtén productos**
   - GET /products
   - Copia IDs de productos

3. **Valida carrito**
   - POST /checkout/validate
   - Con token de usuario

4. **Realiza compra**
   - POST /checkout/purchase
   - Stock debe reducirse

5. **Verifica compra**
   - Admin: GET /admin/products
   - Verifica que stock bajó

## Testing WebSocket

\`\`\`javascript
// En consola del navegador
const ws = new WebSocket('ws://localhost:3001')

ws.onmessage = (event) => {
  console.log('Mensaje recibido:', event.data)
}

// Luego, en otro navegador, edita un producto en admin
// Deberías ver el mensaje de actualización
\`\`\`

## Performance

- Backend responde en ~5-50ms
- Queries de BD son instantáneos (JSON)
- Recomendado para producción: PostgreSQL

## Seguridad Testing

- JWT expira en 7 días
- Contraseñas están hasheadas
- Admin solo puede actualizar como admin
- Stock validado antes de compra
