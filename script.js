// ============================================
// EDUSMART - Complete JavaScript Functionality
// ============================================

// ============================================
// 1. THEME TOGGLE & DARK MODE
// ============================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Initialize theme from localStorage
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    initializePlanner();
    
    // Login page form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('studentName').value.trim();
            const phone = document.getElementById('phoneNumber').value.trim();
            const email = document.getElementById('email').value.trim();
            const phoneReg = /^[0-9]+$/;
            const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!name) { alert('Please enter your name'); return; }
            if (!phoneReg.test(phone)) { alert('Enter a valid phone number'); return; }
            if (!emailReg.test(email)) { alert('Enter a valid email'); return; }
            localStorage.setItem('studentName', name);
            window.location.href = 'dashboard.html';
        });
    }

    // Dashboard welcome
    const welcomeEl = document.getElementById('studentWelcome');
    if (welcomeEl) {
        const stored = localStorage.getItem('studentName') || 'Student';
        welcomeEl.textContent = stored;
    }

    // Initialize all animation libraries
    initializeAnimationLibraries();
});

themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    setTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
});

function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

// ============================================
// 2. NAVIGATION & SMOOTH SCROLLING
// ============================================
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

function scrollTo(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// 3. STUDY MATERIALS WORKFLOW
// ============================================
let materialsState = {
    standard: '',
    board: '',
    language: '',
    subject: ''
};

function selectStandard(standard) {
    materialsState.standard = standard;
    showMaterialsStep('stepBoard');
}

function selectBoard(board) {
    materialsState.board = board;
    showMaterialsStep('stepLanguage');
}

function selectLanguage(language) {
    materialsState.language = language;
    showMaterialsStep('stepSubject');
}

function selectSubject(subject) {
    materialsState.subject = subject;
    document.getElementById('subjectTitle').textContent = `${subject} - ${materialsState.standard}th Standard`;
    showMaterialsStep('stepView');
}

function viewSubject(subject) {
    selectSubject(subject);
}

function showMaterialsStep(stepId) {
    const steps = document.querySelectorAll('.materials-step');
    steps.forEach(step => step.style.display = 'none');
    document.getElementById(stepId).style.display = 'block';
}

function goBackMaterials(stepId) {
    showMaterialsStep(stepId);
}

// ============================================
// 4. TOOLS - MODALS MANAGEMENT
// ============================================
function openTool(toolName) {
    const modalId = `${toolName}Modal`;
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeTool() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// 5. POMODORO TIMER
// ============================================
let timerState = {
    minutes: 25,
    seconds: 0,
    isRunning: false,
    isBreak: false,
    intervalId: null
};

function startTimer() {
    const studyTime = parseInt(document.getElementById('studyTime').value) || 25;
    const breakTime = parseInt(document.getElementById('breakTime').value) || 5;
    
    if (!timerState.isRunning) {
        timerState.isRunning = true;
        document.getElementById('startBtn').style.display = 'none';
        document.getElementById('pauseBtn').style.display = 'block';
        
        timerState.intervalId = setInterval(() => {
            if (timerState.seconds === 0) {
                if (timerState.minutes === 0) {
                    // Timer finished
                    timerState.isBreak = !timerState.isBreak;
                    timerState.minutes = timerState.isBreak ? breakTime : studyTime;
                    
                    if (!timerState.isBreak) {
                        alert('Study session complete! Take a break! 🎉');
                    } else {
                        alert('Break over! Ready to study again? 💪');
                    }
                } else {
                    timerState.minutes--;
                    timerState.seconds = 59;
                }
            } else {
                timerState.seconds--;
            }
            
            updateTimerDisplay(studyTime, breakTime);
        }, 1000);
    }
}

function pauseTimer() {
    timerState.isRunning = false;
    clearInterval(timerState.intervalId);
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('pauseBtn').style.display = 'none';
}

function resetTimer() {
    clearInterval(timerState.intervalId);
    timerState.isRunning = false;
    timerState.minutes = parseInt(document.getElementById('studyTime').value) || 25;
    timerState.seconds = 0;
    document.getElementById('startBtn').style.display = 'block';
    document.getElementById('pauseBtn').style.display = 'none';
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const minutes = String(timerState.minutes).padStart(2, '0');
    const seconds = String(timerState.seconds).padStart(2, '0');
    document.getElementById('timerMinutes').textContent = minutes;
    document.getElementById('timerSeconds').textContent = seconds;
}

// ============================================
// 6. CALCULATOR
// ============================================
let calcDisplay = '';

function appendToCalc(value) {
    calcDisplay += value;
    document.getElementById('calcDisplay').value = calcDisplay;
}

function clearCalc() {
    calcDisplay = '';
    document.getElementById('calcDisplay').value = '';
}

function calculateResult() {
    try {
        calcDisplay = eval(calcDisplay).toString();
        document.getElementById('calcDisplay').value = calcDisplay;
    } catch (error) {
        alert('Invalid calculation');
        clearCalc();
    }
}

// ============================================
// 7. NOTES CREATOR
// ============================================
let notesList = JSON.parse(localStorage.getItem('studyNotes')) || [];

function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    
    if (!title || !content) {
        alert('Please enter both title and content');
        return;
    }
    
    const note = {
        id: Date.now(),
        title: title,
        content: content,
        date: new Date().toLocaleString()
    };
    
    notesList.push(note);
    localStorage.setItem('studyNotes', JSON.stringify(notesList));
    clearNote();
    displayNotes();
    alert('Note saved successfully! ✅');
}

function clearNote() {
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
}

function deleteNote(noteId) {
    notesList = notesList.filter(note => note.id !== noteId);
    localStorage.setItem('studyNotes', JSON.stringify(notesList));
    displayNotes();
}

function displayNotes() {
    const notesList_container = document.getElementById('notesList');
    notesList_container.innerHTML = '';
    
    notesList.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note-item';
        noteElement.innerHTML = `
            <h4>${note.title}</h4>
            <p>${note.content.substring(0, 100)}...</p>
            <small>${note.date}</small>
            <button onclick="deleteNote(${note.id})" class="btn-link">Delete</button>
        `;
        notesList_container.appendChild(noteElement);
    });
}

