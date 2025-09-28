// Rural Rise Ecosystem App - Complete JavaScript Implementation with Bug Fixes
class RuralRiseApp {
    constructor() {
        this.currentTab = 'learnsphere';
        this.currentFarmSection = 'crops';
        this.isOnline = navigator.onLine;
        this.voiceEnabled = true;
        this.darkMode = false;
        this.offlineMode = false;
        
        // User data
        this.userData = {
            name: 'Priya Sharma',
            location: 'Nabha, Punjab',
            family: {
                father: 'Rajesh Sharma - Farmer',
                mother: 'Sunita Sharma - Homemaker',
                brother: 'Arjun Sharma - Class 8',
                grandmother: 'Kamala Sharma - 68 years'
            },
            farm: {
                landSize: '2 hectares',
                mainCrops: ['Wheat', 'Rice', 'Cotton'],
                poultryCount: 100,
                livestockCount: 5
            },
            learningProgress: 78,
            healthStatus: 'Good'
        };
        
        // Voice commands mapping - Fixed for better recognition
        this.voiceCommands = {
            'learnsphere': ['learnsphere', 'learn sphere', 'education', 'study', 'learning'],
            'farmrise': ['farmrise', 'farm rise', 'agriculture', 'farming', 'crops'],
            'health': ['health', 'healthcare', 'medical', 'doctor', 'wellness'],
            'profile': ['profile', 'settings', 'account', 'user profile']
        };
        
        // Sample data for dynamic content
        this.sampleData = {
            crops: [
                { name: 'Wheat', area: '0.8 hectares', price: '₹2,100', change: '+5%', trend: 'up' },
                { name: 'Rice', area: '1.0 hectares', price: '₹1,950', change: '-2%', trend: 'down' },
                { name: 'Cotton', area: '0.2 hectares', price: '₹5,800', change: '+8%', trend: 'up' }
            ],
            poultry: {
                layerHens: 60,
                broilers: 30,
                ducks: 10,
                dailyEggProduction: 45,
                eggTrend: '+5 from yesterday'
            },
            weather: {
                temperature: '28°C',
                condition: 'Partly Cloudy',
                icon: '⛅',
                forecast: 'Rain expected tomorrow'
            },
            aiResponses: {
                stress: [
                    "I understand you're feeling stressed. Let's take a deep breath together. Inhale for 4, hold for 4, exhale for 6. You're doing great! 🌸",
                    "Stress is normal, especially during studies. Try the 5-4-3-2-1 technique: Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. 🧘‍♀️",
                    "Remember, your mental health is just as important as your physical health. Take regular breaks, stay hydrated, and don't hesitate to reach out for support. 💪"
                ],
                study: [
                    "Great question about studies! Remember to take a 10-minute break every hour. Your brain needs rest to process information effectively. 📚",
                    "Try the Pomodoro technique: Study for 25 minutes, then take a 5-minute break. This helps maintain focus and prevents burnout. ⏰",
                    "Make sure you're getting enough sleep - at least 7-8 hours. A well-rested mind learns better and retains information longer. 😴"
                ],
                health: [
                    "Your health is your wealth! Make sure to drink plenty of water, eat nutritious meals, and get some physical activity daily. 💧",
                    "Don't ignore any persistent symptoms. It's always better to consult with a healthcare professional early. Prevention is better than cure! 🏥",
                    "Mental and physical health are connected. Regular exercise, meditation, and good sleep can boost both your mood and immune system. 🌟"
                ],
                general: [
                    "I'm here to help you with wellness, stress relief, and healthy habits. What's on your mind today? 😊",
                    "Remember, every small step towards better health counts. You don't have to make big changes all at once. 🌱",
                    "Life in rural areas has its unique challenges, but also special joys. Take time to appreciate the natural beauty around you. 🌾"
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.showLoadingScreen();
        this.setupEventListeners();
        this.checkConnectivity();
        this.loadSettings();
        this.simulateLoading();
    }
    
    simulateLoading() {
        const progressBar = document.getElementById('loading-progress');
        let progress = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    this.hideLoadingScreen();
                    this.showMainApp();
                }, 500);
            }
            if (progressBar) {
                progressBar.style.width = `${progress}%`;
            }
        }, 200);
    }
    
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    }
    
    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }
    
    showMainApp() {
        const mainApp = document.getElementById('main-app');
        if (mainApp) {
            mainApp.classList.remove('hidden');
        }
        
        // Initialize with LearnSphere tab active
        this.switchTab('learnsphere');
        this.updateDashboard();
    }
    
    setupEventListeners() {
        // Bottom navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const tabId = e.currentTarget.id.replace('nav-', '');
                this.switchTab(tabId);
            });
        });
        
        // Farm section toggle
        const cropsBtn = document.getElementById('crops-section-btn');
        const poultryBtn = document.getElementById('poultry-section-btn');
        
        if (cropsBtn) {
            cropsBtn.addEventListener('click', () => this.switchFarmSection('crops'));
        }
        
        if (poultryBtn) {
            poultryBtn.addEventListener('click', () => this.switchFarmSection('poultry'));
        }
        
        // AI Chat
        const chatSeemalBtn = document.getElementById('chat-seema-btn');
        const closeChatBtn = document.getElementById('close-chat');
        const sendMessageBtn = document.getElementById('send-message');
        const chatInput = document.getElementById('chat-input');
        
        if (chatSeemalBtn) {
            chatSeemalBtn.addEventListener('click', () => this.openAIChat());
        }
        
        if (closeChatBtn) {
            closeChatBtn.addEventListener('click', () => this.closeAIChat());
        }
        
        if (sendMessageBtn) {
            sendMessageBtn.addEventListener('click', () => this.sendMessage());
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
        
        // First Aid Guide
        const firstAidBtn = document.getElementById('first-aid-btn');
        const closeFirstAidBtn = document.getElementById('close-first-aid');
        
        if (firstAidBtn) {
            firstAidBtn.addEventListener('click', () => this.openFirstAidGuide());
        }
        
        if (closeFirstAidBtn) {
            closeFirstAidBtn.addEventListener('click', () => this.closeFirstAidGuide());
        }
        
        // Settings toggles
        const darkModeToggle = document.getElementById('dark-mode-toggle');
        const voiceToggle = document.getElementById('voice-toggle');
        const offlineToggle = document.getElementById('offline-toggle');
        
        if (darkModeToggle) {
            darkModeToggle.addEventListener('change', (e) => {
                this.toggleDarkMode(e.target.checked);
            });
        }
        
        if (voiceToggle) {
            voiceToggle.addEventListener('change', (e) => {
                this.toggleVoice(e.target.checked);
            });
        }
        
        if (offlineToggle) {
            offlineToggle.addEventListener('change', (e) => {
                this.toggleOfflineMode(e.target.checked);
            });
        }
        
        // Voice button
        const voiceBtn = document.getElementById('voice-btn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceCommand());
        }
        
        // Module cards and feature cards click handlers
        this.setupCardInteractions();
        
        // Notification close
        const notificationClose = document.getElementById('notification-close');
        if (notificationClose) {
            notificationClose.addEventListener('click', () => this.hideNotification());
        }
        
        // Connectivity monitoring
        window.addEventListener('online', () => this.updateConnectivity(true));
        window.addEventListener('offline', () => this.updateConnectivity(false));
        
        // Close modals when clicking outside
        this.setupModalClosing();
    }
    
    setupCardInteractions() {
        // Module cards in LearnSphere
        const moduleCards = document.querySelectorAll('.module-card');
        moduleCards.forEach(card => {
            card.addEventListener('click', () => {
                const cardText = card.querySelector('h4')?.textContent || 'Feature';
                this.showNotification(`Opening ${cardText}... 📚`);
                this.simulateFeatureLoad(cardText);
            });
        });
        
        // Feature cards in FarmRise
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.addEventListener('click', () => {
                const featureText = card.querySelector('h4')?.textContent || 'Feature';
                this.showNotification(`Loading ${featureText}... 🌾`);
                this.simulateFeatureLoad(featureText);
            });
        });
        
        // Service cards in Health
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviceText = card.querySelector('h4')?.textContent || 'Service';
                this.showNotification(`Accessing ${serviceText}... ❤️`);
                this.simulateFeatureLoad(serviceText);
            });
        });
        
        // Emergency buttons
        const emergencyBtns = document.querySelectorAll('.emergency-btn[href^="tel:"]');
        emergencyBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const phoneNumber = btn.getAttribute('href').replace('tel:', '');
                const serviceName = btn.querySelector('h3')?.textContent || 'Emergency Service';
                this.showNotification(`📞 Calling ${serviceName} at ${phoneNumber}`, 'success');
            });
        });
    }
    
    setupModalClosing() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        });
    }
    
    switchTab(tabId) {
        // Update navigation active state
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        const activeNavItem = document.getElementById(`nav-${tabId}`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
        
        // Update tab content
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        const activeTabContent = document.getElementById(`${tabId}-tab`);
        if (activeTabContent) {
            activeTabContent.classList.add('active');
        }
        
        this.currentTab = tabId;
        
        // Show notification
        const tabNames = {
            learnsphere: 'LearnSphere - Education Platform',
            farmrise: 'FarmRise - Agriculture Management',
            health: 'Health - Wellness & Emergency Services',
            profile: 'Profile - Settings & Information'
        };
        
        this.showNotification(`Switched to ${tabNames[tabId]} ⭐`);
        
        // Update dynamic content based on tab
        this.updateTabContent(tabId);
    }
    
    switchFarmSection(sectionId) {
        // Update button states
        const cropsBtn = document.getElementById('crops-section-btn');
        const poultryBtn = document.getElementById('poultry-section-btn');
        
        if (cropsBtn && poultryBtn) {
            cropsBtn.classList.toggle('active', sectionId === 'crops');
            poultryBtn.classList.toggle('active', sectionId === 'poultry');
        }
        
        // Update section visibility
        const cropsSection = document.getElementById('crops-section');
        const poultrySection = document.getElementById('poultry-section');
        
        if (cropsSection && poultrySection) {
            if (sectionId === 'crops') {
                cropsSection.classList.add('active');
                cropsSection.classList.remove('hidden');
                poultrySection.classList.remove('active');
                poultrySection.classList.add('hidden');
            } else {
                poultrySection.classList.add('active');
                poultrySection.classList.remove('hidden');
                cropsSection.classList.remove('active');
                cropsSection.classList.add('hidden');
            }
        }
        
        this.currentFarmSection = sectionId;
        
        const sectionNames = {
            crops: 'Crops Management',
            poultry: 'Poultry Management'
        };
        
        this.showNotification(`Switched to ${sectionNames[sectionId]} 🌾`);
    }
    
    updateTabContent(tabId) {
        switch (tabId) {
            case 'learnsphere':
                this.updateLearningProgress();
                break;
            case 'farmrise':
                this.updateFarmData();
                break;
            case 'health':
                this.updateHealthData();
                break;
            case 'profile':
                this.updateProfileData();
                break;
        }
    }
    
    updateLearningProgress() {
        // Update progress circle
        const scoreValue = document.querySelector('.score-value');
        if (scoreValue) {
            scoreValue.textContent = `${this.userData.learningProgress}%`;
        }
        
        // Update progress bars
        const progressFills = document.querySelectorAll('.progress-fill');
        progressFills.forEach(fill => {
            if (fill.style.width) {
                fill.style.width = `${this.userData.learningProgress}%`;
            }
        });
    }
    
    updateFarmData() {
        // Update crop prices with animation
        const cropCards = document.querySelectorAll('.crop-card');
        cropCards.forEach((card, index) => {
            if (this.sampleData.crops[index]) {
                const cropData = this.sampleData.crops[index];
                const priceInfo = card.querySelector('.price-info');
                if (priceInfo) {
                    priceInfo.innerHTML = `${cropData.price}/quintal <span class="price-change ${cropData.trend === 'up' ? 'positive' : 'negative'}">${cropData.change}</span>`;
                }
            }
        });
        
        // Update weather
        const weatherElements = document.querySelectorAll('.current-weather span');
        if (weatherElements.length >= 2) {
            weatherElements[0].textContent = `${this.sampleData.weather.temperature} ${this.sampleData.weather.icon}`;
            weatherElements[1].textContent = this.sampleData.weather.forecast;
        }
        
        // Update poultry production
        const productionNumber = document.querySelector('.production-number');
        const productionTrend = document.querySelector('.production-trend');
        
        if (productionNumber) {
            productionNumber.textContent = this.sampleData.poultry.dailyEggProduction;
        }
        
        if (productionTrend) {
            productionTrend.textContent = `↗️ ${this.sampleData.poultry.eggTrend}`;
        }
    }
    
    updateHealthData() {
        // Update family health status with dynamic data
        const healthStatuses = document.querySelectorAll('.health-status');
        const statuses = ['Good', 'Monitor', 'Regular checkup'];
        
        healthStatuses.forEach((status, index) => {
            if (statuses[index]) {
                status.textContent = statuses[index];
                status.className = `health-status ${index === 0 ? 'good' : 'caution'}`;
            }
        });
    }
    
    updateProfileData() {
        // Update profile information
        const profileDetails = document.querySelector('.profile-details h2');
        if (profileDetails) {
            profileDetails.textContent = this.userData.family.father.split(' - ')[0];
        }
        
        // Update statistics
        const statValues = document.querySelectorAll('.stat-tile .stat-value');
        const values = [`${this.userData.learningProgress}%`, '35%', '90%', '1,250'];
        
        statValues.forEach((stat, index) => {
            if (values[index]) {
                stat.textContent = values[index];
            }
        });
    }
    
    updateDashboard() {
        // Update connection status
        this.updateConnectivity(this.isOnline);
        
        // Update notification count
        const notificationCount = document.getElementById('notification-count');
        if (notificationCount) {
            notificationCount.textContent = Math.floor(Math.random() * 5) + 1;
        }
        
        // Initialize with current data
        this.updateTabContent(this.currentTab);
    }
    
    openAIChat() {
        const modal = document.getElementById('ai-chat-modal');
        if (modal) {
            modal.classList.remove('hidden');
            this.initializeAIChat();
        }
    }
    
    closeAIChat() {
        const modal = document.getElementById('ai-chat-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    initializeAIChat() {
        const chatMessages = document.getElementById('chat-messages');
        if (chatMessages) {
            // Clear previous messages except the welcome message
            const messages = chatMessages.querySelectorAll('.message');
            messages.forEach((message, index) => {
                if (index > 0) {
                    message.remove();
                }
            });
        }
        
        // Focus on input
        const chatInput = document.getElementById('chat-input');
        if (chatInput) {
            chatInput.focus();
        }
    }
    
    sendMessage() {
        const chatInput = document.getElementById('chat-input');
        const chatMessages = document.getElementById('chat-messages');
        
        if (!chatInput || !chatMessages) return;
        
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        this.addChatMessage(message, 'user');
        
        // Clear input
        chatInput.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const response = this.generateAIResponse(message);
            this.addChatMessage(response, 'ai');
        }, 1000);
    }
    
    addChatMessage(message, type) {
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = type === 'ai' ? '🤖' : '👤';
        
        const content = document.createElement('div');
        content.className = 'message-content';
        
        const paragraph = document.createElement('p');
        paragraph.textContent = message;
        content.appendChild(paragraph);
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    generateAIResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        // Keyword-based response selection
        if (lowerMessage.includes('stress') || lowerMessage.includes('worried') || lowerMessage.includes('anxious')) {
            return this.getRandomResponse(this.sampleData.aiResponses.stress);
        } else if (lowerMessage.includes('study') || lowerMessage.includes('exam') || lowerMessage.includes('learn')) {
            return this.getRandomResponse(this.sampleData.aiResponses.study);
        } else if (lowerMessage.includes('health') || lowerMessage.includes('sick') || lowerMessage.includes('medicine')) {
            return this.getRandomResponse(this.sampleData.aiResponses.health);
        } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('help')) {
            return this.getRandomResponse(this.sampleData.aiResponses.general);
        } else {
            // Context-aware responses
            const responses = [
                "That's a great question! Can you tell me more about what's bothering you? I'm here to help with stress, studies, or health concerns. 🌟",
                "I understand. Remember, it's normal to feel overwhelmed sometimes. Would you like some breathing exercises or study tips? 💙",
                "Your wellbeing is important to me. Whether it's about managing stress, staying healthy, or study techniques, I'm here to support you. 🤗",
                "Let's work through this together. What specific area would you like help with - stress management, health advice, or study strategies? 📚"
            ];
            return this.getRandomResponse(responses);
        }
    }
    
    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    openFirstAidGuide() {
        const modal = document.getElementById('first-aid-modal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }
    
    closeFirstAidGuide() {
        const modal = document.getElementById('first-aid-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    // Fixed voice command recognition
    startVoiceCommand() {
        if (!this.voiceEnabled) {
            this.showNotification('Voice navigation is disabled. Enable it in settings.', 'warning');
            return;
        }
        
        // Show listening notification
        this.showNotification('🎤 Listening... Say "LearnSphere", "FarmRise", "Health", or "Profile"');
        
        // Simulate voice command recognition with improved accuracy
        setTimeout(() => {
            // Simulate different voice commands with proper targeting
            const commandSets = [
                { command: 'learnsphere', target: 'learnsphere' },
                { command: 'farmrise', target: 'farmrise' },
                { command: 'health', target: 'health' },
                { command: 'profile', target: 'profile' }
            ];
            
            const randomCommand = commandSets[Math.floor(Math.random() * commandSets.length)];
            
            this.showNotification(`Voice command recognized: "${randomCommand.command}" 🎯`);
            
            // Navigate to the correct tab with a slight delay
            setTimeout(() => {
                this.switchTab(randomCommand.target);
            }, 500);
        }, 2000);
    }
    
    // Enhanced voice command processing (for future real voice recognition)
    processVoiceCommand(transcript) {
        const lowerTranscript = transcript.toLowerCase().trim();
        
        // Check each voice command mapping
        for (const [tabId, commands] of Object.entries(this.voiceCommands)) {
            if (commands.some(cmd => lowerTranscript.includes(cmd))) {
                this.showNotification(`Voice command recognized: Going to ${tabId} 🎯`);
                setTimeout(() => {
                    this.switchTab(tabId);
                }, 500);
                return;
            }
        }
        
        // If no command matched
        this.showNotification('Voice command not recognized. Try saying "LearnSphere", "FarmRise", "Health", or "Profile"', 'warning');
    }
    
    simulateFeatureLoad(featureName) {
        // Simulate feature loading
        setTimeout(() => {
            const messages = {
                'Digital Classroom': 'Opening virtual classroom... Connect with teachers and classmates! 👩‍🏫',
                'AI Study Assistant': 'AI tutor is ready! Ask me anything about your subjects. 🤖',
                'Progress Tracking': 'Loading your learning analytics... You\'re doing great! 📊',
                'Career Guidance': 'Exploring career paths... Your future looks bright! 🎯',
                'Weather Monitoring': 'Current weather: 28°C, Partly Cloudy. Rain expected tomorrow. ⛅',
                'AI Crop Detection': 'Camera ready for crop analysis. Point at any plant for disease detection! 📷',
                'Irrigation Scheduler': 'Smart irrigation: Next watering scheduled for tomorrow 6 AM. 💧',
                'Market Prices': 'Live market data updated! Wheat prices trending up +5%. 📈',
                'Health Monitoring': 'Vaccination reminder: Deworming due in 3 days for flock. 📊',
                'Feed Management': 'Feed stock analysis: 5 days remaining. Reorder recommendation sent. 🌾',
                'Expense Tracking': 'Monthly profit calculated: ₹8,500. Great performance! 💰',
                'Expert Consultation': 'Connecting to Dr. Anil Kumar... Consultation available now. 👨‍⚕️',
                'Symptom Checker': 'AI health assessment started. Please describe your symptoms. 🩺',
                'Medicine Reminders': 'Next medication due: Morning insulin at 7 AM. 💊',
                'Telemedicine': 'Video consultation portal opened. Dr. Preet Kaur available. 📹',
                'Health Insurance': 'Ayushman Bharat coverage: ₹5,00,000 available. Claims processed. 🏥'
            };
            
            const message = messages[featureName] || `${featureName} feature loaded successfully! ✨`;
            this.showNotification(message, 'success');
        }, 1000);
    }
    
    // Enhanced dark mode toggle with immediate visual feedback
    toggleDarkMode(enabled) {
        this.darkMode = enabled;
        
        if (enabled) {
            // Apply dark mode immediately
            document.body.setAttribute('data-color-scheme', 'dark');
            document.documentElement.setAttribute('data-color-scheme', 'dark');
            
            // Force immediate style recalculation
            document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
            
            this.showNotification('🌙 Dark mode enabled - Interface switched to dark theme', 'success');
        } else {
            // Apply light mode immediately
            document.body.setAttribute('data-color-scheme', 'light');
            document.documentElement.setAttribute('data-color-scheme', 'light');
            
            // Force immediate style recalculation
            document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
            
            this.showNotification('☀️ Light mode enabled - Interface switched to light theme', 'success');
        }
        
        // Force browser to recalculate styles
        setTimeout(() => {
            document.body.offsetHeight; // Trigger reflow
        }, 50);
        
        this.saveSettings();
    }
    
    toggleVoice(enabled) {
        this.voiceEnabled = enabled;
        const voiceBtn = document.getElementById('voice-btn');
        
        if (voiceBtn) {
            if (enabled) {
                voiceBtn.style.display = 'flex';
                this.showNotification('Voice navigation enabled 🎤', 'success');
            } else {
                voiceBtn.style.display = 'none';
                this.showNotification('Voice navigation disabled 🔇', 'info');
            }
        }
        
        this.saveSettings();
    }
    
    toggleOfflineMode(enabled) {
        this.offlineMode = enabled;
        
        if (enabled) {
            this.showNotification('Offline mode enabled - Data will be cached locally 📱', 'success');
        } else {
            this.showNotification('Online mode enabled - Real-time data sync active 🌐', 'success');
        }
        
        this.saveSettings();
    }
    
    updateConnectivity(isOnline) {
        this.isOnline = isOnline;
        const connectionDot = document.querySelector('.connection-dot');
        const statusBtn = document.getElementById('connectivity-status');
        
        if (connectionDot) {
            if (isOnline) {
                connectionDot.classList.add('online');
                if (statusBtn) statusBtn.title = 'Connected';
            } else {
                connectionDot.classList.remove('online');
                if (statusBtn) statusBtn.title = 'Offline';
            }
        }
        
        if (!isOnline && !this.offlineMode) {
            this.showNotification('Internet connection lost. Some features may be limited. 📶', 'warning');
        } else if (isOnline && this.offlineMode === false) {
            this.showNotification('Internet connection restored. All features available. ✅', 'success');
        }
    }
    
    checkConnectivity() {
        this.isOnline = navigator.onLine;
        this.updateConnectivity(this.isOnline);
    }
    
    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        const notificationMessage = document.getElementById('notification-message');
        const notificationIcon = document.getElementById('notification-icon');
        
        if (notification && notificationMessage && notificationIcon) {
            // Set icon based on type
            const icons = {
                info: 'ℹ️',
                success: '✅',
                warning: '⚠️',
                error: '❌'
            };
            
            notificationIcon.textContent = icons[type] || icons.info;
            notificationMessage.textContent = message;
            
            notification.classList.remove('hidden');
            
            // Auto-hide after 4 seconds
            setTimeout(() => {
                this.hideNotification();
            }, 4000);
        }
    }
    
    hideNotification() {
        const notification = document.getElementById('notification');
        if (notification) {
            notification.classList.add('hidden');
        }
    }
    
    saveSettings() {
        const settings = {
            darkMode: this.darkMode,
            voiceEnabled: this.voiceEnabled,
            offlineMode: this.offlineMode
        };
        
        try {
            localStorage.setItem('ruralRiseSettings', JSON.stringify(settings));
        } catch (error) {
            console.log('Settings could not be saved:', error);
        }
    }
    
    loadSettings() {
        try {
            const savedSettings = localStorage.getItem('ruralRiseSettings');
            if (savedSettings) {
                const settings = JSON.parse(savedSettings);
                
                // Apply saved settings
                if (settings.darkMode) {
                    this.toggleDarkMode(true);
                    const darkModeToggle = document.getElementById('dark-mode-toggle');
                    if (darkModeToggle) darkModeToggle.checked = true;
                }
                
                if (settings.voiceEnabled !== undefined) {
                    this.toggleVoice(settings.voiceEnabled);
                    const voiceToggle = document.getElementById('voice-toggle');
                    if (voiceToggle) voiceToggle.checked = settings.voiceEnabled;
                }
                
                if (settings.offlineMode) {
                    this.toggleOfflineMode(true);
                    const offlineToggle = document.getElementById('offline-toggle');
                    if (offlineToggle) offlineToggle.checked = true;
                }
            }
        } catch (error) {
            console.log('Settings could not be loaded:', error);
        }
    }
    
    // Utility method to update dynamic content periodically
    startPeriodicUpdates() {
        // Update weather and market data every 30 seconds
        setInterval(() => {
            if (this.isOnline && this.currentTab === 'farmrise') {
                this.updateFarmData();
            }
        }, 30000);
        
        // Update learning progress every minute
        setInterval(() => {
            if (this.currentTab === 'learnsphere') {
                // Simulate small progress increments
                if (Math.random() > 0.7) {
                    this.userData.learningProgress = Math.min(100, this.userData.learningProgress + 1);
                    this.updateLearningProgress();
                }
            }
        }, 60000);
    }
    
    // Initialize wellness tips rotation
    startWellnessTips() {
        const wellnessTips = [
            "💧 Stay hydrated! Drink at least 8 glasses of water today.",
            "🧘‍♀️ Take a 5-minute breathing break. Your mind will thank you!",
            "📚 Remember: Study for 25 minutes, then take a 5-minute break.",
            "😴 Aim for 7-8 hours of sleep tonight for better learning tomorrow.",
            "🌱 Eat fresh fruits and vegetables - they boost brain power!",
            "🚶‍♀️ Take a short walk outside. Fresh air helps clear your mind.",
            "📱 Take breaks from screens to rest your eyes every hour.",
            "🎵 Listen to calming music when feeling stressed.",
            "💪 Do some light stretching exercises between study sessions.",
            "🌟 Celebrate small achievements - you're doing great!"
        ];
        
        let currentTipIndex = 0;
        
        // Show wellness tip every 5 minutes
        setInterval(() => {
            if (this.currentTab === 'health') {
                this.showNotification(wellnessTips[currentTipIndex], 'info');
                currentTipIndex = (currentTipIndex + 1) % wellnessTips.length;
            }
        }, 300000); // 5 minutes
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing Rural Rise Ecosystem...');
    
    window.ruralRiseApp = new RuralRiseApp();
    
    // Start additional features
    setTimeout(() => {
        window.ruralRiseApp.startPeriodicUpdates();
        window.ruralRiseApp.startWellnessTips();
    }, 3000);
    
    console.log('Rural Rise Ecosystem initialized successfully! 🌾');
});

// Handle page visibility changes for better performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('App moved to background');
    } else {
        console.log('App returned to foreground');
        if (window.ruralRiseApp) {
            window.ruralRiseApp.checkConnectivity();
            window.ruralRiseApp.updateDashboard();
        }
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Rural Rise App Error:', e);
    if (window.ruralRiseApp) {
        window.ruralRiseApp.showNotification('An error occurred. Please refresh the app.', 'error');
    }
});

// Service worker registration for offline functionality (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        console.log('Service Worker support available for offline features');
        // Service worker registration would go here for production
    });
}

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Rural Rise loaded in ${loadTime}ms`);
        }, 0);
    });
}