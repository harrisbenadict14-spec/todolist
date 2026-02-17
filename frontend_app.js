// ---------- CONFIGURATION ----------
const API_BASE_URL = 'http://localhost:5000';
let currentTasks = [];

// ---------- INITIALIZATION ----------
window.addEventListener('DOMContentLoaded', () => {
    // Show welcome screen by default
    document.getElementById('welcomeScreen').style.display = 'flex';
    updateClock();
    setInterval(updateClock, 1000);
});

// ---------- CLOCK ----------
function updateClock() {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0];
    const timeDisplay = document.getElementById('timeDisplay');
    if (timeDisplay) {
        timeDisplay.textContent = timeString;
    }
}

// ---------- NAVIGATION ----------
function enterApp() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    loadTasks();
}

function showDashboard(section) {
    // Hide all dashboard contents
    document.querySelectorAll('.dashboard-content').forEach(s => s.classList.add('hidden'));
    
    // Remove active class from all navigation items
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    // Show selected section and activate button
    switch(section) {
        case 'add':
            document.getElementById('addDashboard').classList.remove('hidden');
            document.getElementById('taskTitle').focus();
            document.querySelector('[data-key="4"]').classList.add('active');
            break;
        case 'list':
            document.getElementById('listDashboard').classList.remove('hidden');
            document.querySelector('[data-key="1"]').classList.add('active');
            loadTasks();
            break;
        case 'search':
            document.getElementById('searchDashboard').classList.remove('hidden');
            document.getElementById('searchKeyword').focus();
            document.querySelector('[data-key="2"]').classList.add('active');
            break;
        case 'stats':
            document.getElementById('statsDashboard').classList.remove('hidden');
            document.querySelector('[data-key="3"]').classList.add('active');
            loadStatistics();
            break;
    }
}