// Display notes when opening modal
const notesModal = document.getElementById('notesModal');
const originalNotesDisplay = notesModal?.style.display;
if (notesModal) {
    const observer = new MutationObserver(() => {
        if (notesModal.style.display === 'block') {
            displayNotes();
        }
    });
    observer.observe(notesModal, { attributes: true });
}

// ============================================
// 8. FLASHCARD GENERATOR
// ============================================
let flashcards = JSON.parse(localStorage.getItem('flashcards')) || [];
let currentFlashcardIndex = 0;

function addFlashcard() {
    const question = document.getElementById('flashcardQuestion').value.trim();
    const answer = document.getElementById('flashcardAnswer').value.trim();
    
    if (!question || !answer) {
        alert('Please enter both question and answer');
        return;
    }
    
    const flashcard = {
        id: Date.now(),
        question: question,
        answer: answer
    };
    
    flashcards.push(flashcard);
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
    document.getElementById('flashcardQuestion').value = '';
    document.getElementById('flashcardAnswer').value = '';
    displayFlashcards();
}

function displayFlashcards() {
    const list = document.getElementById('flashcardsList');
    list.innerHTML = '';
    
    flashcards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'flashcard-preview';
        cardElement.innerHTML = `
            <span style="cursor: pointer;" onclick="reviewFlashcards(${index})">
                ${card.question}
            </span>
            <button onclick="deleteFlashcard(${card.id})" style="
                position: absolute;
                top: 5px;
                right: 5px;
                background: #ff6b6b;
                border: none;
                color: white;
                padding: 2px 6px;
                border-radius: 3px;
                cursor: pointer;
            ">✕</button>
        `;
        cardElement.style.position = 'relative';
        list.appendChild(cardElement);
    });
}

function deleteFlashcard(cardId) {
    flashcards = flashcards.filter(card => card.id !== cardId);
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
    displayFlashcards();
}

function reviewFlashcards(index) {
    currentFlashcardIndex = index;
    document.getElementById('flashcardsList').style.display = 'none';
    document.getElementById('flashcardReview').style.display = 'block';
    showFlashcard();
}

