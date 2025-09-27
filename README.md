# 🎓 AI English Teacher

Una plataforma de conversación con IA que actúa como profesor de inglés virtual, utilizando Web Speech API para reconocimiento de voz y síntesis de voz.

## 🚀 Características

- **Reconocimiento de voz**: Convierte tu voz a texto usando Web Speech API
- **Procesamiento con IA**: Integración con GPT-4o para respuestas inteligentes
- **Síntesis de voz**: Convierte las respuestas de la IA a voz en inglés
- **Interfaz intuitiva**: Diseño moderno y responsive
- **Funciona localmente**: No requiere servidor, solo abre el archivo HTML

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura de la aplicación
- **CSS3**: Estilos y animaciones
- **JavaScript ES6+**: Lógica de la aplicación
- **Web Speech API**: Reconocimiento y síntesis de voz
- **GPT-4o**: Procesamiento de lenguaje natural (próximamente)

## 📋 Requisitos

- Navegador moderno que soporte Web Speech API (Chrome, Edge, Safari)
- Conexión a internet (para la integración con GPT-4o)
- Micrófono habilitado

## 🚀 Cómo usar

1. **Abrir la aplicación**:
   - Simplemente abre `index.html` en tu navegador
   - O usa un servidor local: `python -m http.server 8000`

2. **Permitir acceso al micrófono**:
   - El navegador pedirá permisos para acceder al micrófono
   - Acepta los permisos para que funcione el reconocimiento de voz

3. **Comenzar a conversar**:
   - Haz clic en el botón "🎙️ Hablar"
   - Habla en español (o el idioma que prefieras)
   - La IA responderá en inglés con voz

## 🔧 Configuración

### Configurar GPT-4o (próximamente)

Para habilitar la integración real con GPT-4o:

1. Obtén una API key de OpenAI
2. Crea un archivo `.env` con tu clave:
   ```
   OPENAI_API_KEY=tu_clave_aqui
   ```
3. Modifica `script.js` para usar la API real

### Configurar ElevenLabs (próximamente)

Para voces más naturales:

1. Obtén una API key de ElevenLabs
2. Agrega tu clave al archivo `.env`
3. Implementa la integración en `script.js`

## 📁 Estructura del proyecto

```
v4/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
└── README.md           # Este archivo
```

## 🎯 Flujo de la aplicación

1. **Usuario toca "Hablar"** → Inicia reconocimiento de voz
2. **Web Speech API** → Convierte voz a texto
3. **GPT-4o** → Procesa el texto y genera respuesta en inglés
4. **Web Speech Synthesis** → Convierte respuesta a voz
5. **Reproducción** → Usuario escucha la respuesta

## 🐛 Solución de problemas

### El micrófono no funciona
- Verifica que el navegador tenga permisos para acceder al micrófono
- Asegúrate de usar HTTPS o localhost
- Prueba en Chrome, Edge o Safari

### No se reproduce la voz
- Verifica que el volumen esté activado
- Algunos navegadores requieren interacción del usuario antes de reproducir audio

### Error de red
- Verifica tu conexión a internet
- La integración con GPT-4o requiere conexión

## 🔮 Próximas características

- [ ] Integración real con GPT-4o
- [ ] Integración con ElevenLabs para voces más naturales
- [ ] Múltiples idiomas de entrada
- [ ] Corrección de gramática en tiempo real
- [ ] Ejercicios de pronunciación
- [ ] Historial de conversaciones
- [ ] Configuración de voces

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar la aplicación, no dudes en crear un issue o pull request.