// ---------- NOTIFICATIONS ----------
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification-terminal ${type}`;
    notification.classList.remove('hidden');
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// ---------- QUICK STATS UPDATE ----------
function updateQuickStats() {
    const completed = currentTasks.filter(t => t.done).length;
    const pending = currentTasks.length - completed;
    
    document.getElementById('quickTotal').textContent = currentTasks.length;
    document.getElementById('quickDone').textContent = completed;
    document.getElementById('quickPending').textContent = pending;
    document.getElementById('taskCount').textContent = `TASKS: ${currentTasks.length}`;
    
    // Update hero stats
    document.getElementById('heroTotal').textContent = currentTasks.length;
    document.getElementById('heroDone').textContent = completed;
}

// ---------- API CALLS ----------
async function apiRequest(endpoint, method = 'GET', body = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };
        
        if (body) {
            options.body = JSON.stringify(body);
        }
        
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }
        
        return data;
    } catch (error) {
        showNotification(error.message, 'error');
        throw error;
    }
}

// ---------- TASK OPERATIONS ----------
async function loadTasks() {
    try {
        currentTasks = await apiRequest('/tasks');
        renderTasks(currentTasks);
        updateQuickStats();
    } catch (error) {
        console.error('Failed to load tasks:', error);
    }
}

async function addTask() {
    const title = document.getElementById('taskTitle').value.trim();
    const priority = parseInt(document.getElementById('taskPriority').value);
    
    if (!title) {
        showNotification('TASK TITLE REQUIRED', 'warning');
        return;
    }
    
    if (title.length > 100) {
        showNotification('TITLE TOO LONG (MAX 100 CHARS)', 'error');
        return;
    }
    
    try {
        const response = await apiRequest('/tasks', 'POST', { title, priority });
        showNotification('TASK ADDED SUCCESSFULLY', 'success');
        
        // Clear form
        document.getElementById('taskTitle').value = '';
        document.getElementById('taskPriority').value = '2';
        
        // Go back to list
        showDashboard('list');
    } catch (error) {
        console.error('Failed to add task:', error);
    }
}

async function deleteTask(id) {
    if (!confirm('⚠ DELETE TASK? THIS ACTION CANNOT BE UNDONE.')) {
        return;
    }
    
    try {
        await apiRequest(`/tasks/${id}`, 'DELETE');
        showNotification('TASK DELETED', 'success');
        loadTasks();
    } catch (error) {
        console.error('Failed to delete task:', error);
    }
}

async function toggleTaskStatus(id, currentStatus) {
    const endpoint = currentStatus ? 'pending' : 'complete';
    
    try {
        await apiRequest(`/tasks/${id}/${endpoint}`, 'POST');
        showNotification(`TASK ${currentStatus ? 'PENDING' : 'COMPLETED'}`, 'success');
        loadTasks();
    } catch (error) {
        console.error('Failed to update task status:', error);
    }
}

async function searchTasks() {
    const keyword = document.getElementById('searchKeyword').value.trim();
    
    if (!keyword) {
        showNotification('SEARCH KEYWORD REQUIRED', 'warning');
        return;
    }
    
    try {
        const response = await apiRequest(`/tasks/search?q=${encodeURIComponent(keyword)}`);
        renderSearchResults(response);
    } catch (error) {
        console.error('Failed to search tasks:', error);
    }
}

async function loadStatistics() {
    try {
        const stats = await apiRequest('/statistics');
        renderStatistics(stats);
    } catch (error) {
        console.error('Failed to load statistics:', error);
    }
}

// ---------- RENDERING ----------
function renderTasks(tasks) {
    const taskList = document.getElementById('taskList');
    
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-terminal">
                <h3>[ NO TASKS FOUND ]</h3>
                <p>DATABASE EMPTY. EXECUTE "ADD TASK" TO CREATE ENTRIES.</p>
            </div>
        `;
        return;
    }
    
    taskList.innerHTML = tasks.map((task, index) => `
        <div class="task-terminal-card ${task.done ? 'completed' : ''}">
            <div class="task-header-line">
                <span class="task-id">&gt; TASK_ID: #${String(task.id).padStart(4, '0')}</span>
                <span class="priority-badge priority-${task.priority.toLowerCase()}">
                    ${task.priority === 'High' ? '█' : task.priority === 'Medium' ? '▓' : '░'} ${task.priority.toUpperCase()}
                </span>
            </div>
            <div class="task-title-line ${task.done ? 'completed' : ''}">
                ${escapeHtml(task.title)}
            </div>
            <div class="task-meta-line ${task.done ? 'completed' : ''}">
                STATUS: [${task.done ? '✓ COMPLETED' : '○ PENDING'}]
            </div>
            ${task.created_at ? `<div class="task-meta-line">CREATED: ${formatDate(task.created_at)}</div>` : ''}
            <div class="task-action-line">
                <button onclick="toggleTaskStatus(${task.id}, ${task.done})" class="retro-btn small ${task.done ? 'secondary' : 'success'}">
                    ${task.done ? '↺ PENDING' : '✓ COMPLETE'}
                </button>
                <button onclick="deleteTask(${task.id})" class="retro-btn small" style="border-color: #ff0000; color: #ff0000;">
                    ✗ DELETE
                </button>
            </div>
        </div>
    `).join('');
}

function renderSearchResults(response) {
    const searchResults = document.getElementById('searchResults');
    
    if (response.count === 0) {
        searchResults.innerHTML = `
            <div class="empty-terminal">
                <h3>[ NO RESULTS ]</h3>
                <p>NO MATCHES FOR: "${escapeHtml(response.keyword)}"</p>
            </div>
        `;
        return;
    }
    
    searchResults.innerHTML = `
        <div class="retro-box" style="margin-top: 20px;">
            <div class="box-title">╔═══ SEARCH RESULTS: ${response.count} MATCH(ES) ═══╗</div>
        </div>
        ${response.results.map((task) => `
            <div class="task-terminal-card ${task.done ? 'completed' : ''}">
                <div class="task-header-line">
                    <span class="task-id">&gt; TASK_ID: #${String(task.id).padStart(4, '0')}</span>
                    <span class="priority-badge priority-${task.priority.toLowerCase()}">
                        ${task.priority === 'High' ? '█' : task.priority === 'Medium' ? '▓' : '░'} ${task.priority.toUpperCase()}
                    </span>
                </div>
                <div class="task-title-line ${task.done ? 'completed' : ''}">
                    ${escapeHtml(task.title)}
                </div>
                <div class="task-meta-line ${task.done ? 'completed' : ''}">
                    STATUS: [${task.done ? '✓ COMPLETED' : '○ PENDING'}]
                </div>
                <div class="task-action-line">
                    <button onclick="toggleTaskStatus(${task.id}, ${task.done}); searchTasks();" class="retro-btn small ${task.done ? 'secondary' : 'success'}">
                        ${task.done ? '↺ PENDING' : '✓ COMPLETE'}
                    </button>
                    <button onclick="deleteTask(${task.id}); searchTasks();" class="retro-btn small" style="border-color: #ff0000; color: #ff0000;">
                        ✗ DELETE
                    </button>
                </div>
            </div>
        `).join('')}
    `;
}

