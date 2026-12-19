(function () {
      const STORAGE_KEYS = {
        TASKS: 'taskflow_tasks_v1',
        CATEGORIES: 'taskflow_categories_v1',
        SETTINGS: 'taskflow_settings_v1',
        PROFILE: 'taskflow_profile_v1'
      };

      const DEFAULT_CATEGORIES = [
        { id: 'cat-dev', name: 'Development', color: '#5BE58A' },
        { id: 'cat-design', name: 'Design', color: '#58B4FF' },
        { id: 'cat-startup', name: 'Startup', color: '#FF5C5C' },
        { id: 'cat-study', name: 'Study', color: '#F5C344' },
        { id: 'cat-personal', name: 'Personal', color: '#B68CFF' }
      ];

      function getRelativeDate(offsetDays) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        return d.toISOString().split('T')[0];
      }

      const DEFAULT_TASKS = [

        {
          id: 't-1',
          title: 'Finish the landing page',
          description: 'Refine hero typography, responsive breakpoints, and conversion CTA sections.',
          category: 'Design',
          priority: 'medium',
          status: 'pending',
          dueDate: getRelativeDate(2),
          createdAt: Date.now() - 1000 * 60 * 60 * 24
        },
        {
          id: 't-2',
          title: 'Learn React hooks',
          description: 'Practice custom hooks, useMemo, and useCallback patterns with clean examples.',
          category: 'Study',
          priority: 'medium',
          status: 'pending',
          dueDate: getRelativeDate(4),
          createdAt: Date.now() - 1000 * 60 * 60 * 23
        },
        {
          id: 't-3',
          title: 'Buy groceries',
          description: 'Pick up fresh vegetables, coffee beans, oats, and healthy snacks for the week.',
          category: 'Personal',
          priority: 'low',
          status: 'pending',
          dueDate: getRelativeDate(1),
          createdAt: Date.now() - 1000 * 60 * 60 * 22
        },
        {
          id: 't-4',
          title: 'Plan next project idea',
          description: 'Outline MVP scope, user pain points, and monetization model for Q1 launch.',
          category: 'Startup',
          priority: 'low',
          status: 'pending',
          dueDate: getRelativeDate(6),
          createdAt: Date.now() - 1000 * 60 * 60 * 21
        },

        {
          id: 't-5',
          title: 'Build TaskFlow API',
          description: 'Implement REST endpoints for task filtering, batch updates, and user workspaces.',
          category: 'Development',
          priority: 'medium',
          status: 'in-progress',
          dueDate: getRelativeDate(1),
          createdAt: Date.now() - 1000 * 60 * 60 * 18
        },
        {
          id: 't-6',
          title: 'Design dashboard UI',
          description: 'Craft dark glassmorphism cards, Kanban columns, and micro-interactions.',
          category: 'Design',
          priority: 'medium',
          status: 'in-progress',
          dueDate: getRelativeDate(0),
          createdAt: Date.now() - 1000 * 60 * 60 * 17
        },
        {
          id: 't-7',
          title: 'Fix mobile layout',
          description: 'Ensure smooth drawer navigation and single-column stacking on small screens.',
          category: 'Development',
          priority: 'low',
          status: 'in-progress',
          dueDate: getRelativeDate(2),
          createdAt: Date.now() - 1000 * 60 * 60 * 16
        },

        {
          id: 't-8',
          title: 'Setup project repository',
          description: 'Initialize Git repository, branch protection rules, and CI lint workflow.',
          category: 'Development',
          priority: 'low',
          status: 'completed',
          dueDate: getRelativeDate(-6),
          createdAt: Date.now() - 1000 * 60 * 60 * 90
        },
        {
          id: 't-9',
          title: 'Create database',
          description: 'Design normalized schema for tasks, categories, tags, and activity logs.',
          category: 'Development',
          priority: 'medium',
          status: 'completed',
          dueDate: getRelativeDate(-5),
          createdAt: Date.now() - 1000 * 60 * 60 * 80
        },
        {
          id: 't-10',
          title: 'Add authentication',
          description: 'Configure secure session tokens, password hashing, and protected routes.',
          category: 'Development',
          priority: 'medium',
          status: 'completed',
          dueDate: getRelativeDate(-4),
          createdAt: Date.now() - 1000 * 60 * 60 * 70
        },
        {
          id: 't-11',
          title: 'Write documentation',
          description: 'Document setup instructions, architecture overview, and keyboard shortcuts.',
          category: 'Development',
          priority: 'low',
          status: 'completed',
          dueDate: getRelativeDate(-3),
          createdAt: Date.now() - 1000 * 60 * 60 * 60
        },
        {
          id: 't-12',
          title: 'Test all features',
          description: 'Verify CRUD flows, LocalStorage persistence, and responsive layouts.',
          category: 'Development',
          priority: 'medium',
          status: 'completed',
          dueDate: getRelativeDate(-2),
          createdAt: Date.now() - 1000 * 60 * 60 * 50
        },
        {
          id: 't-13',
          title: 'Deploy to production',
          description: 'Configure edge CDN, SSL certificates, and zero-downtime release pipeline.',
          category: 'Startup',
          priority: 'medium',
          status: 'completed',
          dueDate: getRelativeDate(-1),
          createdAt: Date.now() - 1000 * 60 * 60 * 40
        },
        {
          id: 't-14',
          title: 'Share with friends',
          description: 'Send live demo link to early testers and collect actionable UI feedback.',
          category: 'Personal',
          priority: 'low',
          status: 'completed',
          dueDate: getRelativeDate(0),
          createdAt: Date.now() - 1000 * 60 * 60 * 30
        },

        {
          id: 't-15',
          title: 'Prepare for UzCombinator',
          description: 'Finalize 3-minute pitch, traction metrics, and live product demo walkthrough.',
          category: 'Startup',
          priority: 'high',
          status: 'in-progress',
          dueDate: getRelativeDate(1),
          createdAt: Date.now() - 1000 * 60 * 60 * 10
        },
        {
          id: 't-16',
          title: 'Study English (IELTS)',
          description: 'Complete timed Academic Reading & Writing Task 2 practice test.',
          category: 'Study',
          priority: 'high',
          status: 'pending',
          dueDate: getRelativeDate(3),
          createdAt: Date.now() - 1000 * 60 * 60 * 9
        }
      ];

      let state = {
        tasks: [],
        categories: [],
        settings: {
          theme: 'dark',
          defaultPriority: 'medium',
          notifications: true,
          sound: false
        },
        profile: {
          name: 'Abubakr Mirzaev',
          email: 'abubakr.mirzaev@taskflow.app',
          role: 'Product Builder & Software Developer'
        },
        filters: {
          search: '',
          status: 'all',
          priority: 'all',
          category: 'all',
          sort: 'newest',
          viewMode: 'grid'
        },
        myTasksFilters: {
          search: '',
          status: 'all',
          priority: 'all',
          sort: 'newest'
        },
        calendarDate: new Date(),
        draggedTaskId: null
      };

      function loadState() {
        try {
          const savedTasks = localStorage.getItem(STORAGE_KEYS.TASKS);
          const savedCats = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
          const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
          const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);

          state.tasks = savedTasks ? JSON.parse(savedTasks) : [...DEFAULT_TASKS];
          if (!Array.isArray(state.tasks) || state.tasks.length === 0) state.tasks = [...DEFAULT_TASKS];
          saveTasks();
          state.categories = savedCats ? JSON.parse(savedCats) : [...DEFAULT_CATEGORIES];
          if (savedSettings) state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
          if (savedProfile) state.profile = { ...state.profile, ...JSON.parse(savedProfile) };
        } catch (e) {
          state.tasks = [...DEFAULT_TASKS];
          state.categories = [...DEFAULT_CATEGORIES];
        }
      }

      function saveTasks() {
        localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(state.tasks));
      }

      function saveCategories() {
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(state.categories));
      }

      function saveSettings() {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
      }

      function saveProfile() {
        localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
      }

      function showToast(message) {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i data-lucide="check-circle-2" style="width:17px;height:17px;color:var(--accent);"></i><span>${escapeHTML(message)}</span>`;
        container.appendChild(toast);
        lucide.createIcons({ root: toast });
        setTimeout(() => {
          toast.style.opacity = '0';
          toast.style.transform = 'translateY(8px)';
          toast.style.transition = 'all 0.2s ease';
          setTimeout(() => toast.remove(), 220);
        }, 2600);
      }

      function playCompleteTone() {
        if (!state.settings.sound) return;
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(587.33, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.22);
        } catch (e) {}
      }

      function escapeHTML(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function formatDate(dateStr) {
        if (!dateStr) return 'No due date';
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }

      function getCategoryColor(catName) {
        const found = state.categories.find(c => c.name.toLowerCase() === String(catName).toLowerCase());
        return found ? found.color : '#5BE58A';
      }

      function sortTasksList(tasks, sortBy) {
        const priorityRank = { high: 3, medium: 2, low: 1 };
        return [...tasks].sort((a, b) => {
          if (sortBy === 'priority') {
            return (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0);
          }
          if (sortBy === 'due-date') {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return a.dueDate.localeCompare(b.dueDate);
          }
          if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
          }
          return (b.createdAt || 0) - (a.createdAt || 0);
        });
      }

      function updateStatistics() {
        const total = state.tasks.length;
        const completed = state.tasks.filter(t => t.status === 'completed').length;
        const inProgress = state.tasks.filter(t => t.status === 'in-progress').length;
        const pending = state.tasks.filter(t => t.status === 'pending').length;
        const highPriority = state.tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length;

        document.getElementById('statTotal').textContent = total;
        document.getElementById('statCompleted').textContent = completed;
        document.getElementById('statInProgress').textContent = inProgress;
        document.getElementById('statHighPriority').textContent = highPriority;

        document.getElementById('navTaskCount').textContent = total;
        document.getElementById('tabCountAll').textContent = total;
        document.getElementById('tabCountPending').textContent = pending;
        document.getElementById('tabCountProgress').textContent = inProgress;
        document.getElementById('tabCountCompleted').textContent = completed;

        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
        document.getElementById('heroCompletionPct').textContent = `${pct}%`;
        document.getElementById('heroProgressFill').style.width = `${pct}%`;

        document.getElementById('profileTotalTasks').textContent = total;
        document.getElementById('profileCompletedTasks').textContent = completed;
        document.getElementById('profileEfficiency').textContent = `${pct}%`;
      }

      function syncCategoryDropdowns() {
        const filterSelect = document.getElementById('categoryFilter');
        const modalSelect = document.getElementById('taskCategoryInput');
        const currentFilter = filterSelect.value;
        const currentModal = modalSelect.value;

        filterSelect.innerHTML = `<option value="all">All Categories</option>` +
          state.categories.map(c => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join('');

        modalSelect.innerHTML = state.categories
          .map(c => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join('');

        if ([...filterSelect.options].some(o => o.value === currentFilter)) {
          filterSelect.value = currentFilter;
        }
        if ([...modalSelect.options].some(o => o.value === currentModal)) {
          modalSelect.value = currentModal;
        }
      }

      function createTaskCardElement(task) {
        const isCompleted = task.status === 'completed';
        const catColor = getCategoryColor(task.category);
        const card = document.createElement('div');
        card.className = `task-card ${isCompleted ? 'completed-card' : ''}`;
        card.setAttribute('draggable', 'true');
        card.dataset.id = task.id;

        card.innerHTML = `
          <div class="task-card-top">
            <div class="task-check-wrap">
              <button class="task-checkbox ${isCompleted ? 'checked' : ''}" data-action="toggle" aria-label="Mark task completed">
                <i data-lucide="check" style="width:13px;height:13px;stroke-width:3;"></i>
              </button>
              <div class="task-title">${escapeHTML(task.title)}</div>
            </div>
            <div class="task-menu-wrap">
              <button class="task-menu-btn" data-action="menu" aria-label="Task actions">
                <i data-lucide="more-vertical" style="width:16px;height:16px;"></i>
              </button>
              <div class="task-dropdown">
                <button class="dropdown-item" data-action="edit">
                  <i data-lucide="pencil" style="width:14px;height:14px;"></i>
                  <span>Edit</span>
                </button>
                <button class="dropdown-item danger" data-action="delete">
                  <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
          ${task.description ? `<p class="task-desc">${escapeHTML(task.description)}</p>` : ''}
          <div class="task-card-footer">
            <div class="badge-group">
              <span class="badge badge-category">
                <span style="width:6px;height:6px;border-radius:50%;background:${catColor};"></span>
                ${escapeHTML(task.category)}
              </span>
              <span class="badge badge-priority-${task.priority}">
                ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            </div>
            <span class="task-date">
              <i data-lucide="calendar" style="width:12px;height:12px;"></i>
              ${formatDate(task.dueDate)}
            </span>
          </div>
        `;

        card.addEventListener('dragstart', () => {
          state.draggedTaskId = task.id;
          card.classList.add('dragging');
        });
        card.addEventListener('dragend', () => {
          state.draggedTaskId = null;
          card.classList.remove('dragging');
        });

        card.querySelector('[data-action="toggle"]').addEventListener('click', (e) => {
          e.stopPropagation();
          toggleTaskComplete(task.id);
        });

        const menuBtn = card.querySelector('[data-action="menu"]');
        const dropdown = card.querySelector('.task-dropdown');
        menuBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeAllDropdowns();
          dropdown.classList.toggle('open');
        });

        card.querySelector('[data-action="edit"]').addEventListener('click', (e) => {
          e.stopPropagation();
          closeAllDropdowns();
          openTaskModal(task);
        });

        card.querySelector('[data-action="delete"]').addEventListener('click', (e) => {
          e.stopPropagation();
          closeAllDropdowns();
          deleteTask(task.id);
        });

        return card;
      }

      function createListRowElement(task) {
        const isCompleted = task.status === 'completed';
        const catColor = getCategoryColor(task.category);
        const row = document.createElement('div');
        row.className = `list-task-row ${isCompleted ? 'completed-card' : ''}`;

        const statusLabel = task.status === 'in-progress' ? 'In Progress' : task.status.charAt(0).toUpperCase() + task.status.slice(1);

        row.innerHTML = `
          <button class="task-checkbox ${isCompleted ? 'checked' : ''}" data-action="toggle" aria-label="Toggle completion">
            <i data-lucide="check" style="width:13px;height:13px;stroke-width:3;"></i>
          </button>
          <div style="min-width:0;">
            <div class="task-title">${escapeHTML(task.title)}</div>
            ${task.description ? `<div style="font-size:0.78rem;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${escapeHTML(task.description)}</div>` : ''}
          </div>
          <span class="badge badge-category list-hide-md">
            <span style="width:6px;height:6px;border-radius:50%;background:${catColor};"></span>
            ${escapeHTML(task.category)}
          </span>
          <span class="status-pill status-${task.status} list-hide-md">${statusLabel}</span>
          <span class="badge badge-priority-${task.priority}">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
          <div style="display:flex;align-items:center;gap:6px;">
            <button class="task-menu-btn" data-action="edit" title="Edit task">
              <i data-lucide="pencil" style="width:15px;height:15px;"></i>
            </button>
            <button class="task-menu-btn" data-action="delete" title="Delete task" style="color:var(--priority-high);">
              <i data-lucide="trash-2" style="width:15px;height:15px;"></i>
            </button>
          </div>
        `;

        row.querySelector('[data-action="toggle"]').addEventListener('click', () => toggleTaskComplete(task.id));
        row.querySelector('[data-action="edit"]').addEventListener('click', () => openTaskModal(task));
        row.querySelector('[data-action="delete"]').addEventListener('click', () => deleteTask(task.id));

        return row;
      }

      function getFilteredDashboardTasks() {
        const { search, status, priority, category, sort } = state.filters;
        const q = search.trim().toLowerCase();

        const filtered = state.tasks.filter(t => {
          const matchesSearch = !q ||
            t.title.toLowerCase().includes(q) ||
            (t.description && t.description.toLowerCase().includes(q)) ||
            t.category.toLowerCase().includes(q);
          const matchesStatus = status === 'all' || t.status === status;
          const matchesPriority = priority === 'all' || t.priority === priority;
          const matchesCategory = category === 'all' || t.category === category;
          return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
        });

        return sortTasksList(filtered, sort);
      }

      function renderDashboard() {
        const tasks = getFilteredDashboardTasks();
        const kanbanContainer = document.getElementById('kanbanViewContainer');
        const listContainer = document.getElementById('listViewContainer');

        if (state.filters.viewMode === 'list') {
          kanbanContainer.style.display = 'none';
          listContainer.style.display = 'flex';
          listContainer.innerHTML = '';
          if (tasks.length === 0) {
            listContainer.innerHTML = `<div class="empty-state"><i data-lucide="inbox" style="width:28px;height:28px;"></i><p>No tasks match your current filters.</p></div>`;
          } else {
            tasks.forEach(t => listContainer.appendChild(createListRowElement(t)));
          }
          lucide.createIcons({ root: listContainer });
          return;
        }

        kanbanContainer.style.display = 'grid';
        listContainer.style.display = 'none';

        const highPriorityTasks = tasks.filter(t => t.priority === 'high' && t.status !== 'completed');
        const highIds = new Set(highPriorityTasks.map(t => t.id));

        const pendingTasks = tasks.filter(t => t.status === 'pending' && !highIds.has(t.id));
        const inProgressTasks = tasks.filter(t => t.status === 'in-progress' && !highIds.has(t.id));
        const completedTasks = tasks.filter(t => t.status === 'completed');

        const columns = [
          { id: 'col-pending', countId: 'colCountPending', items: pendingTasks },
          { id: 'col-in-progress', countId: 'colCountProgress', items: inProgressTasks },
          { id: 'col-completed', countId: 'colCountCompleted', items: completedTasks },
          { id: 'col-high-priority', countId: 'colCountHigh', items: highPriorityTasks }
        ];

        columns.forEach(col => {
          const el = document.getElementById(col.id);
          const countEl = document.getElementById(col.countId);
          el.innerHTML = '';
          countEl.textContent = col.items.length;

          if (col.items.length === 0) {
            el.innerHTML = `<div class="empty-state"><p>No tasks here</p></div>`;
          } else {
            col.items.forEach(task => el.appendChild(createTaskCardElement(task)));
          }
        });

        lucide.createIcons({ root: kanbanContainer });
      }

      function renderMyTasks() {
        const container = document.getElementById('myTasksListContainer');
        const { search, status, priority, sort } = state.myTasksFilters;
        const q = (search || state.filters.search).trim().toLowerCase();

        const filtered = state.tasks.filter(t => {
          const matchesSearch = !q ||
            t.title.toLowerCase().includes(q) ||
            (t.description && t.description.toLowerCase().includes(q)) ||
            t.category.toLowerCase().includes(q);
          const matchesStatus = status === 'all' || t.status === status;
          const matchesPriority = priority === 'all' || t.priority === priority;
          return matchesSearch && matchesStatus && matchesPriority;
        });

        const sorted = sortTasksList(filtered, sort);
        container.innerHTML = '';
        if (sorted.length === 0) {
          container.innerHTML = `<div class="empty-state"><i data-lucide="search-x" style="width:28px;height:28px;"></i><p>No tasks found matching your criteria.</p></div>`;
        } else {
          sorted.forEach(task => container.appendChild(createListRowElement(task)));
        }
        lucide.createIcons({ root: container });
      }

      function renderCategories() {
        const grid = document.getElementById('categoriesGrid');
        grid.innerHTML = '';
        const total = Math.max(state.tasks.length, 1);

        state.categories.forEach(cat => {
          const count = state.tasks.filter(t => t.category.toLowerCase() === cat.name.toLowerCase()).length;
          const pct = Math.round((count / total) * 100);

          const card = document.createElement('div');
          card.className = 'category-card';
          card.innerHTML = `
            <div>
              <div class="category-card-top">
                <div class="category-swatch" style="background:${cat.color}22;color:${cat.color};border:1px solid ${cat.color}44;">
                  <i data-lucide="folder" style="width:20px;height:20px;"></i>
                </div>
                <span class="badge badge-category">${count} ${count === 1 ? 'task' : 'tasks'}</span>
              </div>
              <h3>${escapeHTML(cat.name)}</h3>
              <p>${pct}% of total workspace workload</p>
            </div>
            <div class="category-bar">
              <div class="category-bar-fill" style="width:${pct}%;background:${cat.color};"></div>
            </div>
          `;
          grid.appendChild(card);
        });

        lucide.createIcons({ root: grid });
      }

      function renderCalendar() {
        const grid = document.getElementById('calendarDaysGrid');
        const label = document.getElementById('calendarMonthLabel');
        const year = state.calendarDate.getFullYear();
        const month = state.calendarDate.getMonth();

        label.textContent = new Date(year, month, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();
        const todayStr = new Date().toISOString().split('T')[0];

        grid.innerHTML = '';

        for (let i = firstDayOfMonth - 1; i >= 0; i--) {
          const dayNum = daysInPrevMonth - i;
          const cell = document.createElement('div');
          cell.className = 'calendar-day other-month';
          cell.innerHTML = `<div class="calendar-day-num"><span>${dayNum}</span></div>`;
          grid.appendChild(cell);
        }

        for (let d = 1; d <= daysInMonth; d++) {
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const dayTasks = state.tasks.filter(t => t.dueDate === dateStr);
          const isToday = dateStr === todayStr;

          const cell = document.createElement('div');
          cell.className = `calendar-day ${isToday ? 'today' : ''}`;
          cell.innerHTML = `<div class="calendar-day-num"><span>${d}</span></div>`;

          dayTasks.forEach(task => {
            const chip = document.createElement('div');
            chip.className = `calendar-task-chip ${task.priority === 'high' ? 'high' : ''}`;
            chip.textContent = task.title;
            chip.title = `${task.title} (${task.priority})`;
            chip.addEventListener('click', () => openTaskModal(task));
            cell.appendChild(chip);
          });

          grid.appendChild(cell);
        }

        const totalCells = firstDayOfMonth + daysInMonth;
        const remainder = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
        for (let i = 1; i <= remainder; i++) {
          const cell = document.createElement('div');
          cell.className = 'calendar-day other-month';
          cell.innerHTML = `<div class="calendar-day-num"><span>${i}</span></div>`;
          grid.appendChild(cell);
        }
      }

      function renderAll() {
        updateStatistics();
        syncCategoryDropdowns();
        renderDashboard();
        renderMyTasks();
      }

      function toggleTaskComplete(id) {
        const task = state.tasks.find(t => t.id === id);
        if (!task) return;
        if (task.status === 'completed') {
          task.status = 'pending';
          showToast('Task reopened');
        } else {
          task.status = 'completed';
          playCompleteTone();
          showToast('Task completed!');
        }
        saveTasks();
        renderAll();
      }

      function deleteTask(id) {
        state.tasks = state.tasks.filter(t => t.id !== id);
        saveTasks();
        renderAll();
        showToast('Task deleted');
      }

      function openTaskModal(task = null, presetColumn = null) {
        const backdrop = document.getElementById('taskModalBackdrop');
        const modalTitle = document.getElementById('modalTitle');
        const idInput = document.getElementById('taskIdInput');
        const titleInput = document.getElementById('taskTitleInput');
        const descInput = document.getElementById('taskDescInput');
        const catInput = document.getElementById('taskCategoryInput');
        const prioInput = document.getElementById('taskPriorityInput');
        const statusInput = document.getElementById('taskStatusInput');
        const dateInput = document.getElementById('taskDueDateInput');
        const titleError = document.getElementById('titleError');

        titleError.classList.remove('visible');
        syncCategoryDropdowns();

        if (task) {
          modalTitle.textContent = 'Edit Task';
          idInput.value = task.id;
          titleInput.value = task.title;
          descInput.value = task.description || '';
          catInput.value = task.category || state.categories[0]?.name || 'Development';
          prioInput.value = task.priority || 'medium';
          statusInput.value = task.status || 'pending';
          dateInput.value = task.dueDate || '';
        } else {
          modalTitle.textContent = 'Create New Task';
          idInput.value = '';
          titleInput.value = '';
          descInput.value = '';
          catInput.value = state.categories[0]?.name || 'Development';
          prioInput.value = presetColumn === 'high-priority' ? 'high' : state.settings.defaultPriority;
          statusInput.value = (presetColumn && presetColumn !== 'high-priority') ? presetColumn : 'pending';
          dateInput.value = getRelativeDate(1);
        }

        backdrop.classList.add('open');
        setTimeout(() => titleInput.focus(), 60);
      }

      function closeTaskModal() {
        document.getElementById('taskModalBackdrop').classList.remove('open');
      }

      function closeAllDropdowns() {
        document.querySelectorAll('.task-dropdown.open').forEach(d => d.classList.remove('open'));
      }

      function switchSection(sectionName) {
        document.querySelectorAll('.nav-item').forEach(item => {
          item.classList.toggle('active', item.dataset.nav === sectionName);
        });
        document.querySelectorAll('.view-section').forEach(sec => {
          sec.classList.toggle('active', sec.id === `view-${sectionName}`);
        });
        closeSidebarMobile();
      }

      function closeSidebarMobile() {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.remove('open');
      }

      function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const themeToggle = document.getElementById('themeToggleCheckbox');
        if (themeToggle) themeToggle.checked = theme === 'dark';
      }

      function applyProfileUI() {
        const initials = state.profile.name
          .split(' ')
          .map(p => p[0])
          .join('')
          .toUpperCase()
          .slice(0, 2) || 'AM';

        document.querySelectorAll('.user-avatar, .profile-avatar-lg').forEach(el => {
          el.textContent = initials;
        });
        document.querySelector('.user-name').textContent = state.profile.name;
        document.getElementById('profileDisplayName').textContent = state.profile.name;
        document.getElementById('profileDisplayRole').textContent = state.profile.role;
        document.getElementById('profileNameInput').value = state.profile.name;
        document.getElementById('profileEmailInput').value = state.profile.email;
        document.getElementById('profileRoleInput').value = state.profile.role;
      }

      function bindEvents() {

        document.querySelectorAll('[data-nav]').forEach(el => {
          el.addEventListener('click', (e) => {
            e.preventDefault();
            switchSection(el.dataset.nav);
          });
        });

        document.getElementById('mobileMenuBtn').addEventListener('click', () => {
          document.getElementById('sidebar').classList.add('open');
          document.getElementById('sidebarOverlay').classList.add('open');
        });
        document.getElementById('sidebarCloseBtn').addEventListener('click', closeSidebarMobile);
        document.getElementById('sidebarOverlay').addEventListener('click', closeSidebarMobile);

        const globalSearch = document.getElementById('globalSearchInput');
        globalSearch.addEventListener('input', (e) => {
          state.filters.search = e.target.value;
          renderDashboard();
          renderMyTasks();
        });

        document.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            closeTaskModal();
            closeAllDropdowns();
            document.getElementById('notifPopover').classList.remove('open');
          }
          if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
            globalSearch.focus();
          }
        });

        const notifBtn = document.getElementById('notifBtn');
        const notifPopover = document.getElementById('notifPopover');
        notifBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          notifPopover.classList.toggle('open');
        });
        document.getElementById('clearNotifBtn').addEventListener('click', () => {
          document.getElementById('notifDot').style.display = 'none';
          notifPopover.classList.remove('open');
          showToast('All notifications marked as read');
        });

        document.addEventListener('click', () => {
          closeAllDropdowns();
          notifPopover.classList.remove('open');
        });

        document.getElementById('newTaskTopBtn').addEventListener('click', () => openTaskModal());
        document.getElementById('myTasksAddBtn').addEventListener('click', () => openTaskModal());

        document.querySelectorAll('[data-add-column]').forEach(btn => {
          btn.addEventListener('click', () => openTaskModal(null, btn.dataset.addColumn));
        });

        document.getElementById('upgradeBtn').addEventListener('click', () => {
          showToast('TaskFlow Pro trial activated for Abubakr Mirzaev!');
        });
        document.getElementById('profileUpgradeBtn').addEventListener('click', () => {
          showToast('TaskFlow Pro trial activated for Abubakr Mirzaev!');
        });

        document.querySelectorAll('#statusFilterTabs .filter-tab').forEach(tab => {
          tab.addEventListener('click', () => {
            document.querySelectorAll('#statusFilterTabs .filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.filters.status = tab.dataset.status;
            renderDashboard();
          });
        });

        document.getElementById('priorityFilter').addEventListener('change', (e) => {
          state.filters.priority = e.target.value;
          renderDashboard();
        });

        document.getElementById('categoryFilter').addEventListener('change', (e) => {
          state.filters.category = e.target.value;
          renderDashboard();
        });

        document.getElementById('sortFilter').addEventListener('change', (e) => {
          state.filters.sort = e.target.value;
          renderDashboard();
        });

        const gridViewBtn = document.getElementById('gridViewBtn');
        const listViewBtn = document.getElementById('listViewBtn');
        gridViewBtn.addEventListener('click', () => {
          state.filters.viewMode = 'grid';
          gridViewBtn.classList.add('active');
          listViewBtn.classList.remove('active');
          renderDashboard();
        });
        listViewBtn.addEventListener('click', () => {
          state.filters.viewMode = 'list';
          listViewBtn.classList.add('active');
          gridViewBtn.classList.remove('active');
          renderDashboard();
        });

        document.querySelectorAll('.kanban-column').forEach(col => {
          col.addEventListener('dragover', (e) => {
            e.preventDefault();
            col.classList.add('drag-over');
          });
          col.addEventListener('dragleave', () => {
            col.classList.remove('drag-over');
          });
          col.addEventListener('drop', (e) => {
            e.preventDefault();
            col.classList.remove('drag-over');
            if (!state.draggedTaskId) return;
            const task = state.tasks.find(t => t.id === state.draggedTaskId);
            if (!task) return;
            const targetCol = col.dataset.column;
            if (targetCol === 'high-priority') {
              task.priority = 'high';
              if (task.status === 'completed') task.status = 'pending';
            } else {
              task.status = targetCol;
              if (task.priority === 'high' && targetCol !== 'completed') {
                task.priority = 'medium';
              }
            }
            saveTasks();
            renderAll();
            showToast('Task updated');
          });
        });

        const backdrop = document.getElementById('taskModalBackdrop');
        backdrop.addEventListener('click', (e) => {
          if (e.target === backdrop) closeTaskModal();
        });
        document.getElementById('modalCloseBtn').addEventListener('click', closeTaskModal);
        document.getElementById('modalCancelBtn').addEventListener('click', closeTaskModal);

        document.getElementById('taskForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const titleVal = document.getElementById('taskTitleInput').value.trim();
          const titleError = document.getElementById('titleError');

          if (!titleVal) {
            titleError.classList.add('visible');
            document.getElementById('taskTitleInput').focus();
            return;
          }
          titleError.classList.remove('visible');

          const existingId = document.getElementById('taskIdInput').value;
          const payload = {
            title: titleVal,
            description: document.getElementById('taskDescInput').value.trim(),
            category: document.getElementById('taskCategoryInput').value,
            priority: document.getElementById('taskPriorityInput').value,
            status: document.getElementById('taskStatusInput').value,
            dueDate: document.getElementById('taskDueDateInput').value
          };

          if (existingId) {
            const idx = state.tasks.findIndex(t => t.id === existingId);
            if (idx !== -1) {
              state.tasks[idx] = { ...state.tasks[idx], ...payload };
              showToast('Task updated successfully');
            }
          } else {
            state.tasks.unshift({
              id: 't-' + Date.now(),
              ...payload,
              createdAt: Date.now()
            });
            showToast('New task created');
          }

          saveTasks();
          renderAll();
          closeTaskModal();
        });

        document.getElementById('myTasksSearch').addEventListener('input', (e) => {
          state.myTasksFilters.search = e.target.value;
          renderMyTasks();
        });
        document.getElementById('myTasksStatusFilter').addEventListener('change', (e) => {
          state.myTasksFilters.status = e.target.value;
          renderMyTasks();
        });
        document.getElementById('myTasksPriorityFilter').addEventListener('change', (e) => {
          state.myTasksFilters.priority = e.target.value;
          renderMyTasks();
        });
        document.getElementById('myTasksSort').addEventListener('change', (e) => {
          state.myTasksFilters.sort = e.target.value;
          renderMyTasks();
        });

        document.getElementById('addCategoryForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const nameInput = document.getElementById('newCategoryName');
          const colorInput = document.getElementById('newCategoryColor');
          const name = nameInput.value.trim();
          if (!name) return;

          if (state.categories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
            showToast('Category already exists');
            return;
          }

          state.categories.push({
            id: 'cat-' + Date.now(),
            name,
            color: colorInput.value
          });
          nameInput.value = '';
          saveCategories();
          renderAll();
          showToast(`Category "${name}" added`);
        });

        document.getElementById('prevMonthBtn').addEventListener('click', () => {
          state.calendarDate.setMonth(state.calendarDate.getMonth() - 1);
          renderCalendar();
        });
        document.getElementById('nextMonthBtn').addEventListener('click', () => {
          state.calendarDate.setMonth(state.calendarDate.getMonth() + 1);
          renderCalendar();
        });
        document.getElementById('todayMonthBtn').addEventListener('click', () => {
          state.calendarDate = new Date();
          renderCalendar();
        });

        document.getElementById('themeToggleCheckbox').addEventListener('change', (e) => {
          state.settings.theme = e.target.checked ? 'dark' : 'light';
          applyTheme(state.settings.theme);
          saveSettings();
          showToast(`Switched to ${state.settings.theme} mode`);
        });

        document.getElementById('defaultPrioritySelect').addEventListener('change', (e) => {
          state.settings.defaultPriority = e.target.value;
          saveSettings();
          showToast('Default priority saved');
        });

        document.getElementById('notifPrefCheckbox').addEventListener('change', (e) => {
          state.settings.notifications = e.target.checked;
          saveSettings();
        });

        document.getElementById('soundPrefCheckbox').addEventListener('change', (e) => {
          state.settings.sound = e.target.checked;
          saveSettings();
          if (e.target.checked) playCompleteTone();
        });

        document.getElementById('clearCompletedBtn').addEventListener('click', () => {
          const before = state.tasks.length;
          state.tasks = state.tasks.filter(t => t.status !== 'completed');
          const removed = before - state.tasks.length;
          saveTasks();
          renderAll();
          showToast(removed > 0 ? `Cleared ${removed} completed tasks` : 'No completed tasks to clear');
        });

        document.getElementById('profileForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('profileNameInput').value.trim();
          const email = document.getElementById('profileEmailInput').value.trim();
          const role = document.getElementById('profileRoleInput').value.trim();
          if (!name || !email) return;

          state.profile = { name, email, role };
          saveProfile();
          applyProfileUI();
          showToast('Profile updated');
        });
      }

      function init() {
        loadState();
        applyTheme(state.settings.theme);
        applyProfileUI();
        bindEvents();
        renderAll();
        lucide.createIcons();


      }

      window.addEventListener('DOMContentLoaded', init);
    })();
