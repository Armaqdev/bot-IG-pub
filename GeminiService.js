const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('./config');

class GeminiService {
  constructor() {
    // Validar que exista la API key de Gemini
    if (!config.gemini.apiKey) {
      throw new Error(
        'GEMINI_API_KEY no está configurado. ' +
        'Obtén tu API key en: https://makersuite.google.com/app/apikey'
      );
    }

    this.genAI = new GoogleGenerativeAI(config.gemini.apiKey);
    this.model = this.genAI.getGenerativeModel({ model: config.gemini.model });
  }

  /**
   * Genera una publicación de Instagram basada en información proporcionada
   * @param {string} tema - El tema o información para la publicación
   * @param {Object} opciones - Opciones adicionales
   * @returns {Promise<string>} Texto de la publicación generado
   */
  async generarPublicacion(tema, opciones = {}) {
    const {
      tono = 'profesional y amigable',
      longitud = 'media',
      incluirEmojis = true,
      incluirHashtags = true,
      llamadoAccion = false
    } = opciones;

    const prompt = this._construirPromptInstagram(tema, {
      tono,
      longitud,
      incluirEmojis,
      incluirHashtags,
      llamadoAccion
    });

    try {
      console.log('🤖 Generando publicación con Gemini...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const texto = response.text();
      
      console.log('✓ Publicación generada exitosamente!');
      return texto.trim();
    } catch (error) {
      console.error('Error al generar publicación con Gemini:', error.message);
      throw error;
    }
  }

  /**
   * Genera un caption optimizado para Instagram
   * @param {string} tema - El tema de la publicación
   * @param {Object} opciones - Opciones de personalización
   * @returns {Promise<string>} Caption generado
   */
  async generarCaption(tema, opciones = {}) {
    const {
      tono = 'casual y atractivo',
      incluirEmojis = true,
      numHashtags = 10,
      incluirCTA = true
    } = opciones;

    const prompt = `
Crea un caption atractivo para Instagram sobre:

${tema}

Requisitos:
- Tono: ${tono}
- ${incluirEmojis ? 'Usa emojis estratégicamente' : 'Sin emojis'}
- Primera línea debe enganchar (hook)
- Máximo 2200 caracteres
- ${incluirCTA ? 'Incluye llamado a la acción' : ''}
- Incluye ${numHashtags} hashtags relevantes al final
- Formato: Caption + salto de línea + hashtags

Solo el caption, sin títulos ni explicaciones.
`;

    try {
      console.log('🤖 Generando caption con Gemini...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const texto = response.text();
      
      console.log('✓ Caption generado!');
      return texto.trim();
    } catch (error) {
      console.error('Error al generar caption:', error.message);
      throw error;
    }
  }

  /**
   * Genera múltiples captions de una publicación
   * @param {string} tema - El tema o información para la publicación
   * @param {number} cantidad - Número de variaciones a generar
   * @returns {Promise<Array<string>>} Array de captions generados
   */
  async generarVariaciones(tema, cantidad = 3) {
    const prompt = `
Genera ${cantidad} captions diferentes para Instagram sobre:

${tema}

Requisitos para cada caption:
- Único y creativo
- Incluye emojis relevantes
- Primera línea enganchadora
- Tono casual pero profesional
- 5-10 hashtags relevantes al final

Formato: Separa cada caption con "---"
`;

    try {
      console.log(`🤖 Generando ${cantidad} variaciones con Gemini...`);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const texto = response.text();
      
      const variaciones = texto
        .split('---')
        .map(v => v.trim())
        .filter(v => v.length > 0);
      
      console.log(`✓ ${variaciones.length} variaciones generadas!`);
      return variaciones;
    } catch (error) {
      console.error('Error al generar variaciones:', error.message);
      throw error;
    }
  }

  /**
   * Genera hashtags relevantes
   * @param {string} tema - Tema de la publicación
   * @param {number} cantidad - Número de hashtags
   * @returns {Promise<Array<string>>} Array de hashtags
   */
  async generarHashtags(tema, cantidad = 10) {
    const prompt = `
Genera ${cantidad} hashtags relevantes y populares para Instagram sobre:

${tema}

Requisitos:
- Mix de hashtags populares y de nicho
- En español
- Sin el símbolo #, solo el texto
- Uno por línea
- Que sean searchables y efectivos
`;

    try {
      console.log(`🤖 Generando ${cantidad} hashtags...`);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const texto = response.text();
      
      const hashtags = texto
        .split('\n')
        .map(h => h.trim().replace(/^#/, ''))
        .filter(h => h.length > 0)
        .slice(0, cantidad);
      
      console.log(`✓ ${hashtags.length} hashtags generados!`);
      return hashtags;
    } catch (error) {
      console.error('Error al generar hashtags:', error.message);
      throw error;
    }
  }

  /**
   * Construye el prompt para Instagram
   * @private
   */
  _construirPromptInstagram(tema, opciones) {
    const longitudTexto = {
      'corta': '1 párrafo corto (50-100 palabras)',
      'media': '2-3 párrafos (150-300 palabras)',
      'larga': 'Caption largo y detallado (400-600 palabras)'
    };

    return `
Crea un caption atractivo y engaging para Instagram sobre:

${tema}

Requisitos específicos para Instagram:
- Tono: ${opciones.tono}
- Longitud: ${longitudTexto[opciones.longitud] || longitudTexto['media']}
- ${opciones.incluirEmojis ? 'Incluye emojis relevantes (especialmente al inicio)' : 'No incluyas emojis'}
- ${opciones.incluirHashtags ? 'Incluye 8-15 hashtags relevantes al final (separados por espacio)' : 'No incluyas hashtags'}
- ${opciones.llamadoAccion ? 'Incluye un llamado a la acción (comentar, guardar, compartir, visitar perfil)' : ''}
- Primera línea debe enganchar inmediatamente
- Usa saltos de línea para mejor legibilidad
- Tono conversacional y auténtico
- Optimizado para engagement

Genera solo el caption, sin títulos ni explicaciones adicionales.
`;
  }

  /**
   * Mejora un caption existente
   * @param {string} captionOriginal - Caption a mejorar
   * @returns {Promise<string>} Caption mejorado
   */
  async mejorarCaption(captionOriginal) {
    const prompt = `
Mejora el siguiente caption de Instagram para maximizar engagement:

"${captionOriginal}"

Mejoras a aplicar:
- Hacer la primera línea más enganchadora
- Optimizar para engagement (likes, comentarios, guardados)
- Mejorar la estructura y legibilidad
- Agregar/mejorar emojis si es necesario
- Optimizar hashtags
- Incluir CTA efectivo
- Mantener autenticidad
- Longitud óptima para Instagram
`;

    try {
      console.log('🤖 Mejorando caption con Gemini...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const texto = response.text();
      
      console.log('✓ Caption mejorado!');
      return texto.trim();
    } catch (error) {
      console.error('Error al mejorar caption:', error.message);
      throw error;
    }
  }

  /**
   * Genera ideas de contenido para Instagram
   * @param {string} nicho - Nicho o industria
   * @param {number} cantidad - Número de ideas
   * @returns {Promise<Array<string>>} Array de ideas
   */
  async generarIdeasContenido(nicho, cantidad = 7) {
    const prompt = `
Genera ${cantidad} ideas únicas y creativas para posts de Instagram en el nicho de: ${nicho}

Para cada idea, proporciona:
1. Tipo de post (foto, carrusel, reel, video)
2. Tema/concepto específico
3. Hook para el caption
4. Objetivo (engagement, ventas, educativo, etc.)

Formato: Una idea completa por línea, separadas con "---"
`;

    try {
      console.log(`🤖 Generando ${cantidad} ideas de contenido...`);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const texto = response.text();
      
      const ideas = texto
        .split('---')
        .map(i => i.trim())
        .filter(i => i.length > 0);
      
      console.log(`✓ ${ideas.length} ideas generadas!`);
      return ideas;
    } catch (error) {
      console.error('Error al generar ideas:', error.message);
      throw error;
    }
  }
}

module.exports = GeminiService;