function showFlashcard() {
    if (flashcards.length === 0) return;
    
    const card = flashcards[currentFlashcardIndex];
    const display = document.getElementById('cardText');
    const isShowing = display.textContent === card.question;
    
    display.textContent = isShowing ? card.answer : card.question;
    document.getElementById('cardCounter').textContent = `${currentFlashcardIndex + 1}/${flashcards.length}`;
}

function nextFlashcard() {
    if (currentFlashcardIndex < flashcards.length - 1) {
        currentFlashcardIndex++;
        document.getElementById('cardText').textContent = flashcards[currentFlashcardIndex].question;
        showFlashcard();
    }
}

function previousFlashcard() {
    if (currentFlashcardIndex > 0) {
        currentFlashcardIndex--;
        document.getElementById('cardText').textContent = flashcards[currentFlashcardIndex].question;
        showFlashcard();
    }
}

// ============================================
// 9. SUMMARY GENERATOR
// ============================================
function generateSummary() {
    const input = document.getElementById('summaryInput').value.trim();
    
    if (!input) {
        alert('Please paste some text to summarize');
        return;
    }
    
    // Simple summarization algorithm
    const sentences = input.match(/[^.!?]+[.!?]+/g) || [];
    const summary = sentences.slice(0, Math.ceil(sentences.length / 2)).join('').trim();
    
    const output = document.getElementById('summaryOutput');
    document.getElementById('summaryText').innerHTML = `
        <strong>Key Points:</strong><br>
        ${summary || 'No meaningful summary could be extracted.'}<br><br>
        <strong>Summary Length:</strong> ${summary.length} characters<br>
        <strong>Original Length:</strong> ${input.length} characters<br>
        <strong>Reduction:</strong> ${Math.round((1 - summary.length / input.length) * 100)}%
    `;
    output.style.display = 'block';
}

// ============================================
// 10. STUDY PLANNER - CALENDAR & SCHEDULE
// ============================================
let currentDate = new Date();
let scheduleData = JSON.parse(localStorage.getItem('studySchedule')) || {};

function initializePlanner() {
    generateCalendar();
    loadTodaySchedule();
}

function generateCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const monthYear = document.getElementById('monthYear');
    monthYear.textContent = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    const calendarElement = document.getElementById('calendar');
    calendarElement.innerHTML = '';
    
    // Add day labels
    const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayLabels.forEach(day => {
        const label = document.createElement('div');
        label.textContent = day;
        label.style.fontWeight = 'bold';
        label.style.textAlign = 'center';
        calendarElement.appendChild(label);
    });
    
    // Add empty cells
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarElement.appendChild(document.createElement('div'));
    }
    
    // Add days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const today = new Date();
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayElement.classList.add('today');
        }
        
        dayElement.addEventListener('click', () => {
            currentDate.setDate(day);
            loadTodaySchedule();
            generateCalendar();
        });
        
        calendarElement.appendChild(dayElement);
    }
}

function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    generateCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    generateCalendar();
}

function loadTodaySchedule() {
    const dateKey = currentDate.toISOString().split('T')[0];
    const tasks = scheduleData[dateKey] || [];
    
    const scheduleList = document.getElementById('scheduleList');
    scheduleList.innerHTML = '';
    
    if (tasks.length === 0) {
        scheduleList.innerHTML = '<p style="text-align: center; color: #999;">No tasks scheduled for today</p>';
        return;
    }
    
    tasks.forEach((task, index) => {
        const taskElement = document.createElement('div');
        taskElement.className = 'schedule-item';
        taskElement.innerHTML = `
            <div class="schedule-item-info">
                <h4>${task.subject}</h4>
                <p><i class="fas fa-clock"></i> ${task.time} - ${(parseInt(task.time.split(':')[0]) + task.hours)}:${task.time.split(':')[1]}</p>
                <p><i class="fas fa-hourglass"></i> ${task.hours} hours</p>
            </div>
            <button onclick="deleteTask('${dateKey}', ${index})" style="
                background: #ff6b6b;
                border: none;
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 5px;
                cursor: pointer;
            ">Delete</button>
        `;
        scheduleList.appendChild(taskElement);
    });
}

