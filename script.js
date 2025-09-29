// Career Compass - Simplified Working Version
document.addEventListener('DOMContentLoaded', function() {
    // --- Login page logic ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const loginMessage = document.getElementById('login-message');

            // Simple validation
            if (email.includes('@') && password.length >= 3) {
                loginMessage.style.color = 'green';
                loginMessage.textContent = 'Login successful! Redirecting...';
                
                // Store login status
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('userEmail', email);
                
                // Redirect to dashboard
                setTimeout(function() {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                loginMessage.style.color = 'red';
                loginMessage.textContent = 'Please enter valid email and password (min 3 characters).';
            }
        });
    }

    // --- Dashboard page logic ---
    const dashboardBody = document.querySelector('.dashboard-body');
    if (dashboardBody) {
        // Check if user is logged in
        const isLoggedIn = sessionStorage.getItem('isLoggedIn');
        if (isLoggedIn !== 'true') {
            window.location.href = 'login.html';
            return;
        }

        // Initialize dashboard features
        initDashboard();
    }
});

// Initialize Dashboard Features
function initDashboard() {
    console.log('Dashboard loaded successfully!');
    
    // Initialize logout
    initLogout();
    
    // Initialize AI Robot
    initSimpleAIRobot();
    
    // Initialize basic content
    initBasicContent();
    
    // Initialize chatbot
    initSimpleChatbot();
}

// Simple Logout Function
function initLogout() {
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            sessionStorage.removeItem('isLoggedIn');
            sessionStorage.removeItem('userEmail');
            window.location.href = 'login.html';
        });
    }
}

// Simple AI Robot with Voice
function initSimpleAIRobot() {
    console.log('Initializing AI Robot...');
    
    const robotContainer = document.querySelector('.robot-container');
    if (!robotContainer) return;
    
    // Add voice command button
    const voiceBtn = document.createElement('button');
    voiceBtn.className = 'login-button';
    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Voice Commands';
    voiceBtn.style.marginTop = '10px';
    
    // Add to robot controls
    const robotControls = document.querySelector('.robot-controls');
    if (robotControls) {
        robotControls.appendChild(voiceBtn);
    }
    
    // Auto greeting
    setTimeout(speakGreeting, 1500);
    
    // Voice command functionality
    voiceBtn.addEventListener('click', function() {
        startVoiceRecognition();
    });
}

// Voice Greeting
function speakGreeting() {
    if (!('speechSynthesis' in window)) return;
    
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) {
        greeting = "Good morning! Welcome to Career Compass. I'm your AI assistant. How can I help you today?";
    } else if (hour < 18) {
        greeting = "Good afternoon! Welcome to Career Compass. Ready to explore career opportunities?";
    } else {
        greeting = "Good evening! Welcome to Career Compass. Let me help you discover your career path!";
    }
    
    // Update robot message
    const robotMessage = document.getElementById('robotMessage');
    if (robotMessage) {
        robotMessage.textContent = greeting;
    }
    
    // Speak the greeting
    const utterance = new SpeechSynthesisUtterance(greeting);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
}

// Voice Recognition
function startVoiceRecognition() {
    if (!('webkitSpeechRecognition' in window)) {
        alert('Voice recognition not supported in this browser. Please use Chrome.');
        return;
    }
    
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    // Show listening indicator
    const robotMessage = document.getElementById('robotMessage');
    if (robotMessage) {
        robotMessage.textContent = "🎤 Listening... Speak now";
    }
    
    recognition.onresult = function(event) {
        const command = event.results[0][0].transcript;
        handleVoiceCommand(command);
    };
    
    recognition.onerror = function(event) {
        console.error('Speech recognition error:', event.error);
        if (robotMessage) {
            robotMessage.textContent = "Sorry, I didn't catch that. Please try again.";
        }
    };
    
    recognition.onend = function() {
        // Reset message after listening ends
        setTimeout(() => {
            if (robotMessage) {
                robotMessage.textContent = "Hello! Click Voice Commands to ask me questions.";
            }
        }, 3000);
    };
    
    recognition.start();
}

