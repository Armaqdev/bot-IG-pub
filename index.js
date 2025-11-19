const InstagramBot = require('./InstagramBot');
const GeminiService = require('./GeminiService');
const DriveService = require('./DriveService');
const cron = require('node-cron');

// Crear instancias del bot, servicio de Gemini y Drive
const bot = new InstagramBot();
const gemini = new GeminiService();
const drive = new DriveService();

// Función principal con ejemplos
async function publicarARMAQ() {
  try {
    console.log('🤖 Iniciando publicación automática de ARMAQ en Instagram...\n');

    // ===== Obtener imagen aleatoria de Google Drive =====
    console.log('📂 Obteniendo imagen de Google Drive...');
    const imagen = await drive.obtenerImagenAleatoria();
    console.log(`✓ Imagen seleccionada: ${imagen.nombre}`);
    console.log(`  URL: ${imagen.url}\n`);

    // ===== Generar caption con Gemini =====
    console.log('📝 Generando caption sobre ARMAQ con Gemini...');
    const infoARMAQ = `
      ARMAQ es una empresa especializada en la VENTA de maquinaria ligera 
      para la construcción con más de 15 años de experiencia en el sector.
      
      Trabajamos con marcas líderes como CIPSA, HYPERMAQ y MPOWER.
      
      Ubicación: Riviera Maya (Tulum, Playa del Carmen y Cancún)
      Envíos a toda la República Mexicana
      Contacto: 984-801-8317 (WhatsApp)
      Web: https://www.armaq.com.mx/
    `;
    
    const caption = await gemini.generarCaption(infoARMAQ, {
      tono: 'profesional pero cercano',
      incluirEmojis: true,
      numHashtags: 10,
      incluirCTA: true
    });
    
    console.log('\n📄 Caption generado:');
    console.log(caption);
    console.log('\n');
    
    // ===== Publicar en Instagram =====
    console.log('📸 Publicando en Instagram...');
    await bot.publicarImagen(imagen.url, caption);
    console.log('✅ Publicación en Instagram completada exitosamente!\n');

  } catch (error) {
    console.error('\n❌ Error en la publicación:', error.message);
    
    // Si es error de Drive, mostrar ayuda
    if (error.message.includes('Drive') || error.message.includes('carpeta')) {
      console.error('\n💡 Verifica:');
      console.error('1. Que GOOGLE_DRIVE_FOLDER_ID esté configurado correctamente');
      console.error('2. Que la carpeta tenga permisos públicos o compartidos');
      console.error('3. Que GOOGLE_API_KEY tenga permisos para Drive API');
      console.error('4. Que haya imágenes en la carpeta (JPG o PNG)');
    }
  }
}

