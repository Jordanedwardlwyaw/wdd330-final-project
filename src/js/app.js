import { TaskManager } from './taskManager.js';

class TaskApp {
    constructor() {
        this.taskManager = new TaskManager();
        this.currentFilter = 'all';
        this.initializeEventListeners();
        this.render();
    }

    initializeEventListeners() {
        // Task form submission
        document.getElementById('task-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddTask();
        });

        // Filter buttons
        document.getElementById('completed-tab').addEventListener('click', (e) => {
            e.preventDefault();
            this.setFilter('completed');
        });

        document.getElementById('pending-tab').addEventListener('click', (e) => {
            e.preventDefault();
            this.setFilter('pending');
        });

        // All tasks filter (navigation links)
        document.querySelector('.nav-links a.active').addEventListener('click', (e) => {
            e.preventDefault();
            this.setFilter('all');
        });
    }

    handleAddTask() {
        const titleInput = document.getElementById('task-title');
        const descriptionInput = document.getElementById('task-description');
        const prioritySelect = document.getElementById('task-priority');

        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();
        const priority = prioritySelect.value;

        if (title) {
            this.taskManager.addTask(title, description, priority);
            titleInput.value = '';
            descriptionInput.value = '';
            this.render();
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active nav link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
        });
        
        if (filter === 'all') {
            document.querySelector('.nav-links a').classList.add('active');
        } else {
            document.getElementById(`${filter}-tab`).classList.add('active');
        }
        
        this.render();
    }

    render() {
        this.renderTasks();
        this.renderStats();
    }

    renderTasks() {
        const container = document.getElementById('tasks-container');
        let tasks = [];

        switch (this.currentFilter) {
            case 'completed':
                tasks = this.taskManager.getCompletedTasks();
                break;
            case 'pending':
                tasks = this.taskManager.getPendingTasks();
                break;
            default:
                tasks = this.taskManager.getAllTasks();
        }

        if (tasks.length === 0) {
            container.innerHTML = this.getEmptyStateHTML();
            return;
        }

        container.innerHTML = tasks.map(task => this.getTaskHTML(task)).join('');
        
        // Add event listeners to task buttons
        tasks.forEach(task => {
            const completeBtn = document.getElementById(`complete-${task.id}`);
            const deleteBtn = document.getElementById(`delete-${task.id}`);

            if (completeBtn) {
                completeBtn.addEventListener('click', () => {
                    this.taskManager.toggleTaskCompletion(task.id);
                    this.render();
                });
            }

            if (deleteBtn) {
                deleteBtn.addEventListener('click', () => {
                    this.taskManager.deleteTask(task.id);
                    this.render();
                });
            }
        });
    }

    renderStats() {
        const stats = this.taskManager.getStats();
        
        document.getElementById('total-count').textContent = stats.total;
        document.getElementById('completed-count').textContent = stats.completed;
        document.getElementById('pending-count').textContent = stats.pending;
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
            case 'completed':
                message = 'No completed tasks yet.';
                break;
            case 'pending':
                message = 'No pending tasks. Great job!';
                break;
            default:
                message = 'No tasks yet. Add your first task above!';
        }

        return `
            <div class="empty-state">
                <h3>${message}</h3>
                <p>Start by adding a new task using the form above.</p>
            </div>
        `;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TaskApp();
});