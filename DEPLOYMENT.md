# Bot de Instagram con Gemini AI - Guía de Despliegue

## 🚀 Despliegue en Railway

### Paso 1: Preparar el repositorio en GitHub

1. **Crear repositorio en GitHub:**
   ```bash
   cd instagram
   git init
   git add .
   git commit -m "Initial commit - Bot Instagram con Gemini"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/bot-instagram-armaq.git
   git push -u origin main
   ```

2. **Asegúrate de que `.env` NO se suba** (ya está en `.gitignore`)

### Paso 2: Desplegar en Railway

1. **Crear cuenta en Railway:**
   - Ve a [railway.app](https://railway.app)
   - Inicia sesión con GitHub

2. **Crear nuevo proyecto:**
   - Click en "New Project"
   - Selecciona "Deploy from GitHub repo"
   - Autoriza Railway a acceder a tu repositorio
   - Selecciona tu repositorio del bot de Instagram

3. **Configurar variables de entorno:**
   En el dashboard de Railway, ve a "Variables" y agrega:
   ```
   INSTAGRAM_ACCESS_TOKEN=tu_token_aqui
   INSTAGRAM_ACCOUNT_ID=tu_account_id_aqui
   INSTAGRAM_API_VERSION=v18.0
   GEMINI_API_KEY=tu_gemini_key_aqui
   ```

4. **Desplegar:**
   - Railway detectará automáticamente que es un proyecto Node.js
   - Instalará las dependencias
   - Ejecutará `npm start`

### Paso 3: Verificar el despliegue

- En el dashboard de Railway verás los logs
- El bot ejecutará automáticamente y publicará en Instagram
- Puedes ver los logs en tiempo real

## 🔄 Actualizar el bot

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Railway detectará los cambios y redespliegará automáticamente.

## ⏰ Programar publicaciones

### Opción 1: Cron Jobs con Railway

Puedes configurar Railway para ejecutar el bot periódicamente:

1. En el dashboard de Railway, agrega una variable:
   ```
   RAILWAY_RUN_MODE=cron
   ```

2. Configura el schedule que desees

### Opción 2: Usar node-cron en el código

Modifica `index.js` para ejecutar periódicamente:

```javascript
const cron = require('node-cron');

// Publicar todos los días a las 10:00 AM
cron.schedule('0 10 * * *', async () => {
  console.log('⏰ Ejecutando publicación programada...');
  
  const caption = await gemini.generarCaption(infoARMAQ);
  await bot.publicarImagen('URL_DE_TU_IMAGEN', caption);
});

console.log('⏰ Bot programado - Esperando horario de publicación...');
```

Instalar dependencia:
```bash
npm install node-cron
```

### Opción 3: Webhook activado

Crear un endpoint HTTP para activar publicaciones:

```javascript
const express = require('express');
const app = express();

app.post('/publicar', async (req, res) => {
  try {
    const caption = await gemini.generarCaption(infoARMAQ);
    await bot.publicarImagen('URL_IMAGEN', caption);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT || 3000);
```

## 📦 Gestión de Imágenes

### Opción 1: Hosting de imágenes en la nube

Sube tus imágenes a:
- **Cloudinary** (gratuito hasta 25GB)
- **ImgBB** (gratuito)
- **AWS S3** (pago)
- **Google Cloud Storage** (pago)

### Opción 2: Servidor propio

1. Crea una carpeta `public/` en tu proyecto
2. Sube las imágenes
3. Usa la URL pública de Railway

Ejemplo:
```
https://tu-bot.railway.app/public/imagen1.jpg
```

### Opción 3: API de generación de imágenes

Integra con:
- **DALL-E** (OpenAI)
- **Stable Diffusion**
- **Midjourney** (vía API)

## 📊 Monitoreo

En Railway puedes:
- Ver logs en tiempo real
- Configurar alertas
- Ver uso de recursos
- Reiniciar el servicio manualmente
- Ver métricas de rendimiento

## 💰 Costos

### Railway
- Plan gratuito: $5 de crédito mensual
- Plan Pro: $5/mes + uso

### Gemini
- Gratuito: 60 requests/minuto
- Pro: Límites mayores

### Instagram API
- Gratuito (con límites de uso)

## 🔧 Troubleshooting

### Error: "No se pudo conectar"
- Verifica que las variables de entorno estén correctas
- Revisa los logs en Railway
- Verifica tu conexión a internet

### Error: "Token expirado"
- Genera un nuevo token de Instagram
- Actualiza la variable `INSTAGRAM_ACCESS_TOKEN` en Railway
- Extiende la duración del token

### Error: "URL de imagen no accesible"
- Verifica que la URL sea pública
- Prueba abrirla en el navegador
- Verifica el formato (JPG, PNG)

### Error: "No es cuenta Business"
- Convierte tu cuenta a Business/Creator
- Conecta a una Página de Facebook

### Error: "Límite de API excedido"
- Instagram: ~25 posts/día
- Gemini: 60 requests/min (plan gratuito)
- Reduce la frecuencia de publicaciones

## 🎯 Mejores Prácticas

### 1. Backup de contenido
Guarda los captions generados en una base de datos o archivo.

### 2. Rotación de imágenes
Crea un pool de imágenes y rota su uso.

### 3. Horarios óptimos
Publica cuando tu audiencia esté más activa.

### 4. Variedad de contenido
Alterna entre posts, carruseles y Reels.

### 5. Monitoreo de engagement
Analiza qué captions funcionan mejor.

## 🚀 Siguientes Pasos

1. **Analytics**: Integra seguimiento de métricas
2. **Base de datos**: Guarda historial de publicaciones
3. **Múltiples cuentas**: Gestiona varias cuentas
4. **Comentarios automáticos**: Responde con IA
5. **Stories**: Publica también en Stories

## 📚 Recursos Adicionales

- [Railway Docs](https://docs.railway.app/)
- [Instagram API Docs](https://developers.facebook.com/docs/instagram-api/)
- [Gemini AI Docs](https://ai.google.dev/docs)
- [Node-cron Docs](https://www.npmjs.com/package/node-cron)

---

¿Necesitas ayuda? Consulta la documentación o contacta al equipo de soporte.