// Función principal con ejemplos
async function main() {
  try {
    console.log('🤖 Bot de Instagram con Gemini AI iniciado\n');

    // ========================================
    // EJEMPLOS CON GEMINI AI + INSTAGRAM
    // ========================================

    // ===== EJEMPLO 1: Generar caption y publicar imagen sobre ARMAQ =====
    console.log('📝 Generando caption sobre ARMAQ con Gemini...');
    const infoARMAQ = `
      ARMAQ es una empresa especializada en la VENTA de maquinaria ligera 
      para la construcción con más de 15 años de experiencia en el sector.
      
      Trabajamos con marcas líderes como CIPSA, HYPERMAQ y MPOWER.
      
      Ubicación: Riviera Maya (Tulum, Playa del Carmen y Cancún)
      Envíos a toda la República Mexicana
      Contacto: 984-801-8317 (WhatsApp)
      Web: https://www.armaq.com.mx/
    `;
    
    const caption = await gemini.generarCaption(infoARMAQ, {
      tono: 'profesional pero cercano',
      incluirEmojis: true,
      numHashtags: 10,
      incluirCTA: true
    });
    
    console.log('\n📄 Caption generado:');
    console.log(caption);
    console.log('\n');
    
    // Publicar en Instagram (necesitas una URL pública de imagen)
    // await bot.publicarImagen(
    //   'https://tu-servidor.com/imagen-armaq.jpg',
    //   caption
    // );

    console.log('⚠️  Para publicar, descomenta el código y proporciona una URL pública de imagen\n');

    // ===== EJEMPLO 2: Generar múltiples variaciones de caption =====
    // console.log('🔄 Generando variaciones de caption...');
    // const variaciones = await gemini.generarVariaciones(
    //   'Nuevo equipo de construcción disponible en ARMAQ',
    //   3
    // );
    // 
    // console.log(`\n📄 Se generaron ${variaciones.length} variaciones:\n`);
    // variaciones.forEach((variacion, index) => {
    //   console.log(`--- Variación ${index + 1} ---`);
    //   console.log(variacion);
    //   console.log('');
    // });

    // ===== EJEMPLO 3: Generar hashtags específicos =====
    // console.log('🏷️ Generando hashtags...');
    // const hashtags = await gemini.generarHashtags(
    //   'maquinaria para construcción, equipos industriales, Riviera Maya',
    //   15
    // );
    // 
    // console.log('\n📄 Hashtags generados:');
    // console.log('#' + hashtags.join(' #'));
    // console.log('');

    // ===== EJEMPLO 4: Mejorar un caption existente =====
    // console.log('✨ Mejorando caption existente...');
    // const captionOriginal = 'Vendemos maquinaria. Contactanos.';
    // const captionMejorado = await gemini.mejorarCaption(captionOriginal);
    // 
    // console.log('\n📄 Caption original:');
    // console.log(captionOriginal);
    // console.log('\n📄 Caption mejorado:');
    // console.log(captionMejorado);
    // console.log('');

    // ===== EJEMPLO 5: Generar ideas de contenido =====
    // console.log('💡 Generando ideas de contenido...');
    // const ideas = await gemini.generarIdeasContenido('Maquinaria de construcción', 7);
    // 
    // console.log('\n📄 Ideas generadas:');
    // ideas.forEach((idea, index) => {
    //   console.log(`\n${index + 1}. ${idea}`);
    // });
    // console.log('');

    // ========================================
    // EJEMPLOS DE PUBLICACIÓN DIRECTA (necesitas URLs públicas)
    // ========================================

    // ===== EJEMPLO 6: Publicar imagen simple =====
    // console.log('📸 Publicando imagen en Instagram...');
    // await bot.publicarImagen(
    //   'https://ejemplo.com/imagen.jpg',
    //   'Caption de tu publicación con #hashtags'
    // );
    // console.log('');

    // ===== EJEMPLO 7: Publicar carrusel de imágenes =====
    // console.log('📸 Publicando carrusel...');
    // const imagenesCarrusel = [
    //   'https://ejemplo.com/imagen1.jpg',
    //   'https://ejemplo.com/imagen2.jpg',
    //   'https://ejemplo.com/imagen3.jpg'
    // ];
    // await bot.publicarCarrusel(
    //   imagenesCarrusel,
    //   'Caption del carrusel con #hashtags'
    // );
    // console.log('');

    // ===== EJEMPLO 8: Publicar video =====
    // console.log('🎥 Publicando video...');
    // await bot.publicarVideo(
    //   'https://ejemplo.com/video.mp4',
    //   'Caption del video con #hashtags'
    // );
    // console.log('');

    // ===== EJEMPLO 9: Publicar Reel =====
    // console.log('🎬 Publicando Reel...');
    // await bot.publicarReel(
    //   'https://ejemplo.com/reel.mp4',
    //   'Caption del reel con #hashtags',
    //   'https://ejemplo.com/cover.jpg' // Portada opcional
    // );
    // console.log('');

    // ===== EJEMPLO 10: Obtener publicaciones recientes =====
    // console.log('📋 Obteniendo publicaciones recientes...');
    // const publicaciones = await bot.obtenerPublicaciones(5);
    // 
    // publicaciones.forEach((post, index) => {
    //   console.log(`\n${index + 1}. ${post.caption || 'Sin caption'}`);
    //   console.log(`   Tipo: ${post.media_type}`);
    //   console.log(`   Likes: ${post.like_count || 0}`);
    //   console.log(`   Comentarios: ${post.comments_count || 0}`);
    //   console.log(`   URL: ${post.permalink}`);
    // });
    // console.log('');

    // ===== EJEMPLO 11: Obtener info de la cuenta =====
    // console.log('👤 Obteniendo información de la cuenta...');
    // const info = await bot.obtenerInfoCuenta();
    // 
    // console.log(`\nCuenta: @${info.username}`);
    // console.log(`Nombre: ${info.name}`);
    // console.log(`Seguidores: ${info.followers_count}`);
    // console.log(`Siguiendo: ${info.follows_count}`);
    // console.log(`Publicaciones: ${info.media_count}`);
    // console.log('');

    console.log('✅ Proceso completado!');

  } catch (error) {
    console.error('\n❌ Error en el proceso:', error.message);
    process.exit(1);
  }
}

// ========================================
// CONFIGURACIÓN DE PUBLICACIÓN AUTOMÁTICA
// ========================================

// Publicar cada hora (en el minuto 0)
// Formato cron: minuto hora * * *
cron.schedule('0 * * * *', () => {
  const ahora = new Date().toLocaleString('es-MX');
  console.log(`\n⏰ [${ahora}] Ejecutando publicación programada...`);
  publicarARMAQ();
});

console.log('🚀 Bot de Instagram iniciado!');
console.log('⏰ Publicaciones programadas: Cada hora');
console.log('📅 Próxima publicación: En el minuto 0 de cada hora');
console.log('💡 El bot está en ejecución. Presiona Ctrl+C para detener.\n');

// Ejecutar una publicación inmediatamente al iniciar (opcional)
// publicarARMAQ();

// Mantener el proceso activo
// No llamar a main() para no ejecutar los ejemplos comentados