// Handle Voice Commands
function handleVoiceCommand(command) {
    console.log('Voice command:', command);
    const lowerCommand = command.toLowerCase();
    
    // Update robot message
    const robotMessage = document.getElementById('robotMessage');
    if (robotMessage) {
        robotMessage.textContent = `You said: "${command}"`;
    }
    
    // Process command
    let response = "";
    let action = null;
    
    if (lowerCommand.includes('course after 12th') || lowerCommand.includes('best course')) {
        response = "After 12th, you can choose Engineering, Medical, Commerce, or Arts fields. Engineering includes Computer Science and AI. Medical includes MBBS and Nursing. Commerce includes CA and B.Com. Arts includes Design and Psychology.";
        action = 'trending-courses';
    }
    else if (lowerCommand.includes('engineering') || lowerCommand.includes('b.tech')) {
        response = "Engineering is a great choice! Popular branches are Computer Science, Artificial Intelligence, Data Science, and Electronics. These have excellent job opportunities.";
        action = 'trending-courses';
    }
    else if (lowerCommand.includes('medical') || lowerCommand.includes('doctor')) {
        response = "Medical field is very rewarding! You can pursue MBBS to become a doctor, BDS for dentistry, or Nursing. These require dedication but offer great career stability.";
        action = 'career-mapping';
    }
    else if (lowerCommand.includes('commerce') || lowerCommand.includes('ca')) {
        response = "Commerce offers business careers! You can become a Chartered Accountant, Company Secretary, or pursue B.Com and MBA. These have good financial prospects.";
        action = 'career-mapping';
    }
    else if (lowerCommand.includes('college') || lowerCommand.includes('admission')) {
        response = "Let me show you nearby colleges with their courses and facilities. You can find government colleges with various programs.";
        action = 'colleges';
    }
    else if (lowerCommand.includes('career') || lowerCommand.includes('guidance')) {
        response = "I can help you choose the right career! Take our aptitude quiz to discover your strengths and interests, then explore suitable career paths.";
        action = 'aptitude-quiz';
    }
    else {
        response = "I can help you with course selection, career guidance, college search, and more. Try asking about courses after 12th, engineering, medical, or commerce fields.";
    }
    
    // Speak response
    speakResponse(response);
    
    // Update robot message
    setTimeout(() => {
        if (robotMessage) {
            robotMessage.textContent = response;
        }
    }, 1000);
    
    // Navigate if action specified
    if (action) {
        setTimeout(() => {
            navigateToSection(action);
        }, 2000);
    }
}

// Speak Response
function speakResponse(text) {
    if (!('speechSynthesis' in window)) return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
}

// Navigate to Section
function navigateToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Highlight section
        section.style.transition = 'all 0.5s';
        section.style.boxShadow = '0 0 20px rgba(74, 68, 255, 0.5)';
        
        setTimeout(() => {
            section.style.boxShadow = '';
        }, 2000);
    }
}

// Initialize Basic Content
function initBasicContent() {
    // Initialize recommendations
    initRecommendations();
    
    // Initialize aptitude quiz
    initAptitudeQuiz();
    
    // Initialize career paths
    initCareerPaths();
    
    // Initialize colleges
    initColleges();
    
    // Initialize timeline
    initTimeline();
}

// Basic Recommendations
function initRecommendations() {
    const container = document.getElementById('recommendation-cards');
    if (!container) return;
    
    const recommendations = [
        { type: 'Course', name: 'B.Sc. Computer Science', info: 'Great for technology careers' },
        { type: 'College', name: 'Andhra Loyola College', info: 'Highly rated nearby college' },
        { type: 'Career', name: 'Data Analyst', info: 'High growth career path' },
        { type: 'Material', name: 'Python Programming', info: 'Essential skill for IT jobs' }
    ];
    
    container.innerHTML = '';
    recommendations.forEach(rec => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${rec.type} Suggestion</h3>
            <p>${rec.name}</p>
            <small>${rec.info}</small>
        `;
        container.appendChild(card);
    });
}

// Basic Aptitude Quiz
function initAptitudeQuiz() {
    const container = document.getElementById('aptitude-results');
    if (!container) return;
    
    container.innerHTML = `
        <div class="card">
            <h3>Discover Your Career Path!</h3>
            <p>Take our quick quiz to find your ideal stream.</p>
            <button class="login-button" onclick="startQuiz()">Start Quiz</button>
        </div>
    `;
}

function startQuiz() {
    const container = document.getElementById('aptitude-results');
    container.innerHTML = `
        <div class="card">
            <h3>Question 1: Which interests you most?</h3>
            <div class="quiz-options">
                <button class="quiz-option-btn login-button" onclick="showQuizResult('tech')">Technology & Computers</button>
                <button class="quiz-option-btn login-button" onclick="showQuizResult('medical')">Healthcare & Biology</button>
                <button class="quiz-option-btn login-button" onclick="showQuizResult('commerce')">Business & Finance</button>
            </div>
        </div>
    `;
}

function showQuizResult(stream) {
    let result = {};
    if (stream === 'tech') {
        result = { stream: 'Science Stream', careers: 'Engineering, IT, Research' };
    } else if (stream === 'medical') {
        result = { stream: 'Medical Stream', careers: 'Doctor, Nurse, Pharmacist' };
    } else {
        result = { stream: 'Commerce Stream', careers: 'CA, Business, Finance' };
    }
    
    const container = document.getElementById('aptitude-results');
    container.innerHTML = `
        <div class="card">
            <h3>Your Suggested Stream: ${result.stream}</h3>
            <p><strong>Career Options:</strong> ${result.careers}</p>
            <button class="login-button" onclick="initAptitudeQuiz()">Restart Quiz</button>
        </div>
    `;
}

// Basic Career Paths
function initCareerPaths() {
    const container = document.getElementById('career-paths');
    if (!container) return;
    
    const careers = [
        { course: 'B.Sc. Computer Science', jobs: 'Software Developer, Data Analyst' },
        { course: 'B.Com (Hons)', jobs: 'Chartered Accountant, Bank Manager' },
        { course: 'B.A. Psychology', jobs: 'Psychologist, Counselor' }
    ];
    
    container.innerHTML = '';
    careers.forEach(career => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${career.course}</h3>
            <p><strong>Career Options:</strong> ${career.jobs}</p>
            <button class="login-button" style="margin-top:10px;">Explore Path</button>
        `;
        container.appendChild(card);
    });
}

