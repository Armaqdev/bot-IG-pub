# 📂 Configuración de Google Drive para Imágenes

Esta guía te enseña cómo configurar Google Drive para que el bot de Instagram tome imágenes automáticamente de una carpeta.

## 🎯 Ventajas de usar Google Drive

- ✅ **Gratuito** - 15GB gratis
- ✅ **Fácil de gestionar** - Sube/elimina imágenes desde tu celular o PC
- ✅ **Aleatorio** - El bot selecciona una imagen diferente cada hora
- ✅ **Sin límites** - Sube todas las imágenes que quieras
- ✅ **Actualizable** - Agrega nuevas imágenes en cualquier momento

## 📋 Paso 1: Crear carpeta en Google Drive

1. Ve a [Google Drive](https://drive.google.com)
2. Crea una nueva carpeta (ejemplo: "Imagenes-ARMAQ-Instagram")
3. Sube todas tus imágenes a esa carpeta
   - Formatos soportados: JPG, PNG
   - Recomendado: Al menos 10-20 imágenes para variedad

## 🔑 Paso 2: Hacer la carpeta pública

1. Click derecho en la carpeta → **Compartir**
2. En "Acceso general" → Cambiar a **"Cualquier persona con el enlace"**
3. Permisos: **"Lector"**
4. Click en **"Copiar enlace"**

El enlace se verá así:
```
https://drive.google.com/drive/folders/1ABcD_eFgHiJkLmNoPqRsTuVwXyZ123456
```

El **FOLDER_ID** es la parte después de `/folders/`:
```
1ABcD_eFgHiJkLmNoPqRsTuVwXyZ123456
```

## 🔧 Paso 3: Obtener API Key de Google

### Opción 1: Crear API Key (Recomendado)

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a **APIs y servicios** → **Credenciales**
4. Click en **"Crear credenciales"** → **"Clave de API"**
5. Copia la API key generada

### Configurar la API Key:

1. En **Restricciones de API** selecciona:
   - **Google Drive API** ✅
2. Guarda los cambios

### Opción 2: Habilitar Google Drive API

1. En Google Cloud Console
2. Ve a **APIs y servicios** → **Biblioteca**
3. Busca **"Google Drive API"**
4. Click en **"Habilitar"**

## ⚙️ Paso 4: Configurar el archivo .env

Edita tu archivo `.env` en la carpeta `instagram/`:

```env
# ID de la carpeta (del paso 2)
GOOGLE_DRIVE_FOLDER_ID=1ABcD_eFgHiJkLmNoPqRsTuVwXyZ123456

# API Key (del paso 3)
GOOGLE_API_KEY=AIzaSyXxXxXxXxXxXxXxXxXxXxXxXxXxXxX
```

## ✅ Paso 5: Probar la configuración

Ejecuta este comando para verificar que todo funciona:

```bash
cd instagram
npm install
node -e "const DriveService = require('./DriveService'); const drive = new DriveService(); drive.listarImagenesConDetalles();"
```

Deberías ver la lista de tus imágenes.

## 🚀 Cómo funciona

1. **Cada hora** el bot:
   - Se conecta a tu carpeta de Google Drive
   - Selecciona una imagen **aleatoriamente**
   - Genera un caption con Gemini AI
   - Publica en Instagram

2. **Ventajas**:
   - No repite imágenes frecuentemente (depende de cuántas tengas)
   - Puedes agregar/eliminar imágenes en cualquier momento
   - Las imágenes se actualizan automáticamente

## 📸 Recomendaciones de Imágenes

### Formato y Tamaño
- **Formato**: JPG o PNG
- **Tamaño**: Máximo 8MB por imagen
- **Resolución**: 
  - Post cuadrado: 1080x1080px
  - Post vertical: 1080x1350px
  - Post horizontal: 1080x566px

### Contenido
- Fotos de maquinaria de ARMAQ
- Equipos en acción
- Proyectos realizados
- Productos destacados
- Infografías sobre maquinaria
- Behind the scenes

### Cantidad
- **Mínimo**: 10 imágenes (para variedad)
- **Recomendado**: 20-50 imágenes
- **Óptimo**: 100+ imágenes (nunca se repiten)

## 🔄 Gestión de Imágenes

### Agregar nuevas imágenes
1. Entra a Google Drive
2. Sube imágenes a la carpeta
3. ¡Listo! El bot las detectará automáticamente

### Eliminar imágenes
1. Elimina la imagen de la carpeta
2. El bot dejará de usarla

### Organización
Puedes crear subcarpetas temáticas:
```
Imagenes-ARMAQ-Instagram/
├── Maquinaria/
├── Proyectos/
├── Productos/
└── Promociones/
```

## 🐛 Solución de Problemas

### Error: "No se encontraron imágenes"
- Verifica que la carpeta contenga imágenes JPG o PNG
- Asegúrate de que el FOLDER_ID sea correcto

### Error: "No se puede acceder a la carpeta"
- Verifica que la carpeta sea pública
- Comprueba que el GOOGLE_API_KEY sea correcto
- Asegúrate de haber habilitado Drive API

### Error: "API Key inválida"
- Genera una nueva API Key
- Verifica que Drive API esté habilitada
- Comprueba las restricciones de la API Key

### Las imágenes no se publican en Instagram
- Verifica que las URLs sean accesibles
- Prueba abrir la URL en el navegador
- Asegúrate de que las imágenes sean públicas

## 💡 Tips Avanzados

### 1. Múltiples carpetas
Puedes crear diferentes carpetas para diferentes tipos de contenido:
- Carpeta 1: Productos
- Carpeta 2: Proyectos
- Carpeta 3: Promociones

### 2. Backup automático
Google Drive es tu backup. Si algo falla, tus imágenes están seguras.

### 3. Colaboración
Comparte la carpeta con tu equipo para que suban imágenes.

### 4. Rotación inteligente
Con muchas imágenes, la repetición es casi nula.

## 📊 Monitoreo

El bot muestra en los logs:
- Cuántas imágenes encontró
- Qué imagen seleccionó
- URL de la imagen usada

Ejemplo de log:
```
📂 Obteniendo lista de imágenes de Google Drive...
✓ Se encontraron 35 imágenes
🎲 Imagen seleccionada: maquinaria-cipsa-01.jpg
  URL: https://drive.google.com/uc?export=view&id=ABC123...
```

## 🔒 Seguridad

- ✅ La carpeta es de solo lectura para el bot
- ✅ Las API Keys tienen restricciones
- ✅ No se comparten credenciales de cuenta
- ✅ Solo acceso a la carpeta específica

## 📚 Recursos

- [Google Drive API Docs](https://developers.google.com/drive/api/v3/about-sdk)
- [Google Cloud Console](https://console.cloud.google.com/)
- [API Keys Best Practices](https://cloud.google.com/docs/authentication/api-keys)

---

¿Problemas? Verifica:
1. ✅ Carpeta pública
2. ✅ FOLDER_ID correcto
3. ✅ API Key válida
4. ✅ Drive API habilitada
5. ✅ Imágenes en formato JPG/PNG
