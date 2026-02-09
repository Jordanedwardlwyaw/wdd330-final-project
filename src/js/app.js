import { TaskManager } from './taskManager.js'; // Points to the same folder

class TaskApp {
    constructor() {
        this.taskManager = new TaskManager(); //
        this.currentFilter = 'all'; //
        this.initializeEventListeners(); //
        this.render(); //
    }

    initializeEventListeners() {
        // Task form submission
        const taskForm = document.getElementById('task-form');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddTask();
            });
        }

        // Filter buttons: Completed
        const completedTab = document.getElementById('completed-tab');
        if (completedTab) {
            completedTab.addEventListener('click', (e) => {
                e.preventDefault();
                this.setFilter('completed');
            });
        }

        // Filter buttons: Pending
        const pendingTab = document.getElementById('pending-tab');
        if (pendingTab) {
            pendingTab.addEventListener('click', (e) => {
                e.preventDefault();
                this.setFilter('pending');
            });
        }

        // All tasks filter (navigation links)
        const allTab = document.querySelector('.nav-links a');
        if (allTab) {
            allTab.addEventListener('click', (e) => {
                e.preventDefault();
                this.setFilter('all');
            });
        }
    }

    handleAddTask() {
        const titleInput = document.getElementById('task-title');
        const descriptionInput = document.getElementById('task-description');
        const prioritySelect = document.getElementById('task-priority');

        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();
        const priority = prioritySelect.value;

        if (title) {
            this.taskManager.addTask(title, description, priority); //
            titleInput.value = '';
            descriptionInput.value = '';
            this.render(); //
        }
    }

    setFilter(filter) {
        this.currentFilter = filter; //
        
        // Update active nav link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
        });
        
        if (filter === 'all') {
            document.querySelector('.nav-links a').classList.add('active');
        } else {
            const activeTab = document.getElementById(`${filter}-tab`);
            if (activeTab) activeTab.classList.add('active');
        }
        
        this.render(); //
    }

    render() {
        this.renderTasks(); //
        this.renderStats(); //
    }

    renderTasks() {
        const container = document.getElementById('tasks-container');
        if (!container) return;

        let tasks = [];
        switch (this.currentFilter) {
            case 'completed':
                tasks = this.taskManager.getCompletedTasks(); //
                break;
            case 'pending':
                tasks = this.taskManager.getPendingTasks(); //
                break;
            default:
                tasks = this.taskManager.getAllTasks(); //
        }

        if (tasks.length === 0) {
            container.innerHTML = this.getEmptyStateHTML(); //
            return;
        }

        container.innerHTML = tasks.map(task => this.getTaskHTML(task)).join('');
        
        // Re-attach event listeners to the new DOM elements
        tasks.forEach(task => {
            const completeBtn = document.getElementById(`complete-${task.id}`);
            const deleteBtn = document.getElementById(`delete-${task.id}`);

            if (completeBtn) {
                completeBtn.addEventListener('click', () => {
                    this.taskManager.toggleTaskCompletion(task.id); //
                    this.render();
                });
            }

            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => {
                    this.taskManager.deleteTask(task.id); //
                    this.render();
                });
            }
        });
    }

    renderStats() {
        const stats = this.taskManager.getStats(); //
        
        const totalEl = document.getElementById('total-count');
        const completedEl = document.getElementById('completed-count');
        const pendingEl = document.getElementById('pending-count');

        if (totalEl) totalEl.textContent = stats.total;
        if (completedEl) completedEl.textContent = stats.completed;
        if (pendingEl) pendingEl.textContent = stats.pending;
    }

    getTaskHTML(task) {
        const completedClass = task.completed ? 'completed' : '';
        const priorityClass = `priority-${task.priority}`;
        const date = new Date(task.createdAt).toLocaleDateString();
        
        return `
            <div class="task-item ${completedClass} ${task.priority}-priority" data-task-id="${task.id}">
                <div class="task-header">
                    <div class="task-title">${task.title}</div>
                    <span class="task-priority ${priorityClass}">${task.priority}</span>
                </div>
                <div class="task-description">${task.description || 'No description'}</div>
                <div class="task-footer">
                    <div class="task-date">Created: ${date}</div>
                    <div class="task-actions">
                        <button class="btn ${task.completed ? 'btn-primary' : 'btn-success'}" id="complete-${task.id}">
                            ${task.completed ? 'Undo' : 'Complete'}
                        </button>
                        <button class="btn btn-danger" id="delete-${task.id}">Delete</button>
                    </div>
                </div>
            </div>
        `;
    }

    getEmptyStateHTML() {
        let message = 'No tasks found.';
        switch (this.currentFilter) {
            case 'completed': message = 'No completed tasks yet.'; break;
            case 'pending': message = 'No pending tasks. Great job!'; break;
            default: message = 'No tasks yet. Add your first task above!';
        }

        return `
            <div class="empty-state">
                <h3>${message}</h3>
                <p>Start by adding a new task using the form above.</p>
            </div>
        `;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    new TaskApp();
});