// Basic Colleges
function initColleges() {
    const container = document.getElementById('collegeList');
    if (!container) return;
    
    const colleges = [
        { name: 'Andhra Loyola College', location: 'Vijayawada', rating: '5/5' },
        { name: 'PB Siddhartha College', location: 'Vijayawada', rating: '4.5/5' },
        { name: 'SRM University', location: 'Guntur', rating: '5/5' }
    ];
    
    container.innerHTML = '';
    colleges.forEach(college => {
        const card = document.createElement('div');
        card.className = 'card college-card';
        card.innerHTML = `
            <h3>${college.name}</h3>
            <p><strong>Location:</strong> ${college.location}</p>
            <p><strong>Rating:</strong> ${college.rating}</p>
            <p><strong>Programs:</strong> B.A., B.Sc., B.Com.</p>
        `;
        container.appendChild(card);
    });
}

// Basic Timeline
function initTimeline() {
    const container = document.getElementById('timeline-list');
    if (!container) return;
    
    const events = [
        { date: 'Oct 25, 2025', title: 'Admissions Open', description: 'College admissions start' },
        { date: 'Nov 10, 2025', title: 'Scholarship Deadline', description: 'Last date for scholarships' },
        { date: 'Nov 30, 2025', title: 'Entrance Test', description: 'Common entrance exam' }
    ];
    
    container.innerHTML = '';
    events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'card timeline-event';
        card.innerHTML = `
            <h4>${event.title}</h4>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
        `;
        container.appendChild(card);
    });
}

// Simple Chatbot
function initSimpleChatbot() {
    const chatbotIcon = document.getElementById('chatbot-icon');
    const chatbotWindow = document.getElementById('chatbot-window');
    const closeBtn = document.getElementById('close-chatbot-btn');
    const sendBtn = document.getElementById('chatbot-send-btn');
    const input = document.getElementById('chatbot-input');
    
    if (chatbotIcon && chatbotWindow) {
        chatbotIcon.addEventListener('click', function() {
            chatbotWindow.style.display = 'flex';
        });
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                chatbotWindow.style.display = 'none';
            });
        }
        
        if (sendBtn && input) {
            sendBtn.addEventListener('click', sendMessage);
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') sendMessage();
            });
        }
    }
}

function sendMessage() {
    const input = document.getElementById('chatbot-input');
    const messages = document.getElementById('chatbot-messages');
    
    if (!input || !messages) return;
    
    const message = input.value.trim();
    if (message === '') return;
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-message';
    userMsg.textContent = message;
    messages.appendChild(userMsg);
    
    // Clear input
    input.value = '';
    
    // Add bot response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'message bot-message';
        
        let response = "I can help you with career guidance, course selection, and college information. Try asking about specific courses or careers.";
        
        if (message.toLowerCase().includes('engineering')) {
            response = "Engineering offers great opportunities! Consider Computer Science, AI, or Data Science for high-growth careers.";
        } else if (message.toLowerCase().includes('medical')) {
            response = "Medical field requires dedication but is very rewarding. MBBS, Nursing, and Pharmacy are popular choices.";
        } else if (message.toLowerCase().includes('commerce')) {
            response = "Commerce leads to business careers like Chartered Accountancy, Banking, and Business Management.";
        }
        
        botMsg.textContent = response;
        messages.appendChild(botMsg);
        
        // Scroll to bottom
        messages.scrollTop = messages.scrollHeight;
    }, 500);
}