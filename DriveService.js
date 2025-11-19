const { google } = require('googleapis');
const config = require('./config');

class DriveService {
  constructor() {
    if (!config.drive.apiKey) {
      throw new Error(
        'GOOGLE_API_KEY no está configurado. ' +
        'Obtén tu API key en: https://console.cloud.google.com/apis/credentials'
      );
    }

    if (!config.drive.folderId) {
      throw new Error(
        'GOOGLE_DRIVE_FOLDER_ID no está configurado. ' +
        'Proporciona el ID de la carpeta de Google Drive'
      );
    }

    this.drive = google.drive({
      version: 'v3',
      auth: config.drive.apiKey
    });

    this.folderId = config.drive.folderId;
  }

  /**
   * Obtiene la lista de imágenes de la carpeta de Drive
   * @returns {Promise<Array>} Lista de archivos de imagen
   */
  async obtenerListaImagenes() {
    try {
      console.log('📂 Obteniendo lista de imágenes de Google Drive...');
      
      const response = await this.drive.files.list({
        q: `'${this.folderId}' in parents and (mimeType='image/jpeg' or mimeType='image/png' or mimeType='image/jpg') and trashed=false`,
        fields: 'files(id, name, mimeType, webContentLink, thumbnailLink)',
        orderBy: 'name'
      });

      const archivos = response.data.files;
      
      if (!archivos || archivos.length === 0) {
        throw new Error('No se encontraron imágenes en la carpeta de Drive');
      }

      console.log(`✓ Se encontraron ${archivos.length} imágenes`);
      return archivos;

    } catch (error) {
      console.error('Error al obtener imágenes de Drive:', error.message);
      throw error;
    }
  }

  /**
   * Obtiene una imagen aleatoria de la carpeta
   * @returns {Promise<Object>} Información de la imagen seleccionada
   */
  async obtenerImagenAleatoria() {
    try {
      const imagenes = await this.obtenerListaImagenes();
      
      // Seleccionar imagen aleatoria
      const indiceAleatorio = Math.floor(Math.random() * imagenes.length);
      const imagenSeleccionada = imagenes[indiceAleatorio];
      
      console.log(`🎲 Imagen seleccionada: ${imagenSeleccionada.name}`);
      
      // Construir URL pública
      const urlPublica = this._construirURLPublica(imagenSeleccionada.id);
      
      return {
        id: imagenSeleccionada.id,
        nombre: imagenSeleccionada.name,
        url: urlPublica,
        tipo: imagenSeleccionada.mimeType
      };

    } catch (error) {
      console.error('Error al obtener imagen aleatoria:', error.message);
      throw error;
    }
  }

  /**
   * Obtiene múltiples imágenes aleatorias (para carruseles)
   * @param {number} cantidad - Número de imágenes (2-10)
   * @returns {Promise<Array>} Array de URLs de imágenes
   */
  async obtenerImagenesAleatorias(cantidad = 3) {
    try {
      if (cantidad < 2 || cantidad > 10) {
        throw new Error('La cantidad debe estar entre 2 y 10 imágenes');
      }

      const todasLasImagenes = await this.obtenerListaImagenes();
      
      if (todasLasImagenes.length < cantidad) {
        throw new Error(`Solo hay ${todasLasImagenes.length} imágenes disponibles, necesitas al menos ${cantidad}`);
      }

      // Seleccionar imágenes aleatorias sin repetir
      const imagenesSeleccionadas = [];
      const indicesUsados = new Set();
      
      while (imagenesSeleccionadas.length < cantidad) {
        const indice = Math.floor(Math.random() * todasLasImagenes.length);
        
        if (!indicesUsados.has(indice)) {
          indicesUsados.add(indice);
          const imagen = todasLasImagenes[indice];
          
          imagenesSeleccionadas.push({
            id: imagen.id,
            nombre: imagen.name,
            url: this._construirURLPublica(imagen.id),
            tipo: imagen.mimeType
          });
        }
      }

      console.log(`🎲 ${cantidad} imágenes seleccionadas para carrusel`);
      return imagenesSeleccionadas;

    } catch (error) {
      console.error('Error al obtener imágenes aleatorias:', error.message);
      throw error;
    }
  }

  /**
   * Obtiene información de una imagen específica por ID
   * @param {string} fileId - ID del archivo en Drive
   * @returns {Promise<Object>} Información de la imagen
   */
  async obtenerImagenPorId(fileId) {
    try {
      const response = await this.drive.files.get({
        fileId: fileId,
        fields: 'id, name, mimeType, webContentLink'
      });

      const archivo = response.data;
      
      return {
        id: archivo.id,
        nombre: archivo.name,
        url: this._construirURLPublica(archivo.id),
        tipo: archivo.mimeType
      };

    } catch (error) {
      console.error('Error al obtener imagen por ID:', error.message);
      throw error;
    }
  }

  /**
   * Construye una URL pública para acceder a la imagen
   * @private
   * @param {string} fileId - ID del archivo
   * @returns {string} URL pública
   */
  _construirURLPublica(fileId) {
    // URL directa para visualización
    return `https://drive.google.com/uc?export=view&id=${fileId}`;
  }

  /**
   * Verifica que la carpeta sea accesible
   * @returns {Promise<boolean>} True si la carpeta es accesible
   */
  async verificarAcceso() {
    try {
      console.log('🔍 Verificando acceso a la carpeta de Drive...');
      
      const response = await this.drive.files.get({
        fileId: this.folderId,
        fields: 'id, name, mimeType'
      });

      console.log(`✓ Acceso verificado a carpeta: ${response.data.name}`);
      return true;

    } catch (error) {
      console.error('❌ Error al acceder a la carpeta de Drive:');
      console.error('Asegúrate de que:');
      console.error('1. El GOOGLE_DRIVE_FOLDER_ID es correcto');
      console.error('2. La carpeta es pública o compartida');
      console.error('3. El GOOGLE_API_KEY tiene permisos para Google Drive API');
      throw error;
    }
  }

  /**
   * Lista todas las imágenes con sus detalles
   * @returns {Promise<void>}
   */
  async listarImagenesConDetalles() {
    try {
      const imagenes = await this.obtenerListaImagenes();
      
      console.log('\n📋 Imágenes disponibles en Drive:\n');
      imagenes.forEach((img, index) => {
        console.log(`${index + 1}. ${img.name}`);
        console.log(`   ID: ${img.id}`);
        console.log(`   Tipo: ${img.mimeType}`);
        console.log(`   URL: ${this._construirURLPublica(img.id)}\n`);
      });

    } catch (error) {
      console.error('Error al listar imágenes:', error.message);
      throw error;
    }
  }
}

module.exports = DriveService;
