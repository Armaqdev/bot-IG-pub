const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const config = require('./config');

class InstagramBot {
  constructor() {
    // Validar configuración al inicializar
    config.validate();
    
    this.accessToken = config.instagram.accessToken;
    this.accountId = config.instagram.accountId;
    this.apiVersion = config.instagram.apiVersion;
    this.baseUrl = `${config.instagram.baseUrl}/${this.apiVersion}`;
  }

  /**
   * Publica una imagen con caption en Instagram
   * @param {string} imageUrl - URL pública de la imagen
   * @param {string} caption - Caption de la publicación
   * @returns {Promise<Object>} Respuesta de la API de Instagram
   */
  async publicarImagen(imageUrl, caption = '') {
    try {
      // Paso 1: Crear contenedor de medios
      console.log('📤 Creando contenedor de medios...');
      const containerUrl = `${this.baseUrl}/${this.accountId}/media`;
      
      const containerResponse = await axios.post(containerUrl, {
        image_url: imageUrl,
        caption: caption,
        access_token: this.accessToken
      });

      const creationId = containerResponse.data.id;
      console.log(`✓ Contenedor creado: ${creationId}`);

      // Paso 2: Publicar el contenedor
      console.log('📢 Publicando en Instagram...');
      await this._waitForMediaProcessing(2000); // Esperar procesamiento

      const publishUrl = `${this.baseUrl}/${this.accountId}/media_publish`;
      
      const publishResponse = await axios.post(publishUrl, {
        creation_id: creationId,
        access_token: this.accessToken
      });

      console.log('✓ ¡Publicación exitosa en Instagram!');
      console.log(`ID de la publicación: ${publishResponse.data.id}`);
      
      return publishResponse.data;
    } catch (error) {
      this._manejarError('publicar imagen', error);
    }
  }

  /**
   * Publica un carrusel de imágenes en Instagram
   * @param {Array<string>} imageUrls - Array de URLs públicas de imágenes (2-10 imágenes)
   * @param {string} caption - Caption de la publicación
   * @returns {Promise<Object>} Respuesta de la API de Instagram
   */
  async publicarCarrusel(imageUrls, caption = '') {
    try {
      if (imageUrls.length < 2 || imageUrls.length > 10) {
        throw new Error('Un carrusel debe tener entre 2 y 10 imágenes');
      }

      console.log(`📤 Creando carrusel con ${imageUrls.length} imágenes...`);
      
      // Paso 1: Crear contenedores para cada imagen
      const childrenIds = [];
      for (let i = 0; i < imageUrls.length; i++) {
        const containerUrl = `${this.baseUrl}/${this.accountId}/media`;
        
        const response = await axios.post(containerUrl, {
          image_url: imageUrls[i],
          is_carousel_item: true,
          access_token: this.accessToken
        });
        
        childrenIds.push(response.data.id);
        console.log(`✓ Imagen ${i + 1}/${imageUrls.length} procesada`);
      }

      // Paso 2: Crear contenedor del carrusel
      console.log('📦 Creando contenedor del carrusel...');
      const carouselUrl = `${this.baseUrl}/${this.accountId}/media`;
      
      const carouselResponse = await axios.post(carouselUrl, {
        media_type: 'CAROUSEL',
        children: childrenIds.join(','),
        caption: caption,
        access_token: this.accessToken
      });

      const creationId = carouselResponse.data.id;
      console.log(`✓ Carrusel creado: ${creationId}`);

      // Paso 3: Publicar el carrusel
      console.log('📢 Publicando carrusel en Instagram...');
      await this._waitForMediaProcessing(3000);

      const publishUrl = `${this.baseUrl}/${this.accountId}/media_publish`;
      
      const publishResponse = await axios.post(publishUrl, {
        creation_id: creationId,
        access_token: this.accessToken
      });

      console.log('✓ ¡Carrusel publicado exitosamente!');
      console.log(`ID de la publicación: ${publishResponse.data.id}`);
      
      return publishResponse.data;
    } catch (error) {
      this._manejarError('publicar carrusel', error);
    }
  }

  /**
   * Publica un video en Instagram
   * @param {string} videoUrl - URL pública del video
   * @param {string} caption - Caption de la publicación
   * @returns {Promise<Object>} Respuesta de la API de Instagram
   */
  async publicarVideo(videoUrl, caption = '') {
    try {
      // Paso 1: Crear contenedor de video
      console.log('📤 Creando contenedor de video...');
      const containerUrl = `${this.baseUrl}/${this.accountId}/media`;
      
      const containerResponse = await axios.post(containerUrl, {
        media_type: 'VIDEO',
        video_url: videoUrl,
        caption: caption,
        access_token: this.accessToken
      });

      const creationId = containerResponse.data.id;
      console.log(`✓ Contenedor creado: ${creationId}`);

      // Paso 2: Esperar que el video se procese
      console.log('⏳ Esperando procesamiento del video...');
      await this._waitForVideoProcessing(creationId);

      // Paso 3: Publicar el video
      console.log('📢 Publicando video en Instagram...');
      const publishUrl = `${this.baseUrl}/${this.accountId}/media_publish`;
      
      const publishResponse = await axios.post(publishUrl, {
        creation_id: creationId,
        access_token: this.accessToken
      });

      console.log('✓ ¡Video publicado exitosamente!');
      console.log(`ID de la publicación: ${publishResponse.data.id}`);
      
      return publishResponse.data;
    } catch (error) {
      this._manejarError('publicar video', error);
    }
  }

