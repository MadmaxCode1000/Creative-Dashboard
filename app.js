// Creative Dashboard - Complete Application Logic with Fixed Login
class CreativeDashboard {
    constructor() {
        this.currentUser = null;
        this.currentTab = 'home';
        this.currentEditingItem = null;
        this.autoSaveTimer = null;
        this.scriptAutoSaveTimer = null;
        
        // Initialize data structure
        this.data = {
            users: {},
            currentUser: null
        };
        
        console.log('CreativeDashboard constructor called');
        this.init();
    }
    
    init() {
        console.log('Initializing app...');
        this.loadData();
        this.checkAuthStatus();
        this.setupEventListeners();
        console.log('App initialization complete');
    }
    
    // ==================== DATA MANAGEMENT ====================
    
    loadData() {
        const savedData = localStorage.getItem('creativeApp');
        if (savedData) {
            try {
                this.data = JSON.parse(savedData);
            } catch (e) {
                console.error('Error loading data:', e);
                this.initializeDefaultData();
            }
        } else {
            this.initializeDefaultData();
        }
    }
    
    saveData() {
        try {
            localStorage.setItem('creativeApp', JSON.stringify(this.data));
            this.showAutoSaveIndicator();
        } catch (e) {
            console.error('Error saving data:', e);
        }
    }
    
    initializeDefaultData() {
        this.data = {
            users: {},
            currentUser: null
        };
    }
    
    getUserData(username) {
        if (!this.data.users[username]) {
            this.data.users[username] = {
                username: username,
                password: '',
                profile: {
                    createdAt: new Date().toISOString(),
                    lastLogin: null
                },
                home_tab: {
                    tasks: [],
                    quick_notes: [],
                    finance: {
                        monthly_budget: 50000,
                        categories: [
                            { id: 1, name: 'Food & Dining', budget: 8000, spent: 0, transactions: [] },
                            { id: 2, name: 'Transportation', budget: 5000, spent: 0, transactions: [] },
                            { id: 3, name: 'Entertainment', budget: 3000, spent: 0, transactions: [] },
                            { id: 4, name: 'Health', budget: 2000, spent: 0, transactions: [] },
                            { id: 5, name: 'Creative Equipment', budget: 8000, spent: 0, transactions: [] },
                            { id: 6, name: 'Utilities', budget: 3000, spent: 0, transactions: [] }
                        ]
                    },
                    health: {
                        daily_steps: 0,
                        daily_goal: 10000,
                        water_intake: 0,
                        water_goal: 8,
                        sleep_hours: 0,
                        recommended_sleep: 8,
                        weight: 70,
                        weight_goal: 68,
                        weekly_stats: this.generateWeeklyStats(),
                        health_goals: [
                            { id: 1, goal: 'Reach 10,000 steps daily', target_date: '2025-10-01', progress: 0 },
                            { id: 2, goal: 'Drink 8 glasses of water daily', target_date: '2025-09-15', progress: 0 },
                            { id: 3, goal: 'Get 8 hours of sleep', target_date: '2025-09-30', progress: 0 }
                        ]
                    }
                },
                creative_tab: {
                    story_ideas: [],
                    scripts: [],
                    characters: [],
                    locations: [],
                    writing_stats: {
                        daily_goal: 500,
                        words_today: 0,
                        words_this_week: 0,
                        weekly_goal: 3500,
                        current_streak: 0,
                        longest_streak: 0,
                        total_words: 0,
                        projects_active: 0,
                        scripts_completed: 0,
                        writing_sessions: []
                    }
                },
                settings: {
                    theme: 'light',
                    notifications: true,
                    auto_save: true,
                    backup_frequency: 'daily',
                    writing_reminders: true,
                    writing_reminder_time: '19:00',
                    default_script_format: 'feature',
                    language: 'en',
                    currency: 'INR',
                    timezone: 'Asia/Kolkata'
                }
            };
        }
        return this.data.users[username];
    }
    
    generateWeeklyStats() {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        return days.map(day => ({
            day: day,
            steps: 0,
            water: 0,
            sleep: 0
        }));
    }
    
    // ==================== AUTHENTICATION ====================
    
    checkAuthStatus() {
        const savedUser = localStorage.getItem('currentUser');
        
        if (savedUser && savedUser.trim() !== '') {
            console.log('Found saved user:', savedUser);
            this.currentUser = savedUser;
            this.data.currentUser = savedUser;
            this.showMainApp();
        } else {
            console.log('No saved user, showing login');
            this.showLoginScreen();
        }
    }
    
    showLoginScreen() {
        const loginScreen = document.getElementById('loginScreen');
        const mainApp = document.getElementById('mainApp');
        
        if (loginScreen) loginScreen.classList.remove('hidden');
        if (mainApp) mainApp.classList.add('hidden');
    }
    
    showMainApp() {
        const loginScreen = document.getElementById('loginScreen');
        const mainApp = document.getElementById('mainApp');
        
        if (loginScreen) loginScreen.classList.add('hidden');
        if (mainApp) mainApp.classList.remove('hidden');
        
        this.loadUserInterface();
    }
    
    handleLogin(username, password, rememberMe) {
        console.log('handleLogin called with:', { username, password, rememberMe });
        
        if (!username || username.trim() === '') {
            alert('Please enter a username');
            return false;
        }
        
        if (!password || password.trim() === '') {
            alert('Please enter a password');
            return false;
        }
        
        username = username.trim();
        password = password.trim();
        
        // Get or create user data
        let userData = this.getUserData(username);
        
        // For new users or if password matches
        if (userData.password === '' || userData.password === password) {
            userData.password = password;
            userData.profile.lastLogin = new Date().toISOString();
            
            this.currentUser = username;
            this.data.currentUser = username;
            
            if (rememberMe) {
                localStorage.setItem('currentUser', username);
            }
            
            this.saveData();
            this.showMainApp();
            
            console.log('Login successful for user:', username);
            return true;
        }
        
        alert('Invalid password for existing user');
        return false;
    }
    
    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        this.data.currentUser = null;
        
        // Clear forms
        const usernameField = document.getElementById('username');
        const passwordField = document.getElementById('password');
        const rememberMeField = document.getElementById('rememberMe');
        
        if (usernameField) usernameField.value = '';
        if (passwordField) passwordField.value = '';
        if (rememberMeField) rememberMeField.checked = false;
        