function renderStatistics(stats) {
    const statsContent = document.getElementById('statsContent');
    
    statsContent.innerHTML = `
        <div class="stats-display">
            <div class="stat-row">
                <span class="stat-row-label">TOTAL_TASKS</span>
                <span class="stat-row-value">${stats.total_tasks}</span>
            </div>
            <div class="stat-row">
                <span class="stat-row-label">COMPLETED</span>
                <span class="stat-row-value" style="color: var(--neon-green);">${stats.completed}</span>
            </div>
            <div class="stat-row">
                <span class="stat-row-label">PENDING</span>
                <span class="stat-row-value" style="color: var(--neon-yellow);">${stats.pending}</span>
            </div>
            
            <div class="progress-terminal">
                <div class="box-title">╔═══ PROGRESS INDICATOR ═══╗</div>
                <div class="progress-bar-wrapper">
                    <div class="progress-bar-fill" style="width: ${stats.progress_percent}%">
                        ${stats.progress_percent.toFixed(1)}%
                    </div>
                </div>
            </div>
            
            <div class="box-title" style="margin-top: 30px; font-size: 16px;">╔═══ PRIORITY BREAKDOWN ═══╗</div>
            <div class="priority-grid">
                <div class="priority-card priority-high">
                    <div class="priority-badge priority-high" style="margin-bottom: 15px;">█ HIGH</div>
                    <div class="stat-row-value" style="font-size: 28px;">${stats.by_priority.High}</div>
                </div>
                <div class="priority-card priority-medium">
                    <div class="priority-badge priority-medium" style="margin-bottom: 15px;">▓ MEDIUM</div>
                    <div class="stat-row-value" style="font-size: 28px;">${stats.by_priority.Medium}</div>
                </div>
                <div class="priority-card priority-low">
                    <div class="priority-badge priority-low" style="margin-bottom: 15px;">░ LOW</div>
                    <div class="stat-row-value" style="font-size: 28px;">${stats.by_priority.Low}</div>
                </div>
            </div>
        </div>
    `;
}

// ---------- UTILITIES ----------
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).replace(/\//g, '-').replace(/,/, '');
}

// ---------- KEYBOARD SHORTCUTS ----------
document.addEventListener('keydown', (e) => {
    // Enter key on welcome screen
    if (document.getElementById('welcomeScreen').style.display !== 'none' && !document.getElementById('welcomeScreen').classList.contains('hidden') && e.key === 'Enter') {
        enterApp();
    }
    
    // Number keys for navigation (when not in input)
    if (!['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) {
        if (e.key === '1') showDashboard('add');
        if (e.key === '2') showDashboard('list');
        if (e.key === '3') showDashboard('search');
        if (e.key === '4') showDashboard('stats');
    }
    
    // Enter key on add task form
    if (!document.getElementById('addDashboard').classList.contains('hidden') && e.key === 'Enter' && e.target.id === 'taskTitle') {
        addTask();
    }
    
    // Enter key on search
    if (!document.getElementById('searchDashboard').classList.contains('hidden') && e.key === 'Enter' && e.target.id === 'searchKeyword') {
        searchTasks();
    }
});