function openAddSchedule() {
    document.getElementById('scheduleModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeScheduleModal() {
    document.getElementById('scheduleModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function addScheduleTask() {
    const subject = document.getElementById('taskSubject').value.trim();
    const hours = parseFloat(document.getElementById('taskHours').value);
    const time = document.getElementById('taskTime').value;
    
    if (!subject || !hours || !time) {
        alert('Please fill all fields');
        return;
    }
    
    const dateKey = currentDate.toISOString().split('T')[0];
    
    if (!scheduleData[dateKey]) {
        scheduleData[dateKey] = [];
    }
    
    scheduleData[dateKey].push({ subject, hours, time });
    localStorage.setItem('studySchedule', JSON.stringify(scheduleData));
    
    closeScheduleModal();
    document.getElementById('taskSubject').value = '';
    document.getElementById('taskHours').value = '';
    document.getElementById('taskTime').value = '';
    loadTodaySchedule();
    alert('Task added successfully! ✅');
}

function deleteTask(dateKey, taskIndex) {
    scheduleData[dateKey].splice(taskIndex, 1);
    if (scheduleData[dateKey].length === 0) {
        delete scheduleData[dateKey];
    }
    localStorage.setItem('studySchedule', JSON.stringify(scheduleData));
    loadTodaySchedule();
}

// ============================================
// 11. COMMUNITY FEATURES
// ============================================
let posts = JSON.parse(localStorage.getItem('communityPosts')) || [];

function openPostCreator() {
    // This can be expanded to open a modal for creating new posts
    const content = prompt('Share your question or resource:');
    if (content && content.trim()) {
        createPost(content.trim());
    }
}

function createPost(content) {
    const post = {
        id: Date.now(),
        author: 'You',
        content: content,
        timestamp: new Date().toLocaleString(),
        likes: 0,
        comments: []
    };
    
    posts.unshift(post);
    localStorage.setItem('communityPosts', JSON.stringify(posts));
    loadPosts();
    alert('Post created successfully! ✅');
}

function loadPosts() {
    const feedElement = document.getElementById('postsFeed');
    feedElement.innerHTML = '';
    
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post glass';
        postElement.innerHTML = `
            <div class="post-header">
                <div class="post-user">
                    <img src="https://via.placeholder.com/40" alt="Avatar" class="avatar">
                    <div class="user-info">
                        <h4>${post.author}</h4>
                        <span class="timestamp">${post.timestamp}</span>
                    </div>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content}</p>
            </div>
            <div class="post-actions">
                <button class="action-btn" onclick="likePost(${post.id})">
                    <i class="fas fa-thumbs-up"></i> <span>${post.likes}</span>
                </button>
                <button class="action-btn" onclick="commentOnPost(${post.id})">
                    <i class="fas fa-comment"></i> <span>${post.comments.length}</span>
                </button>
                <button class="action-btn">
                    <i class="fas fa-share"></i> Share
                </button>
            </div>
        `;
        feedElement.appendChild(postElement);
    });
}

function likePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        localStorage.setItem('communityPosts', JSON.stringify(posts));
        loadPosts();
    }
}

function commentOnPost(postId) {
    const comment = prompt('Add your comment:');
    if (comment && comment.trim()) {
        const post = posts.find(p => p.id === postId);
        if (post) {
            post.comments.push({
                author: 'User',
                content: comment.trim()
            });
            localStorage.setItem('communityPosts', JSON.stringify(posts));
            loadPosts();
        }
    }
}

// Load posts when page loads
window.addEventListener('DOMContentLoaded', () => {
    loadPosts();
});

// ============================================
// 12. AI CHATBOT
// ============================================
let chatMessages = [];

const chatbotResponses = {
    'doubt': 'I can help you with doubts! Tell me what topic you need help with and I\'ll try my best to explain it clearly.',
    'study': 'Great! I can help you with study strategies. Would you like tips on time management, note-taking, or exam preparation?',
    'timer': 'Try our Pomodoro Timer under the Tools section! It helps you study in focused 25-minute sessions with 5-minute breaks.',
    'courses': 'We have links to amazing platforms like Physics Wallah, Unacademy, BYJU\'S, and more under the Courses section!',
    'materials': 'You can find PDF study materials organized by standard, board, language, and subject in our Study Materials section.',
    'planner': 'Use our Study Planner to organize your daily schedule, track your progress, and set study reminders.',
    'hello': 'Hi there! 👋 How can I assist you with your studies today?',
    'help': 'I can help you with: Study tips, Finding resources, Explaining concepts, Using our tools, and much more!',
    'default': 'That\'s interesting! I\'m here to help with your studies. Try asking me about courses, study materials, or learning techniques!'
};

