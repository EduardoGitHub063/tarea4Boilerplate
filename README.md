# Node OAuth Boilerplate

## ✅ Puntos cumplidos (Tarea #4)

### 1. App publicada en Heroku ✅
- URL: [https://node-oauth-boilerplate.herokuapp.com](https://node-oauth-boilerplate.herokuapp.com)
- La aplicación está desplegada y funcionando en producción

### 2. Usuario en MongoDB (Compass) ✅
- Los usuarios creados vía OAuth se almacenan en MongoDB Atlas
- Verificable con MongoDB Compass usando la URI de conexión

### 3. Variables de entorno configuradas ✅
```bash
NODE_ENV=production
MONGO_URI="mongodb+srv://..."

4. MongoDB local funcionando ✅
Desarrollo: mongodb://localhost:27017/node-oauth-boilerplate

Base de datos local para desarrollo

5. Deploy a Heroku usa MongoDB Atlas ✅
Producción conectada a MongoDB Atlas

Desarrollo usa MongoDB local

6. Ambiente local usa Ethereal ✅
Emails de verificación en desarrollo: Ethereal

URL de preview en consola al registrar usuario

7. Emails con SendGrid en producción ✅
Registro de usuarios en producción envía emails vía SendGrid

Verificación de email implementada

8. Método findOneOrCreateByGoogle en User ✅

// models/User.js
userSchema.statics.findOneOrCreateByGoogle = async function(profile) {
  // Busca por googleId, luego por email, o crea nuevo usuario
}

9. Validación token Facebook ✅
// middleware/passport.js
if (!profile || !profile.id) {
  return done(new Error('Token de Facebook inválido'), null);
}

10. New Relic en app.js ✅
// Primera línea en app.js
require('newrelic');

🚀 Instalación local

# Clonar repositorio
git clone https://github.com/tu-usuario/node-oauth-boilerplate.git
cd node-oauth-boilerplate

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Edita .env con tus credenciales (MongoDB local, OAuth, etc.)

# Ejecutar en desarrollo
npm run dev

🔧 Tecnologías utilizadas
Node.js

Express

MongoDB / Mongoose

Passport (Google OAuth 2.0, Facebook OAuth)

SendGrid / Ethereal (emails)

New Relic (monitoreo)

Heroku (despliegue)

🌐 Endpoints
GET / - Página principal

GET /auth/google - Login con Google

GET /auth/facebook - Login con Facebook

GET /auth/status - Estado de autenticación

GET /dashboard - Perfil de usuario (requiere auth)

GET /auth/logout - Cerrar sesión

⚙️ Variables de entorno necesarias
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/node-oauth-boilerplate
GOOGLE_CLIENT_ID=tu_id
GOOGLE_CLIENT_SECRET=tu_secret
FACEBOOK_APP_ID=tu_id
FACEBOOK_APP_SECRET=tu_secret
ETHEREAL_USER=tu_user
ETHEREAL_PASS=tu_pass
SENDGRID_API_KEY=tu_key
BASE_URL=http://localhost:3000
SESSION_SECRET=tu_secret
NEW_RELIC_LICENSE_KEY=tu_key

# Node OAuth Boilerplate

## ✅ Puntos cumplidos (Tarea #4)

### 1. App publicada en Heroku ✅
- URL: [https://node-oauth-boilerplate.herokuapp.com](https://node-oauth-boilerplate.herokuapp.com)
- La aplicación está desplegada y funcionando en producción

### 2. Usuario en MongoDB (Compass) ✅
- Los usuarios creados vía OAuth se almacenan en MongoDB Atlas
- Verificable con MongoDB Compass usando la URI de conexión

### 3. Variables de entorno configuradas ✅
NODE_ENV=production
MONGO_URI="mongodb+srv://..."

### 4. MongoDB local funcionando ✅
- Desarrollo: mongodb://localhost:27017/node-oauth-boilerplate

### 5. Deploy a Heroku usa MongoDB Atlas ✅
- Producción conectada a MongoDB Atlas
- Desarrollo usa MongoDB local

### 6. Ambiente local usa Ethereal ✅
- Emails de verificación en desarrollo vía Ethereal

### 7. Emails con SendGrid en producción ✅
- Registro de usuarios envía emails vía SendGrid

### 8. Método findOneOrCreateByGoogle en User ✅
Implementado en models/User.js

### 9. Validación token Facebook ✅
Implementado en middleware/passport.js

### 10. New Relic en app.js ✅
require('newrelic') en app.js

## 🚀 Instalación local

```bash
git clone https://github.com/tu-usuario/node-oauth-boilerplate.git
cd node-oauth-boilerplate
npm install
cp .env.example .env
npm run dev