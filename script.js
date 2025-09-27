class EnglishTeacher {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.isProcessing = false;
        
        this.initializeElements();
        this.setupEventListeners();
        this.initializeSpeechRecognition();
        this.initializeSpeechSynthesis();
    }

    initializeElements() {
        this.micButton = document.getElementById('micButton');
        this.micText = this.micButton.querySelector('.mic-text');
        this.status = document.getElementById('status');
        this.messages = document.getElementById('messages');
    }

    setupEventListeners() {
        this.micButton.addEventListener('click', () => this.toggleListening());
    }

    initializeSpeechRecognition() {
        // Verificar si el navegador soporta Web Speech API
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            this.showError('Tu navegador no soporta reconocimiento de voz. Por favor usa Chrome, Edge o Safari.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();

        // Configuración del reconocimiento
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'es-ES'; // Español para el input del usuario
        this.recognition.maxAlternatives = 1;

        // Event listeners para el reconocimiento
        this.recognition.onstart = () => {
            console.log('Reconocimiento de voz iniciado');
            this.updateStatus('Escuchando...', 'listening');
            this.isListening = true;
        };

        this.recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                } else {
                    interimTranscript += transcript;
                }
            }

            // Mostrar resultado intermedio si existe
            if (interimTranscript) {
                this.updateStatus(`Escuchando: "${interimTranscript}"`, 'listening');
            }

            // Procesar resultado final
            if (finalTranscript) {
                console.log('Texto reconocido:', finalTranscript);
                this.processUserInput(finalTranscript);
            }
        };

        this.recognition.onerror = (event) => {
            console.error('Error en reconocimiento:', event.error);
            this.handleRecognitionError(event.error);
        };

        this.recognition.onend = () => {
            console.log('Reconocimiento de voz terminado');
            this.isListening = false;
            this.updateStatus('Listo para escuchar');
        };
    }

    initializeSpeechSynthesis() {
        // Verificar si el navegador soporta síntesis de voz
        if (!('speechSynthesis' in window)) {
            this.showError('Tu navegador no soporta síntesis de voz.');
            return;
        }

        // Configurar voces en inglés
        this.loadVoices();
        
        // Cargar voces cuando estén disponibles
        if (this.synthesis.onvoiceschanged !== undefined) {
            this.synthesis.onvoiceschanged = () => this.loadVoices();
        }
    }

    loadVoices() {
        const voices = this.synthesis.getVoices();
        console.log('Voces disponibles:', voices);
        
        // Buscar una voz en inglés
        this.englishVoice = voices.find(voice => 
            voice.lang.startsWith('en') && voice.localService
        ) || voices.find(voice => voice.lang.startsWith('en'));
        
        if (this.englishVoice) {
            console.log('Voz en inglés seleccionada:', this.englishVoice.name);
        }
    }

    toggleListening() {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }

    startListening() {
        if (!this.recognition) {
            this.showError('Reconocimiento de voz no disponible');
            return;
        }

        if (this.isProcessing) {
            this.showError('Procesando respuesta anterior...');
            return;
        }

        try {
            this.recognition.start();
            this.micButton.classList.add('listening');
            this.micText.textContent = 'Escuchando...';
        } catch (error) {
            console.error('Error al iniciar reconocimiento:', error);
            this.showError('Error al iniciar el micrófono');
        }
    }

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
        this.micButton.classList.remove('listening');
        this.micText.textContent = 'Hablar';
    }

    async processUserInput(text) {
        this.isProcessing = true;
        this.updateStatus('Procesando con IA...', 'processing');
        
        // Mostrar mensaje del usuario
        this.addMessage(text, 'user');
        
        try {
            // Simular llamada a GPT-4o (por ahora con respuesta mock)
            const response = await this.callGPT(text);
            
            // Mostrar respuesta de la IA
            this.addMessage(response, 'ai');
            
            // Convertir respuesta a voz
            this.speakText(response);
            
        } catch (error) {
            console.error('Error al procesar con IA:', error);
            this.showError('Error al procesar la respuesta');
        } finally {
            this.isProcessing = false;
            this.updateStatus('Listo para escuchar');
        }
    }

    async callGPT(userText) {
        // TODO: Implementar llamada real a GPT-4o
        // Por ahora, simulamos una respuesta de profesor de inglés
        
        const responses = [
            `That's a great question! "${userText}" - Let me help you with that. In English, we would say...`,
            `Excellent! I understood you said "${userText}". Let me explain this in a different way...`,
            `Wonderful! You're making great progress. When you said "${userText}", here's what I can teach you...`,
            `Perfect! I heard "${userText}". This is a great opportunity to practice English grammar...`,
            `Amazing! You said "${userText}". Let me help you improve your pronunciation and vocabulary...`
        ];
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        return responses[Math.floor(Math.random() * responses.length)];
    }

    speakText(text) {
        if (!this.synthesis) {
            console.error('Síntesis de voz no disponible');
            return;
        }

        // Cancelar cualquier síntesis en curso
        this.synthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Configurar la voz
        if (this.englishVoice) {
            utterance.voice = this.englishVoice;
        }
        
        utterance.lang = 'en-US';
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 0.8;

        utterance.onstart = () => {
            console.log('Iniciando síntesis de voz');
            this.updateStatus('Reproduciendo respuesta...', 'processing');
        };

        utterance.onend = () => {
            console.log('Síntesis de voz terminada');
            this.updateStatus('Listo para escuchar');
        };

        utterance.onerror = (event) => {
            console.error('Error en síntesis:', event.error);
            this.updateStatus('Listo para escuchar');
        };

        this.synthesis.speak(utterance);
    }

    addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        this.messages.appendChild(messageDiv);
        
        // Scroll hacia abajo
        this.messages.scrollTop = this.messages.scrollHeight;
    }

    updateStatus(text, className = '') {
        this.status.textContent = text;
        this.status.className = `status ${className}`;
    }

    showError(message) {
        console.error(message);
        this.addMessage(`❌ Error: ${message}`, 'ai');
        this.updateStatus('Error - Listo para escuchar');
    }

    handleRecognitionError(error) {
        let errorMessage = 'Error en reconocimiento de voz';
        
        switch (error) {
            case 'no-speech':
                errorMessage = 'No se detectó voz. Intenta hablar más cerca del micrófono.';
                break;
            case 'audio-capture':
                errorMessage = 'No se pudo acceder al micrófono. Verifica los permisos.';
                break;
            case 'not-allowed':
                errorMessage = 'Permisos de micrófono denegados. Permite el acceso al micrófono.';
                break;
            case 'network':
                errorMessage = 'Error de red. Verifica tu conexión a internet.';
                break;
        }
        
        this.showError(errorMessage);
        this.micButton.classList.remove('listening');
        this.micText.textContent = 'Hablar';
    }
}

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new EnglishTeacher();
});