function toggleChatbot() {
    const chatbotWindow = document.querySelector('.chatbot-window');
    if (chatbotWindow.style.display === 'none' || chatbotWindow.style.display === '') {
        chatbotWindow.style.display = 'flex';
    } else {
        chatbotWindow.style.display = 'none';
    }
}

function closeChatbot() {
    document.querySelector('.chatbot-window').style.display = 'none';
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Get bot response
    setTimeout(() => {
        const response = getBotResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}-message`;
    messageElement.innerHTML = `<p>${text}</p>`;
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (message.includes(key)) {
            return response;
        }
    }
    
    return chatbotResponses.default;
}

// Handle Enter key in chat
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
});

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// ============================================
// 13. GAMES
// ============================================
function launchGame(gameName) {
    switch (gameName) {
        case 'mathQuiz':
            openGameModal('mathQuizModal');
            break;
        case 'sciencePuzzle':
        case 'periodicTable':
        case 'memory':
            alert(`🎮 ${gameName} - Coming Soon!\n\nThis game is under development. Stay tuned for an amazing learning gaming experience!`);
            break;
        default:
            alert('🎮 Game not found');
    }
}

function openGameModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeGameModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (modalId === 'mathQuizModal') {
        resetMathQuiz();
    }
}

// Math Quiz Challenge State & Logic
let mathQuizState = {
    score: 0,
    current: 0,
    total: 10,
    difficulty: 'easy',
    timer: 60,
    timerId: null,
    questionObj: null
};

function startMathQuiz() {
    mathQuizState.score = 0;
    mathQuizState.current = 0;
    mathQuizState.difficulty = document.getElementById('mathDifficulty').value;
    mathQuizState.total = 10;
    mathQuizState.timer = 60;

    document.getElementById('mathScore').textContent = 'Score: 0';
    document.getElementById('mathProgressBar').style.width = '0%';
    document.getElementById('mathQuizSetup').style.display = 'none';
    document.getElementById('mathQuizGame').classList.remove('hidden');
    document.getElementById('mathQuizResult').classList.add('hidden');

    updateMathTimer();
    mathQuizState.timerId = setInterval(updateMathTimer, 1000);
    nextMathQuestion();
}

function updateMathTimer() {
    const mins = Math.floor(mathQuizState.timer / 60);
    const secs = mathQuizState.timer % 60;
    document.getElementById('mathTime').textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    if (mathQuizState.timer <= 0) {
        clearInterval(mathQuizState.timerId);
        endMathQuiz();
    }
    mathQuizState.timer--;
}

function nextMathQuestion() {
    if (mathQuizState.current >= mathQuizState.total) {
        endMathQuiz();
        return;
    }
    mathQuizState.current++;
    const q = generateMathQuestion(mathQuizState.difficulty);
    mathQuizState.questionObj = q;

    document.getElementById('mathQuestion').textContent = q.question;
    const optionsContainer = document.getElementById('mathOptions');
    optionsContainer.innerHTML = '';

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => selectMathOption(opt, btn));
        optionsContainer.appendChild(btn);
    });

    const percent = ((mathQuizState.current - 1) / mathQuizState.total) * 100;
    document.getElementById('mathProgressBar').style.width = percent + '%';
}

function selectMathOption(choice, btn) {
    if (choice == mathQuizState.questionObj.answer) {
        mathQuizState.score += 10;
        playSound('correct');
        // feedback animation
        gsap.fromTo(btn, { scale: 1 }, { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 });
    } else {
        playSound('wrong');
        gsap.fromTo(btn, { x: 0 }, { x: -10, duration: 0.1, yoyo: true, repeat: 1 });
    }
    document.getElementById('mathScore').textContent = 'Score: ' + mathQuizState.score;
    nextMathQuestion();
}

function endMathQuiz() {
    clearInterval(mathQuizState.timerId);
    document.getElementById('mathQuizGame').classList.add('hidden');
    document.getElementById('mathQuizResult').classList.remove('hidden');
    document.getElementById('mathFinalScore').textContent = `Your score: ${mathQuizState.score}`;
    let perf = 'Novice';
    if (mathQuizState.score >= mathQuizState.total * 8) perf = 'Genius';
    else if (mathQuizState.score >= mathQuizState.total * 5) perf = 'Advanced';
    document.getElementById('mathPerformance').textContent = `Performance: ${perf}`;
}

function resetMathQuiz() {
    clearInterval(mathQuizState.timerId);
    document.getElementById('mathQuizSetup').style.display = 'block';
    document.getElementById('mathQuizGame').classList.add('hidden');
    document.getElementById('mathQuizResult').classList.add('hidden');
}

function generateMathQuestion(difficulty) {
    function rand(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    function shuffle(arr) {
        return arr.sort(() => Math.random() - 0.5);
    }

    let a, b, op;
    const opsEasy = ['+', '-', '*', '/'];
    const opsMed = ['+', '-', '*', '/', '%'];
    const opsHard = ['+', '-', '*', '/', '%', '^'];
    switch (difficulty) {
        case 'easy':
            a = rand(1, 10);
            b = rand(1, 10);
            op = opsEasy[rand(0, opsEasy.length - 1)];
            break;
        case 'medium':
            a = rand(1, 20);
            b = rand(1, 20);
            op = opsMed[rand(0, opsMed.length - 1)];
            break;
        case 'hard':
            a = rand(1, 50);
            b = rand(1, 50);
            op = opsHard[rand(0, opsHard.length - 1)];
            break;
        default:
            a = rand(1, 10);
            b = rand(1, 10);
            op = opsEasy[rand(0, opsEasy.length - 1)];
    }
    let answer;
    switch (op) {
        case '+': answer = a + b; break;
        case '-': answer = a - b; break;
        case '*': answer = a * b; break;
        case '/': answer = parseFloat((a / b).toFixed(2)); break;
        case '%': answer = a % b; break;
        case '^': answer = Math.pow(a, b); break;
    }
    const question = `${a} ${op} ${b} = ?`;
    const options = new Set();
    options.add(answer);
    while (options.size < 4) {
        let delta = rand(-10, 10);
        let val = typeof answer === 'number' ? answer + delta : delta;
        if (!options.has(val)) options.add(val);
    }
    return { question, options: shuffle(Array.from(options)), answer };
}

function playSound(type) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        if (type === 'correct') o.frequency.value = 440;
        else o.frequency.value = 220;
        o.start();
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
    } catch (e) {
        // audio context not supported
    }
}


// ============================================
// 14. UTILITY FUNCTIONS
// ============================================

// Load initial display of flashcards when modal opens
const flashcardsModal = document.getElementById('flashcardsModal');
if (flashcardsModal) {
    const flashcardsObserver = new MutationObserver(() => {
        if (flashcardsModal.style.display === 'block') {
            displayFlashcards();
        }
    });
    flashcardsObserver.observe(flashcardsModal, { attributes: true });
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ============================================
// 15. ANIMATION TRIGGERS
// ============================================

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInScale 0.6s ease-out forwards';
            sectionObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
});

// ============================================
// 16. LOCAL STORAGE HELPERS
// ============================================

function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone!')) {
        localStorage.clear();
        location.reload();
    }
}

// Export data (for backup)
function exportData() {
    const allData = {
        notes: JSON.parse(localStorage.getItem('studyNotes')) || [],
        flashcards: JSON.parse(localStorage.getItem('flashcards')) || [],
        schedule: JSON.parse(localStorage.getItem('studySchedule')) || [],
        posts: JSON.parse(localStorage.getItem('communityPosts')) || []
    };
    
    const dataStr = JSON.stringify(allData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `edusmart-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

// ============================================
// 17. RESPONSIVE MENU
// ============================================
const hamburgerBtn = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Close menu when link is clicked
if (navMenu) {
    navMenu.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
}

// ============================================
// 18. ANIMATION LIBRARIES INITIALIZATION
// ============================================

function initializeAnimationLibraries() {
    // 1. Initialize AOS (Animate On Scroll)
    initializeAOS();
    
    // 2. Initialize Swiper for Courses
    initializeSwiper();
    
    // 3. Initialize Particles.js for hero background
    initializeParticles();
    
    // 4. Initialize VanillaTilt for cards
    initializeVanillaTilt();
    
    // 5. Initialize GSAP animations
    initializeGSAP();
}

// ============================================
// AOS - Animate On Scroll
// ============================================
function initializeAOS() {
    AOS.init({
        duration: 1500, // slower animations
        easing: 'ease-in-out',
        once: false,
        mirror: true,
        offset: 100,
        delay: 0
    });
}

// ============================================
// Swiper - Course Carousel
// ============================================
function initializeSwiper() {
    const swiper = new Swiper('.coursesSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        effect: 'coverflow',
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 40,
            },
        },
    });
}

