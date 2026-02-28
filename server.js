require('dotenv').config();
const app = require('./app');
const connectDB = require('./utils/database');

const PORT = process.env.PORT || 3000;

// Conectar a MongoDB
connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en ${process.env.BASE_URL || `http://localhost:${PORT}`}`);
  console.log(`📧 Modo email: ${process.env.NODE_ENV === 'production' ? 'SendGrid' : 'Ethereal'}`);
});