  /**
   * Publica un Reel en Instagram
   * @param {string} videoUrl - URL pública del video
   * @param {string} caption - Caption del reel
   * @param {string} coverUrl - URL de la imagen de portada (opcional)
   * @returns {Promise<Object>} Respuesta de la API de Instagram
   */
  async publicarReel(videoUrl, caption = '', coverUrl = null) {
    try {
      console.log('📤 Creando Reel...');
      const containerUrl = `${this.baseUrl}/${this.accountId}/media`;
      
      const params = {
        media_type: 'REELS',
        video_url: videoUrl,
        caption: caption,
        share_to_feed: true,
        access_token: this.accessToken
      };

      if (coverUrl) {
        params.cover_url = coverUrl;
      }

      const containerResponse = await axios.post(containerUrl, params);
      const creationId = containerResponse.data.id;
      console.log(`✓ Contenedor de Reel creado: ${creationId}`);

      // Esperar procesamiento
      console.log('⏳ Esperando procesamiento del Reel...');
      await this._waitForVideoProcessing(creationId);

      // Publicar
      console.log('📢 Publicando Reel en Instagram...');
      const publishUrl = `${this.baseUrl}/${this.accountId}/media_publish`;
      
      const publishResponse = await axios.post(publishUrl, {
        creation_id: creationId,
        access_token: this.accessToken
      });

      console.log('✓ ¡Reel publicado exitosamente!');
      console.log(`ID de la publicación: ${publishResponse.data.id}`);
      
      return publishResponse.data;
    } catch (error) {
      this._manejarError('publicar reel', error);
    }
  }

  /**
   * Obtiene información de publicaciones recientes
   * @param {number} limit - Número de publicaciones a obtener
   * @returns {Promise<Array>} Lista de publicaciones
   */
  async obtenerPublicaciones(limit = 10) {
    try {
      const url = `${this.baseUrl}/${this.accountId}/media`;
      
      const response = await axios.get(url, {
        params: {
          fields: 'id,caption,media_type,media_url,permalink,timestamp,like_count,comments_count',
          limit: limit,
          access_token: this.accessToken
        }
      });

      console.log(`✓ Se obtuvieron ${response.data.data.length} publicaciones`);
      
      return response.data.data;
    } catch (error) {
      this._manejarError('obtener publicaciones', error);
    }
  }

  /**
   * Obtiene información de la cuenta
   * @returns {Promise<Object>} Información de la cuenta
   */
  async obtenerInfoCuenta() {
    try {
      const url = `${this.baseUrl}/${this.accountId}`;
      
      const response = await axios.get(url, {
        params: {
          fields: 'id,username,name,profile_picture_url,followers_count,follows_count,media_count',
          access_token: this.accessToken
        }
      });

      console.log('✓ Información de cuenta obtenida');
      
      return response.data;
    } catch (error) {
      this._manejarError('obtener información de cuenta', error);
    }
  }

  /**
   * Espera el procesamiento de medios
   * @private
   */
  async _waitForMediaProcessing(ms = 2000) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Espera y verifica el estado del procesamiento de video
   * @private
   */
  async _waitForVideoProcessing(containerId, maxAttempts = 30) {
    const checkUrl = `${this.baseUrl}/${containerId}`;
    
    for (let i = 0; i < maxAttempts; i++) {
      try {
        const response = await axios.get(checkUrl, {
          params: {
            fields: 'status_code',
            access_token: this.accessToken
          }
        });

        const status = response.data.status_code;
        
        if (status === 'FINISHED') {
          console.log('✓ Video procesado correctamente');
          return true;
        } else if (status === 'ERROR') {
          throw new Error('Error al procesar el video');
        }
        
        // Esperar antes del siguiente intento
        console.log(`⏳ Procesando... (intento ${i + 1}/${maxAttempts})`);
        await this._waitForMediaProcessing(5000);
        
      } catch (error) {
        if (i === maxAttempts - 1) {
          throw new Error('Timeout esperando procesamiento del video');
        }
      }
    }
  }

  /**
   * Maneja los errores de la API
   * @private
   */
  _manejarError(accion, error) {
    console.error(`\n✗ Error al ${accion}:`);
    
    if (error.response) {
      console.error('Código de estado:', error.response.status);
      console.error('Mensaje:', error.response.data.error?.message || error.response.data);
      
      if (error.response.status === 190) {
        console.error('\n⚠ Token de acceso inválido o expirado.');
        console.error('Genera un nuevo token en: https://developers.facebook.com/tools/explorer/');
      }
      
      if (error.response.status === 400) {
        console.error('\n⚠ Verifica que:');
        console.error('- La URL de la imagen/video sea pública y accesible');
        console.error('- El formato del archivo sea compatible');
        console.error('- Tengas una cuenta de Instagram Business');
      }
    } else if (error.request) {
      console.error('No se recibió respuesta del servidor');
      console.error(error.message);
    } else {
      console.error('Error:', error.message);
    }
    
    throw error;
  }
}

module.exports = InstagramBot;