// ============================================
// Particles.js - Hero Background Animation
// ============================================
function initializeParticles() {
    const particlesContainer = document.getElementById('tsparticles');
    
    if (particlesContainer) {
        tsParticles.load('tsparticles', {
            background: {
                color: {
                    value: 'transparent',
                },
            },
            fpsLimit: 120,
            particles: {
                color: {
                    value: ['#667eea', '#764ba2', '#f5576c', '#f093fb'],
                },
                links: {
                    color: '#ffffff',
                    distance: 150,
                    enable: true,
                    opacity: 0.3,
                    width: 1,
                },
                collisions: {
                    enable: true,
                },
                move: {
                    angle: 90,
                    attract: {
                        rotate: {
                            x: 600,
                            y: 1200,
                        },
                    },
                    decay: 0.05,
                    direction: 'none',
                    enable: true,
                    outMode: 'out',
                    random: false,
                    speed: 3,
                    spin: {
                        acceleration: 0.05,
                        enable: true,
                    },
                    straight: false,
                    vibrate: false,
                },
                number: {
                    density: {
                        enable: true,
                        area: 800,
                    },
                    value: 80,
                },
                opacity: {
                    value: 0.5,
                },
                shape: {
                    type: 'circle',
                },
                size: {
                    value: { min: 1, max: 5 },
                },
            },
            detectRetina: true,
        });
    }
}