        this.showLoginScreen();
    }
    
    // ==================== EVENT LISTENERS ====================
    
    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Login form - using direct approach
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            console.log('Login form found, adding listener');
            
            // Remove any existing listeners
            loginForm.replaceWith(loginForm.cloneNode(true));
            const newLoginForm = document.getElementById('loginForm');
            
            newLoginForm.onsubmit = (e) => {
                console.log('Login form onsubmit triggered');
                e.preventDefault();
                e.stopPropagation();
                
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                const rememberMe = document.getElementById('rememberMe').checked;
                
                console.log('Form values:', { username, password, rememberMe });
                
                if (this.handleLogin(username, password, rememberMe)) {
                    // Clear form on success
                    document.getElementById('username').value = '';
                    document.getElementById('password').value = '';
                    document.getElementById('rememberMe').checked = false;
                }
                
                return false;
            };
        }
        
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                this.logout();
            };
        }
        
        // Tab navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.onclick = (e) => {
                e.preventDefault();
                this.switchTab(e.target.dataset.tab);
            };
        });
        
        // Home tab buttons
        this.setupHomeTabListeners();
        
        // Creative tab buttons  
        this.setupCreativeTabListeners();
        
        // Settings
        this.setupSettingsListeners();
        
        // Modal listeners
        this.setupModalListeners();
        
        // Auto-save
        this.setupAutoSave();
        
        console.log('Event listeners setup complete');
    }
    
    setupHomeTabListeners() {
        const addTaskBtn = document.getElementById('addTaskBtn');
        if (addTaskBtn) {
            addTaskBtn.onclick = (e) => {
                e.preventDefault();
                this.openTaskModal();
            };
        }
        
        const addNoteBtn = document.getElementById('addNoteBtn');
        if (addNoteBtn) {
            addNoteBtn.onclick = (e) => {
                e.preventDefault();
                this.openNoteModal();
            };
        }
        
        const addExpenseBtn = document.getElementById('addExpenseBtn');
        if (addExpenseBtn) {
            addExpenseBtn.onclick = (e) => {
                e.preventDefault();
                this.openFinanceModal();
            };
        }
        
        const updateHealthBtn = document.getElementById('updateHealthBtn');
        if (updateHealthBtn) {
            updateHealthBtn.onclick = (e) => {
                e.preventDefault();
                this.openHealthModal();
            };
        }
        
        const manageFinanceBtn = document.getElementById('manageFinanceBtn');
        if (manageFinanceBtn) {
            manageFinanceBtn.onclick = (e) => {
                e.preventDefault();
                this.openFinanceModal();
            };
        }
        
        const healthStatsBtn = document.getElementById('healthStatsBtn');
        if (healthStatsBtn) {
            healthStatsBtn.onclick = (e) => {
                e.preventDefault();
                this.openHealthStatsModal();
            };
        }
    }
    
    setupCreativeTabListeners() {
        const addStoryBtn = document.getElementById('addStoryBtn');
        if (addStoryBtn) {
            addStoryBtn.onclick = (e) => {
                e.preventDefault();
                this.openStoryModal();
            };
        }
        
        const addScriptBtn = document.getElementById('addScriptBtn');
        if (addScriptBtn) {
            addScriptBtn.onclick = (e) => {
                e.preventDefault();
                this.openScriptModal();
            };
        }
        
        const addCharacterBtn = document.getElementById('addCharacterBtn');
        if (addCharacterBtn) {
            addCharacterBtn.onclick = (e) => {
                e.preventDefault();
                this.openCharacterModal();
            };
        }
        
        const addLocationBtn = document.getElementById('addLocationBtn');
        if (addLocationBtn) {
            addLocationBtn.onclick = (e) => {
                e.preventDefault();
                this.openLocationModal();
            };
        }
    }
    
    setupSettingsListeners() {
        const themeSelect = document.getElementById('themeSelect');
        if (themeSelect) {
            themeSelect.onchange = (e) => {
                this.changeTheme(e.target.value);
            };
        }
        
        const exportDataBtn = document.getElementById('exportDataBtn');
        if (exportDataBtn) {
            exportDataBtn.onclick = (e) => {
                e.preventDefault();
                this.exportData();
            };
        }
        
        const importDataBtn = document.getElementById('importDataBtn');
        if (importDataBtn) {
            importDataBtn.onclick = (e) => {
                e.preventDefault();
                document.getElementById('importFile').click();
            };
        }
        
        const importFile = document.getElementById('importFile');
        if (importFile) {
            importFile.onchange = (e) => {
                this.importData(e.target.files[0]);
            };
        }
    }
    
    setupModalListeners() {
        // Close modals when clicking overlay or close button
        document.querySelectorAll('.modal').forEach(modal => {
            const overlay = modal.querySelector('.modal-overlay');
            const closeBtn = modal.querySelector('.modal-close');
            
            if (overlay) {
                overlay.onclick = () => this.closeModal(modal.id);
            }
            if (closeBtn) {
                closeBtn.onclick = () => this.closeModal(modal.id);
            }
        });
        
        // Task modal
        const taskForm = document.getElementById('taskForm');
        if (taskForm) {
            taskForm.onsubmit = (e) => {
                e.preventDefault();
                this.saveTask();
            };
        }
        
        const cancelTask = document.getElementById('cancelTask');
        if (cancelTask) {
            cancelTask.onclick = () => this.closeModal('taskModal');
        }
        
        // Note modal
        const noteForm = document.getElementById('noteForm');
        if (noteForm) {
            noteForm.onsubmit = (e) => {
                e.preventDefault();
                this.saveNote();
            };
        }
        
        const cancelNote = document.getElementById('cancelNote');
        if (cancelNote) {
            cancelNote.onclick = () => this.closeModal('noteModal');
        }
        
        // Story modal
        const storyForm = document.getElementById('storyForm');
        if (storyForm) {
            storyForm.onsubmit = (e) => {
                e.preventDefault();
                this.saveStory();
            };
        }
        
        const cancelStory = document.getElementById('cancelStory');
        if (cancelStory) {
            cancelStory.onclick = () => this.closeModal('storyModal');
        }
        
        // Character modal
        const characterForm = document.getElementById('characterForm');
        if (characterForm) {
            characterForm.onsubmit = (e) => {
                e.preventDefault();
                this.saveCharacter();
            };
        }
        
        const cancelCharacter = document.getElementById('cancelCharacter');
        if (cancelCharacter) {
            cancelCharacter.onclick = () => this.closeModal('characterModal');
        }
        
        // Script modal
        const saveScript = document.getElementById('saveScript');
        if (saveScript) {
            saveScript.onclick = () => this.saveScript();
        }
        
        const closeScript = document.getElementById('closeScript');
        if (closeScript) {
            closeScript.onclick = () => this.closeModal('scriptModal');
        }
        
        // Script toolbar
        const boldBtn = document.getElementById('boldBtn');
        if (boldBtn) {
            boldBtn.onclick = () => this.formatScript('bold');
        }
        
        const italicBtn = document.getElementById('italicBtn');
        if (italicBtn) {
            italicBtn.onclick = () => this.formatScript('italic');
        }
        
        const headerBtn = document.getElementById('headerBtn');
        if (headerBtn) {
            headerBtn.onclick = () => this.formatScript('header');
        }
        
        // Script editor content changes
        const scriptEditor = document.getElementById('scriptEditor');
        if (scriptEditor) {
            scriptEditor.oninput = () => this.updateWordCount();
        }
        
        // Finance modal
        const closeFinance = document.getElementById('closeFinance');
        if (closeFinance) {
            closeFinance.onclick = () => this.closeModal('financeModal');
        }
        
        // Finance tabs
        document.querySelectorAll('.finance-tab').forEach(tab => {
            tab.onclick = (e) => {
                this.switchFinanceTab(e.target.dataset.tab);
            };
        });
    }
    
    setupAutoSave() {
        // Auto-save every 30 seconds
        this.autoSaveTimer = setInterval(() => {
            if (this.currentUser) {
                this.saveData();
            }
        }, 30000);
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            if (this.currentUser) {
                this.saveData();
            }
        });
    }
    
    // ==================== UI MANAGEMENT ====================
    
    loadUserInterface() {
        if (!this.currentUser) return;
        
        console.log('Loading UI for user:', this.currentUser);
        
        const userData = this.getUserData(this.currentUser);
        
        // Update user info
        const userInfoEl = document.getElementById('userInfo');
        if (userInfoEl) {
            userInfoEl.textContent = `Welcome, ${this.currentUser}`;
        }
        
        // Load theme
        this.applyTheme(userData.settings.theme);
        const themeSelect = document.getElementById('themeSelect');
        if (themeSelect) {
            themeSelect.value = userData.settings.theme;
        }
        
        // Load tab content
        this.loadHomeTab();
        this.loadCreativeTab();
        this.loadSettings();
    }
    
    switchTab(tabName) {
        console.log('Switching to tab:', tabName);
        
        // Update tab buttons
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        // Update tab content
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        const activePane = document.getElementById(`${tabName}Tab`);
        if (activePane) {
            activePane.classList.add('active');
        }
        
        this.currentTab = tabName;
        
        // Load tab-specific content
        if (tabName === 'home') {
            this.loadHomeTab();
        } else if (tabName === 'creative') {
            this.loadCreativeTab();
        } else if (tabName === 'settings') {
            this.loadSettings();
        }
    }
    
    // ==================== HOME TAB ====================
    
    loadHomeTab() {
        if (!this.currentUser) return;
        
        console.log('Loading home tab');
        this.renderTasks();
        this.renderNotes();
        this.renderFinanceOverview();
        this.renderHealthOverview();
    }
    
    renderTasks() {
        const userData = this.getUserData(this.currentUser);
        const tasksList = document.getElementById('tasksList');
        
        if (!tasksList) return;
        
        if (userData.home_tab.tasks.length === 0) {
            tasksList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No tasks yet. Add your first task!</p>';
            return;
        }
        
        tasksList.innerHTML = userData.home_tab.tasks.map(task => `
            <div class="task-item ${task.completed ? 'completed' : ''}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                       onchange="window.app.toggleTask(${task.id})">
                <div class="task-content">
                    <div class="task-title">${task.title}</div>
                    <div class="task-meta">
                        <span>${task.category}</span>
                        <span>${task.priority}</span>
                        <span>${task.due}</span>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn btn--outline btn--sm" onclick="window.app.editTask(${task.id})">Edit</button>
                    <button class="btn btn--outline btn--sm" onclick="window.app.deleteTask(${task.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }
    
    renderNotes() {
        const userData = this.getUserData(this.currentUser);
        const notesList = document.getElementById('notesList');
        
        if (!notesList) return;
        
        if (userData.home_tab.quick_notes.length === 0) {
            notesList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No notes yet. Add your first note!</p>';
            return;
        }
        
        notesList.innerHTML = userData.home_tab.quick_notes.map(note => `
            <div class="note-item">
                <div class="note-content">${note.content}</div>
                <div class="note-meta">
                    <span>${note.category}</span>
                    <div class="note-actions">
                        <button class="btn btn--outline btn--sm" onclick="window.app.editNote(${note.id})">Edit</button>
                        <button class="btn btn--outline btn--sm" onclick="window.app.deleteNote(${note.id})">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    renderFinanceOverview() {
        const userData = this.getUserData(this.currentUser);
        const finance = userData.home_tab.finance;
        
        // Calculate totals
        const totalSpent = finance.categories.reduce((sum, cat) => sum + cat.spent, 0);
        const remaining = finance.monthly_budget - totalSpent;
        
        const monthlyBudgetEl = document.getElementById('monthlyBudget');
        const spentThisMonthEl = document.getElementById('spentThisMonth');
        const remainingBudgetEl = document.getElementById('remainingBudget');
        
        if (monthlyBudgetEl) monthlyBudgetEl.textContent = `₹${finance.monthly_budget.toLocaleString()}`;
        if (spentThisMonthEl) spentThisMonthEl.textContent = `₹${totalSpent.toLocaleString()}`;
        if (remainingBudgetEl) remainingBudgetEl.textContent = `₹${remaining.toLocaleString()}`;
        
        // Render savings suggestions
        const suggestions = this.calculateSavingsSuggestions(finance);
        const suggestionsContainer = document.getElementById('savingsSuggestions');
        
        if (suggestionsContainer) {
            if (suggestions.length === 0) {
                suggestionsContainer.innerHTML = '<p style="color: var(--color-text-secondary);">Great job staying within budget! No immediate savings needed.</p>';
            } else {
                suggestionsContainer.innerHTML = suggestions.map(suggestion => `
                    <div class="savings-suggestion">
                        <div class="suggestion-savings">Save ₹${suggestion.potential_savings}</div>
                        <div class="suggestion-text">${suggestion.suggestion}</div>
                    </div>
                `).join('');
            }
        }
    }
    
    calculateSavingsSuggestions(finance) {
        const suggestions = [];
        
        finance.categories.forEach(category => {
            if (category.spent > category.budget * 0.8) {
                const potentialSavings = Math.floor(category.spent * 0.15);
                suggestions.push({
                    category: category.name,
                    potential_savings: potentialSavings,
                    suggestion: `Consider reducing ${category.name.toLowerCase()} expenses by 15%`
                });
            }
        });
        
        return suggestions.slice(0, 3); // Show top 3 suggestions
    }
    
    renderHealthOverview() {
        const userData = this.getUserData(this.currentUser);
        const health = userData.home_tab.health;
        
        const dailyStepsEl = document.getElementById('dailySteps');
        const waterIntakeEl = document.getElementById('waterIntake');
        const sleepHoursEl = document.getElementById('sleepHours');
        
        if (dailyStepsEl) dailyStepsEl.textContent = health.daily_steps.toLocaleString();
        if (waterIntakeEl) waterIntakeEl.textContent = health.water_intake;
        if (sleepHoursEl) sleepHoursEl.textContent = health.sleep_hours;
    }
    
    // ==================== TASK MANAGEMENT ====================
    
    openTaskModal(taskId = null) {
        console.log('Opening task modal', taskId);
        const modal = document.getElementById('taskModal');
        const title = document.getElementById('taskModalTitle');
        const form = document.getElementById('taskForm');
        
        if (!modal || !title || !form) {
            console.log('Modal elements not found');
            return;
        }
        
        if (taskId) {
            const userData = this.getUserData(this.currentUser);
            const task = userData.home_tab.tasks.find(t => t.id === taskId);
            
            if (task) {
                title.textContent = 'Edit Task';
                document.getElementById('taskTitle').value = task.title;
                document.getElementById('taskCategory').value = task.category;
                document.getElementById('taskPriority').value = task.priority;
                document.getElementById('taskDue').value = task.due;
                document.getElementById('taskNotes').value = task.notes || '';
                
                this.currentEditingItem = { type: 'task', id: taskId };
            }
        } else {
            title.textContent = 'Add Task';
            form.reset();
            this.currentEditingItem = null;
        }
        
        modal.classList.remove('hidden');
        console.log('Task modal opened');
    }
    
    saveTask() {
        console.log('Saving task');
        const userData = this.getUserData(this.currentUser);
        const taskData = {
            title: document.getElementById('taskTitle').value,
            category: document.getElementById('taskCategory').value,
            priority: document.getElementById('taskPriority').value,
            due: document.getElementById('taskDue').value,
            notes: document.getElementById('taskNotes').value,
            completed: false,
            created: new Date().toISOString().split('T')[0]
        };
        
        if (this.currentEditingItem && this.currentEditingItem.type === 'task') {
            // Edit existing task
            const taskIndex = userData.home_tab.tasks.findIndex(t => t.id === this.currentEditingItem.id);
            if (taskIndex !== -1) {
                userData.home_tab.tasks[taskIndex] = { ...userData.home_tab.tasks[taskIndex], ...taskData };
            }
        } else {
            // Add new task
            taskData.id = this.generateId();
            userData.home_tab.tasks.push(taskData);
        }
        
        this.saveData();
        this.renderTasks();
        this.closeModal('taskModal');
        console.log('Task saved');
    }
    
    toggleTask(taskId) {
        const userData = this.getUserData(this.currentUser);
        const task = userData.home_tab.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveData();
            this.renderTasks();
        }
    }
    
    editTask(taskId) {
        this.openTaskModal(taskId);
    }
    
    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            const userData = this.getUserData(this.currentUser);
            userData.home_tab.tasks = userData.home_tab.tasks.filter(t => t.id !== taskId);
            this.saveData();
            this.renderTasks();
        }
    }
    
    // ==================== NOTES MANAGEMENT ====================
    
    openNoteModal(noteId = null) {
        const modal = document.getElementById('noteModal');
        const title = document.getElementById('noteModalTitle');
        const form = document.getElementById('noteForm');
        
        if (!modal || !title || !form) return;
        
        if (noteId) {
            const userData = this.getUserData(this.currentUser);
            const note = userData.home_tab.quick_notes.find(n => n.id === noteId);
            
            if (note) {
                title.textContent = 'Edit Note';
                document.getElementById('noteContent').value = note.content;
                document.getElementById('noteCategory').value = note.category;
                
                this.currentEditingItem = { type: 'note', id: noteId };
            }
        } else {
            title.textContent = 'Add Note';
            form.reset();
            this.currentEditingItem = null;
        }
        
        modal.classList.remove('hidden');
    }
    
    saveNote() {
        const userData = this.getUserData(this.currentUser);
        const noteData = {
            content: document.getElementById('noteContent').value,
            category: document.getElementById('noteCategory').value,
            timestamp: new Date().toLocaleString(),
            created: new Date().toISOString()
        };
        
        if (this.currentEditingItem && this.currentEditingItem.type === 'note') {
            // Edit existing note
            const noteIndex = userData.home_tab.quick_notes.findIndex(n => n.id === this.currentEditingItem.id);
            if (noteIndex !== -1) {
                userData.home_tab.quick_notes[noteIndex] = { ...userData.home_tab.quick_notes[noteIndex], ...noteData };
            }
        } else {
            // Add new note
            noteData.id = this.generateId();
            userData.home_tab.quick_notes.push(noteData);
        }
        
        this.saveData();
        this.renderNotes();
        this.closeModal('noteModal');
    }
    
    editNote(noteId) {
        this.openNoteModal(noteId);
    }
    
    deleteNote(noteId) {
        if (confirm('Are you sure you want to delete this note?')) {
            const userData = this.getUserData(this.currentUser);
            userData.home_tab.quick_notes = userData.home_tab.quick_notes.filter(n => n.id !== noteId);
            this.saveData();
            this.renderNotes();
        }
    }
    
    // ==================== CREATIVE TAB ====================
    
    loadCreativeTab() {
        if (!this.currentUser) return;
        
        console.log('Loading creative tab');
        this.renderStories();
        this.renderScripts();
        this.renderCharacters();
        this.renderLocations();
        this.renderWritingStats();
    }
    
    renderStories() {
        const userData = this.getUserData(this.currentUser);
        const storiesList = document.getElementById('storiesList');
        
        if (!storiesList) return;
        
        if (userData.creative_tab.story_ideas.length === 0) {
            storiesList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No stories yet. Create your first story!</p>';
            return;
        }
        
        storiesList.innerHTML = userData.creative_tab.story_ideas.map(story => `
            <div class="story-card" onclick="window.app.viewStoryDetails(${story.id})">
                <h4 class="story-title">${story.title}</h4>
                <div class="story-genre">${story.genre}</div>
                <div class="story-logline">${story.logline}</div>
                <div class="story-meta">
                    <span class="story-status ${story.status.toLowerCase()}">${story.status}</span>
                </div>
                <div class="story-actions" onclick="event.stopPropagation()">
                    <button class="btn btn--primary btn--sm" onclick="window.app.openScriptForStory(${story.id})">Write Script</button>
                    <button class="btn btn--secondary btn--sm" onclick="window.app.addCharacterToStory(${story.id})">Add Character</button>
                    <button class="btn btn--secondary btn--sm" onclick="window.app.addLocationToStory(${story.id})">Add Location</button>
                    <button class="btn btn--outline btn--sm" onclick="window.app.editStory(${story.id})">Edit</button>
                    <button class="btn btn--outline btn--sm" onclick="window.app.deleteStory(${story.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }
    
    renderScripts() {
        const userData = this.getUserData(this.currentUser);
        const scriptsList = document.getElementById('scriptsList');
        
        if (!scriptsList) return;
        
        if (userData.creative_tab.scripts.length === 0) {
            scriptsList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No scripts yet. Start writing!</p>';
            return;
        }
        
        scriptsList.innerHTML = userData.creative_tab.scripts.map(script => {
            const progress = script.target_pages > 0 ? (script.pages / script.target_pages) * 100 : 0;
            
            return `
                <div class="script-item" onclick="window.app.openScript(${script.id})">
                    <div class="script-header">
                        <h4 class="script-title">${script.title}</h4>
                        <div class="script-stats">
                            <span>Pages: ${script.pages}/${script.target_pages}</span>
                            <span>Words: ${script.word_count}</span>
                        </div>
                    </div>
                    <div class="script-progress">
                        <div class="script-progress-bar" style="width: ${progress}%"></div>
                    </div>
                    <div onclick="event.stopPropagation()">
                        <button class="btn btn--outline btn--sm" onclick="window.app.deleteScript(${script.id})">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    renderCharacters() {
        const userData = this.getUserData(this.currentUser);
        const charactersList = document.getElementById('charactersList');
        
        if (!charactersList) return;
        
        if (userData.creative_tab.characters.length === 0) {
            charactersList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No characters yet. Create your first character!</p>';
            return;
        }
        
        charactersList.innerHTML = userData.creative_tab.characters.map(character => `
            <div class="character-card" onclick="window.app.editCharacter(${character.id})">
                <h4 class="character-name">${character.name}</h4>
                <div class="character-occupation">${character.age} years old • ${character.occupation}</div>
                <div class="character-description">${character.description}</div>
            </div>
        `).join('');
    }
    
    renderLocations() {
        const userData = this.getUserData(this.currentUser);
        const locationsList = document.getElementById('locationsList');
        
        if (!locationsList) return;
        
        if (userData.creative_tab.locations.length === 0) {
            locationsList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No locations yet. Add your first location!</p>';
            return;
        }
        
        locationsList.innerHTML = userData.creative_tab.locations.map(location => `
            <div class="location-card" onclick="window.app.editLocation(${location.id})">
                <h4 class="location-name">${location.name}</h4>
                <div class="location-type">${location.type}</div>
                <div class="location-description">${location.description}</div>
            </div>
        `).join('');
    }
    
    renderWritingStats() {
        const userData = this.getUserData(this.currentUser);
        const stats = userData.creative_tab.writing_stats;
        
        const wordsTodayEl = document.getElementById('wordsToday');
        const currentStreakEl = document.getElementById('currentStreak');
        const totalWordsEl = document.getElementById('totalWords');
        
        if (wordsTodayEl) wordsTodayEl.textContent = stats.words_today;
        if (currentStreakEl) currentStreakEl.textContent = stats.current_streak;
        if (totalWordsEl) totalWordsEl.textContent = stats.total_words.toLocaleString();
    }
    
    // ==================== STORY MANAGEMENT ====================
    
    openStoryModal(storyId = null) {
        console.log('Opening story modal', storyId);
        const modal = document.getElementById('storyModal');
        const title = document.getElementById('storyModalTitle');
        const form = document.getElementById('storyForm');
        
        if (!modal || !title || !form) return;
        
        if (storyId) {
            const userData = this.getUserData(this.currentUser);
            const story = userData.creative_tab.story_ideas.find(s => s.id === storyId);
            
            if (story) {
                title.textContent = 'Edit Story';
                document.getElementById('storyTitle').value = story.title;
                document.getElementById('storyGenre').value = story.genre;
                document.getElementById('storyLogline').value = story.logline;
                document.getElementById('storyStatus').value = story.status;
                document.getElementById('storyNotes').value = story.notes || '';
                document.getElementById('storyTags').value = story.tags ? story.tags.join(', ') : '';
                
                this.currentEditingItem = { type: 'story', id: storyId };
            }
        } else {
            title.textContent = 'Add Story';
            form.reset();
            this.currentEditingItem = null;
        }
        
        modal.classList.remove('hidden');
        console.log('Story modal opened');
    }
    
    saveStory() {
        console.log('Saving story');
        const userData = this.getUserData(this.currentUser);
        const tags = document.getElementById('storyTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
        
        const storyData = {
            title: document.getElementById('storyTitle').value,
            genre: document.getElementById('storyGenre').value,
            logline: document.getElementById('storyLogline').value,
            status: document.getElementById('storyStatus').value,
            notes: document.getElementById('storyNotes').value,
            tags: tags,
            created: new Date().toISOString(),
            connected_script_id: null,
            connected_characters: [],
            connected_locations: []
        };
        
        if (this.currentEditingItem && this.currentEditingItem.type === 'story') {
            // Edit existing story
            const storyIndex = userData.creative_tab.story_ideas.findIndex(s => s.id === this.currentEditingItem.id);
            if (storyIndex !== -1) {
                userData.creative_tab.story_ideas[storyIndex] = { ...userData.creative_tab.story_ideas[storyIndex], ...storyData };
            }
        } else {
            // Add new story
            storyData.id = this.generateId();
            userData.creative_tab.story_ideas.push(storyData);
        }
        
        this.saveData();
        this.renderStories();
        this.closeModal('storyModal');
        console.log('Story saved');
    }
    
    editStory(storyId) {
        this.openStoryModal(storyId);
    }
    
    deleteStory(storyId) {
        if (confirm('Are you sure you want to delete this story? This will also delete connected scripts, characters, and locations.')) {
            const userData = this.getUserData(this.currentUser);
            userData.creative_tab.story_ideas = userData.creative_tab.story_ideas.filter(s => s.id !== storyId);
            // Also remove connected items
            userData.creative_tab.scripts = userData.creative_tab.scripts.filter(s => s.story_id !== storyId);
            userData.creative_tab.characters = userData.creative_tab.characters.filter(c => !c.story_ids || !c.story_ids.includes(storyId));
            userData.creative_tab.locations = userData.creative_tab.locations.filter(l => !l.story_ids || !l.story_ids.includes(storyId));
            
            this.saveData();
            this.loadCreativeTab();
        }
    }
    
    openScriptForStory(storyId) {
        console.log('Opening script for story', storyId);
        const userData = this.getUserData(this.currentUser);
        const story = userData.creative_tab.story_ideas.find(s => s.id === storyId);
        
        if (!story) return;
        
        if (story.connected_script_id) {
            this.openScript(story.connected_script_id);
        } else {
            // Create new script for this story
            const scriptData = {
                id: this.generateId(),
                title: `${story.title} - Script`,
                story_id: storyId,
                type: 'Feature Screenplay',
                pages: 0,
                target_pages: 110,
                status: 'Planning',
                last_modified: new Date().toISOString(),
                word_count: 0,
                scenes: 0,
                content: '',
                outline: '',
                notes: ''
            };
            
            userData.creative_tab.scripts.push(scriptData);
            story.connected_script_id = scriptData.id;
            
            this.saveData();
            this.renderScripts();
            this.openScript(scriptData.id);
        }
    }
    
    viewStoryDetails(storyId) {
        // For now, just edit the story
        this.editStory(storyId);
    }
    
    // ==================== SCRIPT EDITOR ====================
    
    openScriptModal(scriptId = null) {
        console.log('Opening script modal', scriptId);
        const modal = document.getElementById('scriptModal');
        const title = document.getElementById('scriptModalTitle');
        
        if (!modal || !title) return;
        
        if (scriptId) {
            const userData = this.getUserData(this.currentUser);
            const script = userData.creative_tab.scripts.find(s => s.id === scriptId);
            
            if (script) {
                title.textContent = script.title;
                const scriptEditor = document.getElementById('scriptEditor');
                const scriptOutline = document.getElementById('scriptOutline');
                const scriptNotes = document.getElementById('scriptNotes');
                
                if (scriptEditor) scriptEditor.innerHTML = script.content || '';
                if (scriptOutline) scriptOutline.value = script.outline || '';
                if (scriptNotes) scriptNotes.value = script.notes || '';
                
                this.currentEditingItem = { type: 'script', id: scriptId };
            }
        } else {
            title.textContent = 'New Script';
            const scriptEditor = document.getElementById('scriptEditor');
            const scriptOutline = document.getElementById('scriptOutline');
            const scriptNotes = document.getElementById('scriptNotes');
            
            if (scriptEditor) scriptEditor.innerHTML = '';
            if (scriptOutline) scriptOutline.value = '';
            if (scriptNotes) scriptNotes.value = '';
            
            // Create new script
            const userData = this.getUserData(this.currentUser);
            const scriptData = {
                id: this.generateId(),
                title: 'Untitled Script',
                story_id: null,
                type: 'Feature Screenplay',
                pages: 0,
                target_pages: 110,
                status: 'Planning',
                last_modified: new Date().toISOString(),
                word_count: 0,
                scenes: 0,
                content: '',
                outline: '',
                notes: ''
            };
            
            userData.creative_tab.scripts.push(scriptData);
            this.currentEditingItem = { type: 'script', id: scriptData.id };
            this.saveData();
        }
        
        modal.classList.remove('hidden');
        this.updateWordCount();
        
        // Auto-save script content every 5 seconds
        this.setupScriptAutoSave();
        console.log('Script modal opened');
    }
    
    openScript(scriptId) {
        this.openScriptModal(scriptId);
    }
    
    setupScriptAutoSave() {
        if (this.scriptAutoSaveTimer) {
            clearInterval(this.scriptAutoSaveTimer);
        }
        
        this.scriptAutoSaveTimer = setInterval(() => {
            if (this.currentEditingItem && this.currentEditingItem.type === 'script') {
                this.autoSaveScript();
            }
        }, 5000);
    }
    
    autoSaveScript() {
        if (!this.currentEditingItem || this.currentEditingItem.type !== 'script') return;
        
        const userData = this.getUserData(this.currentUser);
        const script = userData.creative_tab.scripts.find(s => s.id === this.currentEditingItem.id);
        
        if (script) {
            const scriptEditor = document.getElementById('scriptEditor');
            const scriptOutline = document.getElementById('scriptOutline');
            const scriptNotes = document.getElementById('scriptNotes');
            
            if (scriptEditor) script.content = scriptEditor.innerHTML;
            if (scriptOutline) script.outline = scriptOutline.value;
            if (scriptNotes) script.notes = scriptNotes.value;
            
            script.last_modified = new Date().toISOString();
            script.word_count = this.countWords(script.content);
            
            this.saveData();
            this.showAutoSaveIndicator();
        }
    }
    
    saveScript() {
        this.autoSaveScript();
        this.renderScripts();
        this.closeModal('scriptModal');
    }
    
    formatScript(command) {
        const editor = document.getElementById('scriptEditor');
        if (!editor) return;
        
        editor.focus();
        
        switch (command) {
            case 'bold':
                document.execCommand('bold');
                break;
            case 'italic':
                document.execCommand('italic');
                break;
            case 'header':
                const selection = window.getSelection();
                if (selection.toString()) {
                    document.execCommand('formatBlock', false, 'h3');
                }
                break;
        }
        
        this.updateWordCount();
    }
    
    updateWordCount() {
        const scriptEditor = document.getElementById('scriptEditor');
        const wordCountEl = document.getElementById('wordCount');
        
        if (!scriptEditor || !wordCountEl) return;
        
        const content = scriptEditor.textContent || '';
        const wordCount = this.countWords(content);
        wordCountEl.textContent = wordCount;
    }
    
    countWords(text) {
        return text.trim() ? text.trim().split(/\s+/).length : 0;
    }
    
    deleteScript(scriptId) {
        if (confirm('Are you sure you want to delete this script?')) {
            const userData = this.getUserData(this.currentUser);
            userData.creative_tab.scripts = userData.creative_tab.scripts.filter(s => s.id !== scriptId);
            
            // Remove connection from story if exists
            userData.creative_tab.story_ideas.forEach(story => {
                if (story.connected_script_id === scriptId) {
                    story.connected_script_id = null;
                }
            });
            
            this.saveData();
            this.renderScripts();
        }
    }
    
    // ==================== CHARACTER MANAGEMENT ====================
    
    openCharacterModal(characterId = null, storyId = null) {
        const modal = document.getElementById('characterModal');
        const title = document.getElementById('characterModalTitle');
        const form = document.getElementById('characterForm');
        
        if (!modal || !title || !form) return;
        
        // Populate story options
        const userData = this.getUserData(this.currentUser);
        const storiesSelect = document.getElementById('characterStories');
        if (storiesSelect) {
            storiesSelect.innerHTML = userData.creative_tab.story_ideas.map(story => 
                `<option value="${story.id}">${story.title}</option>`
            ).join('');
        }
        
        if (characterId) {
            const character = userData.creative_tab.characters.find(c => c.id === characterId);
            
            if (character) {
                title.textContent = 'Edit Character';
                document.getElementById('characterName').value = character.name;
                document.getElementById('characterAge').value = character.age;
                document.getElementById('characterOccupation').value = character.occupation;
                document.getElementById('characterDescription').value = character.description;
                document.getElementById('characterBackstory').value = character.backstory;
                document.getElementById('characterTraits').value = character.traits ? character.traits.join(', ') : '';
                document.getElementById('characterDialogue').value = character.dialogue_style;
                document.getElementById('characterArc').value = character.character_arc;
                document.getElementById('characterNotes').value = character.notes || '';
                
                // Select connected stories
                if (storiesSelect) {
                    Array.from(storiesSelect.options).forEach(option => {
                        option.selected = character.story_ids && character.story_ids.includes(parseInt(option.value));
                    });
                }
                
                this.currentEditingItem = { type: 'character', id: characterId };
            }
        } else {
            title.textContent = 'Add Character';
            form.reset();
            
            // Pre-select story if provided
            if (storyId && storiesSelect) {
                Array.from(storiesSelect.options).forEach(option => {
                    option.selected = parseInt(option.value) === storyId;
                });
            }
            
            this.currentEditingItem = null;
        }
        
        modal.classList.remove('hidden');
    }
    
    saveCharacter() {
        const userData = this.getUserData(this.currentUser);
        const storiesSelect = document.getElementById('characterStories');
        const selectedStories = storiesSelect ? Array.from(storiesSelect.selectedOptions).map(option => parseInt(option.value)) : [];
        const traits = document.getElementById('characterTraits').value.split(',').map(trait => trait.trim()).filter(trait => trait);
        
        const characterData = {
            name: document.getElementById('characterName').value,
            age: parseInt(document.getElementById('characterAge').value) || 0,
            occupation: document.getElementById('characterOccupation').value,
            description: document.getElementById('characterDescription').value,
            backstory: document.getElementById('characterBackstory').value,
            traits: traits,
            dialogue_style: document.getElementById('characterDialogue').value,
            character_arc: document.getElementById('characterArc').value,
            story_ids: selectedStories,
            notes: document.getElementById('characterNotes').value,
            relationships: []
        };
        
        if (this.currentEditingItem && this.currentEditingItem.type === 'character') {
            // Edit existing character
            const characterIndex = userData.creative_tab.characters.findIndex(c => c.id === this.currentEditingItem.id);
            if (characterIndex !== -1) {
                userData.creative_tab.characters[characterIndex] = { ...userData.creative_tab.characters[characterIndex], ...characterData };
            }
        } else {
            // Add new character
            characterData.id = this.generateId();
            userData.creative_tab.characters.push(characterData);
        }
        
        this.saveData();
        this.renderCharacters();
        this.closeModal('characterModal');
    }
    
    editCharacter(characterId) {
        this.openCharacterModal(characterId);
    }
    
    addCharacterToStory(storyId) {
        this.openCharacterModal(null, storyId);
    }
    
    // ==================== FINANCE MANAGEMENT ====================
    
    openFinanceModal() {
        const modal = document.getElementById('financeModal');
        if (!modal) return;
        
        modal.classList.remove('hidden');
        this.switchFinanceTab('overview');
        this.renderFinanceModal();
    }
    
    switchFinanceTab(tabName) {
        document.querySelectorAll('.finance-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        const activeTab = document.querySelector(`.finance-tab[data-tab="${tabName}"]`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        document.querySelectorAll('.finance-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        const activePane = document.getElementById(`finance${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`);
        if (activePane) {
            activePane.classList.add('active');
        }
    }
    
    renderFinanceModal() {
        const userData = this.getUserData(this.currentUser);
        const finance = userData.home_tab.finance;
        
        // Render categories breakdown
        const categoriesGrid = document.getElementById('categoriesBreakdown');
        if (categoriesGrid) {
            categoriesGrid.innerHTML = finance.categories.map(category => {
                const percentage = category.budget > 0 ? (category.spent / category.budget) * 100 : 0;
                const isOverBudget = percentage > 100;
                
                return `
                    <div class="category-card">
                        <div class="category-name">${category.name}</div>
                        <div class="category-budget">
                            <span>₹${category.spent.toLocaleString()}</span>
                            <span>/ ₹${category.budget.toLocaleString()}</span>
                        </div>
                        <div class="category-progress">
                            <div class="category-progress-bar ${isOverBudget ? 'over-budget' : ''}" 
                                 style="width: ${Math.min(percentage, 100)}%"></div>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        // Render transactions
        this.renderTransactions();
        
        // Render savings analysis
        this.renderSavingsAnalysis();
    }
    
    renderTransactions() {
        const userData = this.getUserData(this.currentUser);
        const finance = userData.home_tab.finance;
        const transactionsList = document.getElementById('transactionsList');
        
        if (!transactionsList) return;
        
        const allTransactions = [];
        finance.categories.forEach(category => {
            if (category.transactions) {
                category.transactions.forEach(transaction => {
                    allTransactions.push({
                        ...transaction,
                        category: category.name,
                        categoryId: category.id
                    });
                });
            }
        });
        
        // Sort by date (newest first)
        allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        transactionsList.innerHTML = allTransactions.length > 0 ? allTransactions.map(transaction => `
            <div class="transaction-item">
                <div>
                    <div class="transaction-description">${transaction.description}</div>
                    <div class="transaction-date">${transaction.date} • ${transaction.category}</div>
                </div>
                <div class="transaction-amount">-₹${transaction.amount.toLocaleString()}</div>
            </div>
        `).join('') : '<p style="color: var(--color-text-secondary); text-align: center; padding: 20px;">No transactions yet.</p>';
    }
    
    renderSavingsAnalysis() {
        const userData = this.getUserData(this.currentUser);
        const finance = userData.home_tab.finance;
        const savingsAnalysis = document.getElementById('savingsAnalysis');
        
        if (!savingsAnalysis) return;
        
        const totalSpent = finance.categories.reduce((sum, cat) => sum + cat.spent, 0);
        const totalBudget = finance.categories.reduce((sum, cat) => sum + cat.budget, 0);
        const potentialSavings = totalBudget - totalSpent;
        
        const suggestions = this.calculateSavingsSuggestions(finance);
        
        savingsAnalysis.innerHTML = `
            <div class="savings-overview">
                <h5>Monthly Summary</h5>
                <div class="budget-item">
                    <span class="label">Total Budget:</span>
                    <span class="value">₹${totalBudget.toLocaleString()}</span>
                </div>
                <div class="budget-item">
                    <span class="label">Total Spent:</span>
                    <span class="value">₹${totalSpent.toLocaleString()}</span>
                </div>
                <div class="budget-item">
                    <span class="label">Available:</span>
                    <span class="value" style="color: var(--color-success)">₹${potentialSavings.toLocaleString()}</span>
                </div>
            </div>
            <div class="savings-suggestions">
                <h5>Savings Tips</h5>
                ${suggestions.length > 0 ? suggestions.map(suggestion => `
                    <div class="savings-suggestion">
                        <div class="suggestion-savings">Save ₹${suggestion.potential_savings}</div>
                        <div class="suggestion-text">${suggestion.suggestion}</div>
                    </div>
                `).join('') : '<p style="color: var(--color-text-secondary);">Great job staying within budget!</p>'}
            </div>
        `;
    }
    
    // ==================== UTILITY FUNCTIONS ====================
    
    generateId() {
        return Math.floor(Math.random() * 1000000) + Date.now();
    }
    
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
        }
        this.currentEditingItem = null;
        
        // Clear script auto-save timer
        if (modalId === 'scriptModal' && this.scriptAutoSaveTimer) {
            clearInterval(this.scriptAutoSaveTimer);
            this.scriptAutoSaveTimer = null;
        }
    }
    
    showAutoSaveIndicator() {
        const indicator = document.getElementById('autoSaveIndicator');
        if (indicator) {
            indicator.classList.add('show');
            setTimeout(() => {
                indicator.classList.remove('show');
            }, 2000);
        }
    }
    
    changeTheme(theme) {
        this.applyTheme(theme);
        
        if (this.currentUser) {
            const userData = this.getUserData(this.currentUser);
            userData.settings.theme = theme;
            this.saveData();
        }
    }
    
    applyTheme(theme) {
        document.documentElement.setAttribute('data-color-scheme', theme);
    }
    
    loadSettings() {
        if (!this.currentUser) return;
        
        const userData = this.getUserData(this.currentUser);
        
        const writingGoal = document.getElementById('writingGoal');
        const writingReminders = document.getElementById('writingReminders');
        
        if (writingGoal) writingGoal.value = userData.creative_tab.writing_stats.daily_goal;
        if (writingReminders) writingReminders.checked = userData.settings.writing_reminders;
    }
    
    exportData() {
        if (!this.currentUser) return;
        
        const userData = this.getUserData(this.currentUser);
        const dataStr = JSON.stringify(userData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `creative-dashboard-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }
    
    importData(file) {
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                
                if (confirm('This will replace all your current data. Are you sure?')) {
                    this.data.users[this.currentUser] = importedData;
                    this.saveData();
                    this.loadUserInterface();
                    alert('Data imported successfully!');
                }
            } catch (error) {
                alert('Invalid file format. Please select a valid backup file.');
            }
        };
        reader.readAsText(file);
    }
    
    // Placeholder methods for additional functionality
    openHealthModal() {
        alert('Health update modal - Feature coming soon!');
    }
    
    openHealthStatsModal() {
        alert('Health stats modal - Feature coming soon!');
    }
    
    addLocationToStory(storyId) {
        alert('Location management - Feature coming soon!');
    }
    
    openLocationModal() {
        alert('Location modal - Feature coming soon!');
    }
    
    editLocation(locationId) {
        alert('Edit location - Feature coming soon!');
    }
}

// Global variable and initialization
let app;
window.app = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing Creative Dashboard');
    
    try {
        app = new CreativeDashboard();
        window.app = app;
        console.log('Creative Dashboard initialized successfully');
    } catch (error) {
        console.error('Failed to initialize Creative Dashboard:', error);
    }
});