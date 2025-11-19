require('dotenv').config();

const config = {
  instagram: {
    accessToken: process.env.INSTAGRAM_ACCESS_TOKEN,
    accountId: process.env.INSTAGRAM_ACCOUNT_ID,
    apiVersion: process.env.INSTAGRAM_API_VERSION || 'v18.0',
    baseUrl: 'https://graph.facebook.com'
  },

  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    model: 'gemini-2.0-flash-exp'
  },

  drive: {
    folderId: process.env.GOOGLE_DRIVE_FOLDER_ID,
    apiKey: process.env.GOOGLE_API_KEY
  },

  // Validar configuración
  validate(requireGemini = false) {
    const errors = [];
    
    if (!this.instagram.accessToken) {
      errors.push('INSTAGRAM_ACCESS_TOKEN no está configurado');
    }
    
    if (!this.instagram.accountId) {
      errors.push('INSTAGRAM_ACCOUNT_ID no está configurado');
    }
    
    if (requireGemini && !this.gemini.apiKey) {
      errors.push('GEMINI_API_KEY no está configurado');
    }
    
    if (errors.length > 0) {
      throw new Error(
        `Errores de configuración:\n${errors.map(e => `- ${e}`).join('\n')}\n\n` +
        'Por favor, copia .env.example a .env y completa las credenciales.'
      );
    }
    
    return true;
  }
};

module.exports = config;
