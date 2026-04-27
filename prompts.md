# Prompts de Inteligencia Artificial - rsa-service

Lista de prompts estructurados en formato JSON para el desarrollo y mantenimiento del backend `rsa-service`.

---

### 1. Configuración del Servidor y CORS
```json
{
  "rol": "Senior Node Developer",
  "contexto": "Servidor backend nativo para encriptación RSA",
  "tarea": "Crear un servidor HTTP básico con carga de variables de entorno (.env)",
  "restricciones": ["No usar Express ni frameworks externos", "Habilitar cabeceras CORS"],
  "formato": "Código Node.js nativo"
}
```

### 2. Generación de Llaves RSA
```json
{
  "rol": "Security Engineer",
  "contexto": "Seguridad asimétrica para intercambio de datos",
  "tarea": "Crear un script para generar un par de llaves RSA (pública y privada)",
  "restricciones": ["Usar módulo crypto", "Guardar en archivos .pem", "2048 bits"],
  "formato": "Script de Node.js"
}
```

### 3. Endpoint de Encriptación
```json
{
  "rol": "Backend Developer",
  "contexto": "Endpoint de encriptación pública",
  "tarea": "Implementar manejador POST '/encrypt' que reciba texto plano",
  "restricciones": ["Usar RSA-OAEP", "Padding SHA-256", "Retornar JSON con base64"],
  "formato": "Bloque de código (módulo http)"
}
```

### 4. Endpoint de Desencriptación
```json
{
  "rol": "Backend Developer",
  "contexto": "Endpoint de desencriptación privada",
  "tarea": "Implementar manejador POST '/decrypt' que reciba base64",
  "restricciones": ["Usar llave privada .pem", "Manejar errores de formato", "Decodificar a UTF-8"],
  "formato": "Bloque de código (módulo http)"
}
```

### 5. Dockerización del Servicio
```json
{
  "rol": "DevOps Engineer",
  "contexto": "Contenerización de microservicio Node.js",
  "tarea": "Crear Dockerfile optimizado para producción",
  "restricciones": ["Imagen node:20-alpine", "Exponer puerto 3000", "Minimizar capas"],
  "formato": "Archivo Dockerfile"
}
```
