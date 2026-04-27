// server.js
// Carga las variables de entorno desde el archivo .env
require('dotenv').config();

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Rutas a las llaves RSA, configurables mediante variables de entorno
const publicKeyPath = process.env.PUBLIC_KEY_PATH || path.resolve(__dirname, 'secrets/public.pem');
const privateKeyPath = process.env.PRIVATE_KEY_PATH || path.resolve(__dirname, 'secrets/private.pem');

// Carga de llaves desde el sistema de archivos
const publicKey = fs.readFileSync(publicKeyPath, 'utf8');
const privateKey = fs.readFileSync(privateKeyPath, 'utf8');

/**
 * Creación del servidor HTTP que maneja las solicitudes de encriptación y desencriptación RSA.
 */
const server = http.createServer((req, res) => {
  // Configuración de cabeceras CORS para permitir peticiones desde cualquier origen
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');

  // Manejo de la petición preflight de CORS
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Los endpoints se implementarán en los siguientes pasos...
  res.writeHead(404);
  res.end('Endpoint not implemented yet');
});

const PORT = process.env.PORT || 3000;

// Inicio del servidor en el puerto configurado
server.listen(3000, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