// ============================================
// VanillaTilt - 3D Card Effects
// ============================================
function initializeVanillaTilt() {
    const tiltElements = document.querySelectorAll('[data-tilt]');
    
    tiltElements.forEach(element => {
        VanillaTilt.init(element, {
            max: 25,
            scale: 1.05,
            speed: 400,
            transition: true
        });
    });
}

// ============================================
// GSAP - Advanced Animations
// ============================================
function initializeGSAP() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero Section Animation
    const heroTimeline = gsap.timeline();
    heroTimeline
        .from('.hero-title', {
            duration: 1.5, // slower entrance
            y: -50,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.hero-subtitle', {
            duration: 1.2,
            y: -30,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.7')
        .from('.hero-buttons', {
            duration: 1.2,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        }, '-=0.7');
    
    // Floating shapes animation
    const shapes = gsap.utils.toArray('.shape');
    shapes.forEach((shape, index) => {
        gsap.to(shape, {
            y: -20,
            duration: 4 + index * 0.7, // longer float cycles
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
    
    // Section stagger animation
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power2.out'
        });
    });
    
    // Card hover effect
    gsap.utils.toArray('.course-card, .tool-card, .game-card, .dash-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                y: -10,
                boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)',
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                y: 0,
                boxShadow: 'none',
                ease: 'power2.out'
            });
        });
    });
    
    // Button click animation
    gsap.utils.toArray('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            gsap.to(this, {
                duration: 0.2,
                scale: 0.95,
                ease: 'power2.inOut',
                onComplete: () => {
                    gsap.to(this, {
                        duration: 0.2,
                        scale: 1,
                        ease: 'power2.inOut'
                    });
                }
            });
        });
    });
}

// ============================================
// Re-initialize animations when navigating
// ============================================
window.addEventListener('scroll', () => {
    // Refresh AOS on scroll
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});

// Re-initialize VanillaTilt when modals open/close
const mutationObserver = new MutationObserver(() => {
    initializeVanillaTilt();
});

mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
});
