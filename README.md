# 🤖 Bot de Instagram con Gemini AI - Publicador Automático

Bot en Node.js para publicar automáticamente contenido en Instagram usando la API Graph de Instagram **integrado con Gemini AI** para generar captions inteligentes y atractivos.

## ✨ Características Principales

### 🎯 Generación de Contenido con Gemini AI
- ✅ **Generar captions automáticamente** optimizados para Instagram
- ✅ **Múltiples variaciones** de un mismo tema
- ✅ **Generador de hashtags** relevantes
- ✅ **Mejorar captions existentes** con IA
- ✅ **Generar ideas de contenido** para tu nicho
- ✅ Optimizado para **máximo engagement**

### 📱 Publicaciones en Instagram
- ✅ Publicar imágenes (posts)
- ✅ Publicar carruseles (2-10 imágenes)
- ✅ Publicar videos
- ✅ Publicar Reels
- ✅ Obtener publicaciones recientes
- ✅ Obtener información de la cuenta
- ✅ Manejo de errores completo

## 🚀 Instalación

### 1. Instalar Node.js

Si no tienes Node.js instalado, descárgalo desde [nodejs.org](https://nodejs.org/)

### 2. Instalar dependencias

```bash
npm install
```

## ⚙️ Configuración

### 1. Requisitos previos

**IMPORTANTE:** Para usar la API de Instagram necesitas:
- Una cuenta de **Instagram Business** o **Instagram Creator**
- La cuenta debe estar conectada a una **Página de Facebook**
- Una aplicación en **Facebook Developers**

### 2. Convertir a cuenta Business/Creator

1. Abre Instagram en tu móvil
2. Ve a **Configuración** → **Cuenta**
3. Selecciona **Cambiar a cuenta profesional**
4. Elige **Business** o **Creator**
5. Conecta tu cuenta a una Página de Facebook

### 3. Crear aplicación en Facebook

1. Ve a [Facebook Developers](https://developers.facebook.com/)
2. Crea una nueva aplicación
3. Selecciona tipo: **Empresa**
4. Agrega el producto **Instagram Graph API**

### 4. Obtener credenciales

#### Token de acceso:

1. Ve a [Graph API Explorer](https://developers.facebook.com/tools/explorer/)
2. Selecciona tu aplicación
3. En "User or Page", selecciona tu página de Facebook conectada a Instagram
4. Agrega los siguientes permisos:
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_show_list`
   - `pages_read_engagement`
5. Genera el token de acceso
6. **Importante:** Extiende el token para que dure más usando [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)

#### ID de la cuenta de Instagram:

Ejecuta esta consulta en Graph API Explorer:
```
GET /me/accounts?fields=instagram_business_account
```

O usa este comando con tu token:
```bash
curl "https://graph.facebook.com/v18.0/me/accounts?fields=instagram_business_account&access_token=TU_TOKEN"
```

El ID es el valor de `instagram_business_account.id`

### 5. Obtener API Key de Gemini

1. Ve a [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Inicia sesión con tu cuenta de Google
3. Crea una nueva API key
4. Copia la API key generada

### 6. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
copy .env.example .env
```

Edita `.env` con tus credenciales:

```env
INSTAGRAM_ACCESS_TOKEN=tu_token_aqui
INSTAGRAM_ACCOUNT_ID=tu_instagram_account_id_aqui
INSTAGRAM_API_VERSION=v18.0
GEMINI_API_KEY=tu_gemini_key_aqui
```

## 📖 Uso

### Ejecutar el bot

```bash
npm start
```

### Modo desarrollo (con auto-reload)

```bash
npm run dev
```

## 💡 Ejemplos de Uso

### 🤖 Usando Gemini AI (Recomendado)

#### Generar caption y publicar

```javascript
const InstagramBot = require('./InstagramBot');
const GeminiService = require('./GeminiService');

const bot = new InstagramBot();
const gemini = new GeminiService();

// Tu información
const miInfo = `
  ARMAQ - Venta de maquinaria para construcción
  15+ años de experiencia
  Marcas: CIPSA, HYPERMAQ, MPOWER
  Riviera Maya - Envíos a todo México
  Tel: 984-801-8317
`;

// Gemini genera caption optimizado
const caption = await gemini.generarCaption(miInfo, {
  tono: 'profesional pero cercano',
  incluirEmojis: true,
  numHashtags: 10,
  incluirCTA: true
});

// Publicar en Instagram
await bot.publicarImagen(
  'https://tu-servidor.com/imagen.jpg',
  caption
);
```

#### Generar múltiples variaciones

```javascript
const variaciones = await gemini.generarVariaciones(
  'Nueva maquinaria disponible en ARMAQ',
  3
);

// Usar la variación que más te guste
await bot.publicarImagen(urlImagen, variaciones[0]);
```

#### Generar hashtags

```javascript
const hashtags = await gemini.generarHashtags(
  'maquinaria construcción Riviera Maya',
  15
);

console.log('#' + hashtags.join(' #'));
```

#### Mejorar caption existente

```javascript
const captionOriginal = 'Vendemos maquinaria. Contactanos.';
const captionMejorado = await gemini.mejorarCaption(captionOriginal);
```

#### Generar ideas de contenido

```javascript
const ideas = await gemini.generarIdeasContenido('Construcción', 7);
ideas.forEach(idea => console.log(idea));
```

---

### 📱 Publicaciones en Instagram

#### Publicar imagen simple

```javascript
await bot.publicarImagen(
  'https://ejemplo.com/imagen.jpg',
  'Caption con emojis 🚜 y #hashtags #construccion'
);
```

#### Publicar carrusel (2-10 imágenes)

```javascript
const imagenes = [
  'https://ejemplo.com/imagen1.jpg',
  'https://ejemplo.com/imagen2.jpg',
  'https://ejemplo.com/imagen3.jpg'
];

await bot.publicarCarrusel(
  imagenes,
  'Caption del carrusel #maquinaria'
);
```

#### Publicar video

```javascript
await bot.publicarVideo(
  'https://ejemplo.com/video.mp4',
  'Caption del video 🎥 #construccion'
);
```

#### Publicar Reel

```javascript
await bot.publicarReel(
  'https://ejemplo.com/reel.mp4',
  'Caption del reel 🔥 #reels',
  'https://ejemplo.com/cover.jpg' // Portada opcional
);
```

#### Obtener publicaciones recientes

```javascript
const posts = await bot.obtenerPublicaciones(10);
posts.forEach(post => {
  console.log(post.caption);
  console.log(`Likes: ${post.like_count}`);
  console.log(`Comentarios: ${post.comments_count}`);
});
```

#### Obtener info de la cuenta

```javascript
const info = await bot.obtenerInfoCuenta();
console.log(`@${info.username}`);
console.log(`Seguidores: ${info.followers_count}`);
```

## 📁 Estructura del Proyecto

```
instagram/
├── index.js              # Archivo principal con ejemplos
├── InstagramBot.js       # Clase del bot de Instagram
├── GeminiService.js      # Servicio de integración con Gemini AI
├── config.js             # Configuración y validación
├── package.json          # Dependencias del proyecto
├── .env                  # Variables de entorno (no incluido)
├── .env.example          # Ejemplo de variables de entorno
├── .gitignore           # Archivos ignorados por Git
├── railway.json         # Configuración de Railway
├── Procfile             # Comando de inicio
└── README.md            # Este archivo
```

## 🔧 API Disponible

### GeminiService

#### `generarCaption(tema, opciones)`
Genera un caption optimizado para Instagram.

**Opciones:**
- `tono`: Tono del caption (ej: 'casual', 'profesional', 'divertido')
- `incluirEmojis`: true/false
- `numHashtags`: Número de hashtags (1-30)
- `incluirCTA`: Incluir llamado a la acción

#### `generarVariaciones(tema, cantidad)`
Genera múltiples variaciones de un caption.

#### `generarHashtags(tema, cantidad)`
Genera hashtags relevantes para Instagram.

#### `mejorarCaption(captionOriginal)`
Mejora un caption existente con IA.

#### `generarIdeasContenido(nicho, cantidad)`
Genera ideas de contenido para tu nicho.

---

### InstagramBot

#### `publicarImagen(imageUrl, caption)`
Publica una imagen en Instagram.

#### `publicarCarrusel(imageUrls, caption)`
Publica un carrusel (2-10 imágenes).

#### `publicarVideo(videoUrl, caption)`
Publica un video en el feed.

#### `publicarReel(videoUrl, caption, coverUrl)`
Publica un Reel.

#### `obtenerPublicaciones(limit)`
Obtiene las últimas publicaciones.

#### `obtenerInfoCuenta()`
Obtiene información de la cuenta.

## ⚠️ Notas Importantes

1. **Cuenta Business/Creator**: Obligatorio para usar la API
2. **URLs públicas**: Las imágenes/videos deben estar en URLs públicas accesibles
3. **Formatos soportados**:
   - Imágenes: JPG, PNG (ratio 4:5, 1:1, 1.91:1)
   - Videos: MP4, MOV (máx 100MB para feed, 1GB para Reels)
4. **Límites de API**: Instagram tiene límites de publicación (aprox. 25 posts/día)
5. **Token expirado**: Renueva el token periódicamente
6. **Gemini gratuito**: Tiene límites generosos pero limitados
7. **Procesamiento**: Videos y Reels tardan más en procesarse

## 🐛 Solución de Problemas

### Error: "Token de acceso inválido"
- Genera un nuevo token desde Graph API Explorer
- Verifica los permisos requeridos
- Extiende la duración del token

### Error: "No es una cuenta Business"
- Convierte tu cuenta a Business o Creator
- Conecta la cuenta a una Página de Facebook

### Error: "URL de imagen no accesible"
- La imagen debe estar en una URL pública
- Verifica que sea accesible sin autenticación
- Formato compatible: JPG, PNG

### Error: "Video no se procesa"
- Verifica el formato (MP4, MOV)
- Tamaño máximo: 100MB (feed), 1GB (Reels)
- Duración: 3-60 segundos (Reels), hasta 60 min (feed)

## 🎯 Casos de Uso

### 1. Automatizar publicaciones diarias
Genera contenido fresco con Gemini y publica automáticamente.

### 2. Captions optimizados
Convierte información técnica en captions atractivos.

### 3. A/B Testing de captions
Genera variaciones y prueba cuál funciona mejor.

### 4. Calendario de contenido
Genera ideas para todo el mes.

### 5. Hashtag research
Encuentra los mejores hashtags para tu nicho.

## 📚 Recursos

- [Documentación de Instagram Graph API](https://developers.facebook.com/docs/instagram-api/)
- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)
- [Instagram Content Publishing](https://developers.facebook.com/docs/instagram-api/guides/content-publishing)
- [Google AI Studio](https://makersuite.google.com/app/apikey)
- [Documentación de Gemini API](https://ai.google.dev/docs)

## 📄 Licencia

MIT

## 👨‍💻 Autor

Tu nombre aquí

---

¿Necesitas ayuda? Consulta la documentación oficial o abre un issue.
