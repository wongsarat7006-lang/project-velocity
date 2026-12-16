// Core Application Logic for Project Velocity Todo-List SPA

// Default Mock Data matching design files
const DEFAULT_TASKS = [
  {
    id: "task-1",
    title: "Update Documentation",
    desc: "Ensure all new API endpoints for the CRM expansion are documented in the internal wiki.",
    status: "Backlog",
    category: "Documentation",
    priority: "Low",
    dueDate: "2026-07-18",
    progress: 0,
    estimate: 4,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-2",
    title: "Refactor API",
    desc: "Optimize the legacy query structures to improve data retrieval speeds for customer records.",
    status: "Backlog",
    category: "Backend",
    priority: "Medium",
    dueDate: "2026-07-22",
    progress: 0,
    estimate: 12,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-3",
    title: "Login Page Redesign",
    desc: "Complete the Figma wireframes for the new SSO login flow and branding updates.",
    status: "To Do",
    category: "Design",
    priority: "High",
    dueDate: "2026-07-12",
    progress: 0,
    estimate: 8,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-4",
    title: "Database Migration",
    desc: "Schedule and execute the primary SQL to NoSQL migration for the activity log module.",
    status: "To Do",
    category: "Backend",
    priority: "Medium",
    dueDate: "2026-07-13",
    progress: 0,
    estimate: 6,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-5",
    title: "Mobile App Auth",
    desc: "Debugging OAuth handshake issues on the iOS client integration for Enterprise users.",
    status: "In Progress",
    category: "Security",
    priority: "High",
    dueDate: "2026-07-11",
    progress: 65,
    estimate: 16,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-6",
    title: "UI Kit Expansion",
    desc: "Developing new data visualization components for the dashboard analytics view.",
    status: "In Progress",
    category: "Design",
    priority: "Low",
    dueDate: "2026-07-14",
    progress: 40,
    estimate: 10,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-7",
    title: "Cloud Deployment",
    desc: "Scaling the Kubernetes cluster to handle increased traffic from the regional beta rollout.",
    status: "In Progress",
    category: "DevOps",
    priority: "Medium",
    dueDate: "2026-07-15",
    progress: 85,
    estimate: 8,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-8",
    title: "Security Audit",
    desc: "Final verification of the penetration testing results for the data encryption layer.",
    status: "In Review",
    category: "Security",
    priority: "High",
    dueDate: "2026-07-12",
    progress: 90,
    estimate: 16,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-9",
    title: "Stakeholder Interview",
    desc: "Conducted 12 interviews with regional sales heads to gather requirements for the new CRM.",
    status: "Done",
    category: "Research",
    priority: "Medium",
    dueDate: "2026-07-05",
    progress: 100,
    estimate: 20,
    archived: false,
    archiveDate: null
  },
  {
    id: "task-10",
    title: "Initial Wireframes",
    desc: "Low-fidelity mockups for the dashboard and customer profile views.",
    status: "Done",
    category: "Design",
    priority: "Low",
    dueDate: "2026-06-28",
    progress: 100,
    estimate: 10,
    archived: false,
    archiveDate: null
  }
];

const COLUMNS = ["Backlog", "To Do", "In Progress", "In Review", "Done"];

// Initialize State
let tasks = loadTasksFromStorage();

function loadTasksFromStorage() {
  const raw = localStorage.getItem("pv_tasks");
  if (!raw) return DEFAULT_TASKS;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_TASKS;
  } catch (err) {
    // Corrupted/invalid JSON in storage used to throw here and crash the
    // whole script before any listeners were attached, leaving a blank page.
    console.warn("Could not parse saved tasks, falling back to defaults.", err);
    return DEFAULT_TASKS;
  }
}

// Escape user-supplied text before it is inserted via innerHTML, since task
// title/description are free-text fields rendered straight into the DOM.
function escapeHTML(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
let activeView = "board";
let currentYear = 2026;
let currentMonth = 6; // July (0-indexed represents Jan=0, July=6)

// DOM Elements cache
const sideNavItems = document.querySelectorAll("#side-nav .nav-item");
const viewPanes = document.querySelectorAll(".view-pane");
const currentViewTitle = document.getElementById("current-view-title");
const globalSearch = document.getElementById("global-search");
const filterCategory = document.getElementById("filter-category");
const filterPriority = document.getElementById("filter-priority");

// Modal Elements
const taskModal = document.getElementById("task-modal");
const taskForm = document.getElementById("task-form");
const taskIdInput = document.getElementById("task-id");
const taskTitleInput = document.getElementById("task-title");
const taskDescInput = document.getElementById("task-desc");
const taskStatusInput = document.getElementById("task-status");
const taskCategoryInput = document.getElementById("task-category");
const taskPriorityInput = document.getElementById("task-priority");
const taskDueDateInput = document.getElementById("task-due-date");
const taskProgressInput = document.getElementById("task-progress");
const taskEstimateInput = document.getElementById("task-estimate");
const deleteBtn = document.getElementById("delete-task-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelModalBtn = document.getElementById("cancel-modal-btn");

// Global Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  setupNavigation();
  setupModalHandlers();
  setupFilterHandlers();
  setupThemeHandler();
  setupArchiveHandlers();
  
  // Mobile menu toggle logic
  const menuBtn = document.getElementById("mobile-menu-btn");
  const sidebar = document.getElementById("sidebar");
  const menuIcon = document.getElementById("menu-icon");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("-translate-x-full");
      const isClosed = sidebar.classList.contains("-translate-x-full");
      menuIcon.innerText = isClosed ? "menu" : "close";
    });
  }

  // Create task button bindings
  const createTaskBtns = [
    document.getElementById("sidebar-create-task-btn"),
    document.getElementById("header-create-task-btn")
  ];
  createTaskBtns.forEach(btn => {
    if (btn) btn.addEventListener("click", () => openModalForCreate());
  });

  // Render initial view
  renderView();
}

// ------------------ STATE PERSISTENCE ------------------
function saveState() {
  localStorage.setItem("pv_tasks", JSON.stringify(tasks));
  renderView();
}

// ------------------ THEME CONTROLLER ------------------
function setupThemeHandler() {
  const themeBtn = document.getElementById("toggle-dark-mode-btn");
  const darkIcon = document.getElementById("dark-mode-icon");
  const darkText = document.getElementById("dark-mode-text");

  // Load user preference
  const currentTheme = localStorage.getItem("pv_theme") || "light";
  document.documentElement.className = currentTheme;
  updateThemeUI(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      const newTheme = isDark ? "dark" : "light";
      document.documentElement.className = newTheme;
      localStorage.setItem("pv_theme", newTheme);
      updateThemeUI(newTheme);
    });
  }

  // Reset database button logic
  const clearBtn = document.getElementById("clear-data-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to reset the entire database to default tasks?")) {
        tasks = DEFAULT_TASKS;
        saveState();
      }
    });
  }
}

function updateThemeUI(theme) {
  const icon = document.getElementById("dark-mode-icon");
  const text = document.getElementById("dark-mode-text");
  if (icon && text) {
    if (theme === "dark") {
      icon.innerText = "light_mode";
      text.innerText = "Light Mode";
    } else {
      icon.innerText = "dark_mode";
      text.innerText = "Dark Mode";
    }
  }
}

// ------------------ ROUTING & NAVIGATION ------------------
function setupNavigation() {
  sideNavItems.forEach(item => {
    item.addEventListener("click", () => {
      // Remove active states
      sideNavItems.forEach(i => i.classList.remove("active"));
      // Add active state to clicked item
      item.classList.add("active");
      
      // Update Title & ViewPane
      activeView = item.getAttribute("data-view");
      const viewNames = {
        board: "Board View",
        backlog: "Sprint Backlog",
        calendar: "Team Calendar",
        analytics: "Project Analytics",
        archive: "Archived View"
      };
      currentViewTitle.innerText = viewNames[activeView] || "View";

      // Hide sidebar on mobile click
      const sidebar = document.getElementById("sidebar");
      const menuIcon = document.getElementById("menu-icon");
      if (sidebar && window.innerWidth < 768) {
        sidebar.classList.add("-translate-x-full");
        if (menuIcon) menuIcon.innerText = "menu";
      }

      renderView();
    });
  });
}

function renderView() {
  // Hide all view sections
  viewPanes.forEach(pane => pane.classList.add("hidden"));

  // Show target section
  const targetPane = document.getElementById(`view-pane-${activeView}`);
  if (targetPane) targetPane.classList.remove("hidden");

  // Render view-specific data
  if (activeView === "board") {
    renderBoard();
  } else if (activeView === "backlog") {
    renderBacklog();
  } else if (activeView === "calendar") {
    renderCalendar();
  } else if (activeView === "analytics") {
    renderAnalytics();
  } else if (activeView === "archive") {
    renderArchive();
  }
}

// ------------------ GET FILTERED TASKS ------------------
function getFilteredTasks(includeArchived = false) {
  const query = globalSearch.value.toLowerCase().trim();
  const category = filterCategory.value;
  const priority = filterPriority.value;

  return tasks.filter(task => {
    // Filter out archives unless requested
    if (task.archived !== includeArchived) return false;

    // Search query matches title or desc
    const matchesSearch = query === "" || 
      task.title.toLowerCase().includes(query) || 
      task.desc.toLowerCase().includes(query);

    // Dropdown filters
    const matchesCategory = category === "" || task.category === category;
    const matchesPriority = priority === "" || task.priority === priority;

    return matchesSearch && matchesCategory && matchesPriority;
  });
}

// ------------------ FILTER HANDLERS ------------------
function setupFilterHandlers() {
  globalSearch.addEventListener("input", () => renderView());
  filterCategory.addEventListener("change", () => renderView());
  filterPriority.addEventListener("change", () => renderView());

  // Search input expand/collapse animations
  globalSearch.addEventListener("focus", () => {
    globalSearch.classList.replace("w-64", "w-80");
  });
  globalSearch.addEventListener("blur", () => {
    globalSearch.classList.replace("w-80", "w-64");
  });
}

// ------------------ KANBAN BOARD CONTROLLER ------------------
function renderBoard() {
  const container = document.getElementById("board-columns-container");
  container.innerHTML = "";

  const activeTasks = getFilteredTasks(false);

  COLUMNS.forEach(colName => {
    const colTasks = activeTasks.filter(t => t.status === colName);
    
    // Create column wrapper
    const colDiv = document.createElement("div");
    colDiv.className = `w-[280px] sm:w-[300px] flex flex-col space-y-md shrink-0 p-1 rounded-xl`;
    
    // Add bottleneck design attributes to In Progress column (as requested in style mockup)
    const isBottleneck = colName === "In Progress" && colTasks.length >= 3;
    if (isBottleneck) {
      colDiv.className += " bottleneck-glow bg-error-container/5";
    }

    // Header Content
    let headerHTML = `
      <div class="flex items-center justify-between px-xs pt-xs">
        <div class="flex items-center space-x-sm">
          <h3 class="font-bold text-sm text-on-surface dark:text-zinc-300 ${isBottleneck ? 'text-error dark:text-red-400' : ''}">${colName}</h3>
          <span class="column-count px-2 py-0.5 bg-surface-container-highest dark:bg-zinc-800 text-on-surface-variant dark:text-zinc-400 rounded-full text-[10px] font-extrabold">${colTasks.length}</span>
          ${isBottleneck ? `
            <span class="flex items-center space-x-1 pulse-warning">
              <span class="material-symbols-outlined text-error text-[16px]" style="font-variation-settings: 'FILL' 1;">warning</span>
              <span class="text-error font-bold text-[9px] uppercase tracking-wide">Bottleneck</span>
            </span>
          ` : ''}
        </div>
      </div>
    `;

    // Tasks list wrapper
    const taskContainer = document.createElement("div");
    taskContainer.className = "kanban-column flex-1 flex flex-col space-y-3 mt-3";
    taskContainer.setAttribute("data-status", colName);

    // Populate Cards
    colTasks.forEach(task => {
      const card = document.createElement("div");
      card.className = "draggable-card bg-surface-container-lowest dark:bg-zinc-900 p-4 rounded-xl shadow-sm border border-outline-variant/30 dark:border-zinc-800 hover:shadow-md cursor-grab active:cursor-grabbing group";
      card.setAttribute("draggable", "true");
      card.setAttribute("data-id", task.id);

      // Card priority badge
      const priorityClass = `priority-${task.priority.toLowerCase()}`;
      
      // Card Category Tag helper
      const tagClass = `tag-${task.category.toLowerCase().replace(" ", "")}`;

      // Progress bar if in progress or has details
      const showProgress = task.status === "In Progress" || task.progress > 0;
      const progressHTML = showProgress ? `
        <div class="w-full bg-surface-container-high dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden mb-3 mt-2">
          <div class="bg-secondary dark:bg-[#adc6ff] h-full transition-all duration-300" style="width: ${task.progress}%;"></div>
        </div>
      ` : "";

      card.innerHTML = `
        <div class="flex items-center space-x-xs mb-2">
          <span class="px-2 py-0.5 text-[9px] font-bold rounded uppercase ${tagClass}">${task.category}</span>
          <span class="px-2 py-0.5 text-[9px] font-bold rounded uppercase ${priorityClass}">${task.priority} Priority</span>
        </div>
        <h4 class="font-bold text-sm text-on-surface dark:text-zinc-200 mb-1 group-hover:text-secondary dark:group-hover:text-[#adc6ff] transition-colors leading-tight">${escapeHTML(task.title)}</h4>
        <p class="text-xs text-on-surface-variant dark:text-zinc-400 line-clamp-2 leading-relaxed mb-3">${task.desc ? escapeHTML(task.desc) : "No description provided."}</p>
        ${progressHTML}
        <div class="flex items-center justify-between mt-2 pt-2 border-t border-outline-variant/10 dark:border-zinc-800 text-[11px] text-on-surface-variant dark:text-zinc-500">
          <div class="flex items-center gap-1 font-medium">
            <span class="material-symbols-outlined text-[14px]">calendar_today</span>
            <span>${formatDateLabel(task.dueDate)}</span>
          </div>
          <div class="flex items-center space-x-2">
            ${task.estimate ? `<div class="flex items-center"><span class="material-symbols-outlined text-[14px] mr-0.5">schedule</span><span>${task.estimate}h</span></div>` : ""}
            ${task.status === "Done" ? `<span class="material-symbols-outlined text-green-500 text-[18px]" style="font-variation-settings: 'FILL' 1;">check_circle</span>` : ""}
          </div>
        </div>
      `;

      // Event handlers for modal opening & double-click edits
      card.addEventListener("dblclick", () => openModalForEdit(task.id));
      card.addEventListener("click", (e) => {
        // Prevent trigger if they are dragging
        if (!card.classList.contains("dragging")) {
          // Normal click can select or preview, double click edits. Let's make click open edit modal for user-friendliness.
          openModalForEdit(task.id);
        }
      });

      // Drag mechanics
      card.addEventListener("dragstart", (e) => {
        card.classList.add("dragging");
        e.dataTransfer.setData("text/plain", task.id);
      });

      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        updateCounts();
      });

      taskContainer.appendChild(card);
    });

    // Add task quick link at column bottom
    const addCardBtn = document.createElement("button");
    addCardBtn.className = "py-2 border-2 border-dashed border-outline-variant/30 dark:border-zinc-800 rounded-lg text-on-surface-variant dark:text-zinc-400 text-xs font-semibold flex items-center justify-center hover:bg-surface-container/30 dark:hover:bg-zinc-850 hover:border-outline transition-all w-full gap-1 mt-2";
    addCardBtn.innerHTML = `<span class="material-symbols-outlined text-[16px]">add</span> Add Card`;
    addCardBtn.addEventListener("click", () => openModalForCreate(colName));

    taskContainer.appendChild(addCardBtn);

    // Dragover listener for drop mechanics
    taskContainer.addEventListener("dragover", e => {
      e.preventDefault();
      const draggable = document.querySelector(".dragging");
      if (!draggable) return;

      const afterElement = getDragAfterElement(taskContainer, e.clientY);
      if (afterElement == null) {
        taskContainer.appendChild(draggable);
      } else {
        taskContainer.insertBefore(draggable, afterElement);
      }
    });

    taskContainer.addEventListener("drop", e => {
      e.preventDefault();
      const taskId = e.dataTransfer.getData("text/plain");
      const targetStatus = taskContainer.getAttribute("data-status");
      
      const taskIndex = tasks.findIndex(t => t.id === taskId);
      if (taskIndex !== -1) {
        tasks[taskIndex].status = targetStatus;
        // Auto set progress to 100 if dragged to Done, or 0 if dragged back
        if (targetStatus === "Done") {
          tasks[taskIndex].progress = 100;
        } else if (targetStatus === "Backlog" || targetStatus === "To Do") {
          tasks[taskIndex].progress = 0;
        }
        saveState();
      }
    });

    colDiv.innerHTML = headerHTML;
    colDiv.appendChild(taskContainer);
    container.appendChild(colDiv);
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll(".draggable-card:not(.dragging)")];
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

function updateCounts() {
  document.querySelectorAll(".kanban-column").forEach(col => {
    const count = col.querySelectorAll(".draggable-card").length;
    const badge = col.parentElement.querySelector(".column-count");
    if (badge) badge.innerText = count;
  });
}

// Helper date formatter
function formatDateLabel(dateString) {
  if (!dateString) return "No Due Date";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  // Format as "Jul 12"
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ------------------ BACKLOG TABLE RENDERING ------------------
function renderBacklog() {
  const tbody = document.getElementById("backlog-table-body");
  tbody.innerHTML = "";

  const filtered = getFilteredTasks(false);
  document.getElementById("backlog-count-summary").innerText = `Total Tasks: ${filtered.length}`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="p-8 text-center text-on-surface-variant dark:text-zinc-500">
          No tasks match the active filters or search terms.
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(task => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-surface-container-low dark:hover:bg-zinc-800 transition-colors border-b border-outline-variant/10 dark:border-zinc-800";
    
    const priorityClass = `priority-${task.priority.toLowerCase()}`;
    const tagClass = `tag-${task.category.toLowerCase().replace(" ", "")}`;

    tr.innerHTML = `
      <td class="p-4 font-semibold text-on-surface dark:text-zinc-100 max-w-[200px] truncate" title="${escapeHTML(task.title)}">
        ${escapeHTML(task.title)}
        <div class="text-xs font-normal text-on-surface-variant dark:text-zinc-400 mt-1 max-w-[300px] truncate">${escapeHTML(task.desc || "")}</div>
      </td>
      <td class="p-4">
        <span class="px-2 py-1 bg-surface-container dark:bg-zinc-800 rounded font-semibold text-xs">${task.status}</span>
      </td>
      <td class="p-4">
        <span class="px-2.5 py-0.5 rounded text-[11px] font-bold ${tagClass}">${task.category}</span>
      </td>
      <td class="p-4">
        <span class="px-2 py-0.5 rounded text-[11px] font-bold ${priorityClass}">${task.priority}</span>
      </td>
      <td class="p-4 font-medium text-xs dark:text-zinc-300">
        ${task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "-"}
      </td>
      <td class="p-4 w-40">
        <div class="flex items-center space-x-2">
          <div class="w-24 bg-surface-container dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
            <div class="bg-secondary dark:bg-[#adc6ff] h-full" style="width: ${task.progress}%"></div>
          </div>
          <span class="text-xs font-bold">${task.progress}%</span>
        </div>
      </td>
      <td class="p-4 text-right">
        <div class="inline-flex space-x-1">
          <button class="edit-btn p-1.5 hover:bg-secondary-container/20 text-secondary dark:text-[#adc6ff] rounded transition-all" data-id="${task.id}">
            <span class="material-symbols-outlined text-[18px]">edit</span>
          </button>
          <button class="archive-btn p-1.5 hover:bg-error-container/20 text-error rounded transition-all" data-id="${task.id}">
            <span class="material-symbols-outlined text-[18px]">archive</span>
          </button>
        </div>
      </td>
    `;

    // Action handlers
    tr.querySelector(".edit-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openModalForEdit(task.id);
    });

    tr.querySelector(".archive-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      archiveTask(task.id);
    });

    tbody.appendChild(tr);
  });
}

// ------------------ CALENDAR CONTROLLER ------------------
function renderCalendar() {
  const label = document.getElementById("calendar-month-year-label");
  const grid = document.getElementById("calendar-days-grid");
  grid.innerHTML = "";

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  label.innerText = `${monthNames[currentMonth]} ${currentYear}`;

  // Get active tasks (excluding archived)
  const activeTasks = getFilteredTasks(false);

  // Compute calendar days variables
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
  const lastDayDate = new Date(currentYear, currentMonth + 1, 0).getDate();
  const prevMonthLastDay = new Date(currentYear, currentMonth, 0).getDate();

  // Draw previous month padding days
  for (let i = firstDayIndex; i > 0; i--) {
    const day = prevMonthLastDay - i + 1;
    const dateStr = `${currentMonth === 0 ? currentYear - 1 : currentYear}-${String(currentMonth === 0 ? 12 : currentMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const cell = createCalendarCell(day, true, dateStr, activeTasks);
    grid.appendChild(cell);
  }

  // Draw current month active days
  const today = new Date();
  for (let i = 1; i <= lastDayDate; i++) {
    const isToday = today.getDate() === i && today.getMonth() === currentMonth && today.getFullYear() === currentYear;
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
    const cell = createCalendarCell(i, false, dateStr, activeTasks, isToday);
    grid.appendChild(cell);
  }

  // Draw next month padding days to make grid look standard 6 rows if necessary
  const totalDaysSoFar = firstDayIndex + lastDayDate;
  const remainingCells = 42 - totalDaysSoFar;
  for (let i = 1; i <= remainingCells; i++) {
    const dateStr = `${currentMonth === 11 ? currentYear + 1 : currentYear}-${String(currentMonth === 11 ? 1 : currentMonth + 2).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
    const cell = createCalendarCell(i, true, dateStr, activeTasks);
    grid.appendChild(cell);
  }

  // Add click events to prev/next buttons
  const prevBtn = document.getElementById("calendar-prev-btn");
  const nextBtn = document.getElementById("calendar-next-btn");
  const todayBtn = document.getElementById("calendar-today-btn");

  // Remove old event listeners
  prevBtn.replaceWith(prevBtn.cloneNode(true));
  nextBtn.replaceWith(nextBtn.cloneNode(true));
  todayBtn.replaceWith(todayBtn.cloneNode(true));

  document.getElementById("calendar-prev-btn").addEventListener("click", () => {
    if (currentMonth === 0) {
      currentMonth = 11;
      currentYear--;
    } else {
      currentMonth--;
    }
    renderCalendar();
  });

  document.getElementById("calendar-next-btn").addEventListener("click", () => {
    if (currentMonth === 11) {
      currentMonth = 0;
      currentYear++;
    } else {
      currentMonth++;
    }
    renderCalendar();
  });

  document.getElementById("calendar-today-btn").addEventListener("click", () => {
    const now = new Date();
    currentMonth = now.getMonth();
    currentYear = now.getFullYear();
    renderCalendar();
  });
}

function createCalendarCell(dayNum, isOtherMonth, dateStr, tasksList, isToday = false) {
  const cell = document.createElement("div");
  cell.className = `calendar-day-cell border-b border-r border-outline-variant/10 dark:border-zinc-800 ${isOtherMonth ? "other-month bg-surface-container-low/30 text-zinc-400 dark:text-zinc-600" : ""} ${isToday ? "today" : ""}`;
  
  // Date Label
  const numSpan = document.createElement("span");
  numSpan.className = `text-[11px] font-bold ${isToday ? 'w-5 h-5 bg-secondary text-on-secondary dark:bg-[#adc6ff] dark:text-[#001a42] rounded-full flex items-center justify-center font-extrabold' : 'text-on-surface-variant dark:text-zinc-400'}`;
  numSpan.innerText = dayNum;
  cell.appendChild(numSpan);

  // Filter tasks for this day
  const dayTasks = tasksList.filter(t => t.dueDate === dateStr);

  const container = document.createElement("div");
  container.className = "flex-1 flex flex-col space-y-1 mt-1.5 overflow-y-auto custom-scrollbar";
  
  dayTasks.forEach(task => {
    const taskDiv = document.createElement("div");
    
    // Priority specific backgrounds
    let badgeColor = "bg-secondary/10 text-secondary dark:bg-[#adc6ff]/10 dark:text-[#adc6ff]";
    if (task.priority === "High") {
      badgeColor = "bg-error/10 text-error dark:bg-error-container/20 dark:text-red-300";
    } else if (task.priority === "Medium") {
      badgeColor = "bg-[#fadfb8]/40 text-[#c78216] dark:bg-[#fadfb8]/10 dark:text-[#fadfb8]";
    }

    taskDiv.className = `px-1.5 py-0.5 rounded text-[10px] truncate font-semibold cursor-pointer border border-transparent hover:border-secondary transition-all ${badgeColor}`;
    taskDiv.innerText = task.title;
    taskDiv.title = task.title;
    taskDiv.addEventListener("click", (e) => {
      e.stopPropagation();
      openModalForEdit(task.id);
    });
    container.appendChild(taskDiv);
  });

  cell.appendChild(container);

  // Click handler to create a task on this date
  cell.addEventListener("click", () => {
    openModalForCreate(null, dateStr);
  });

  return cell;
}

// ------------------ ANALYTICS VIEW RENDERING ------------------
function renderAnalytics() {
  const activeTasks = tasks.filter(t => !t.archived);
  const completedTasks = activeTasks.filter(t => t.status === "Done");
  
  // Update totals
  document.getElementById("analytics-total-tasks").innerText = activeTasks.length;
  document.getElementById("analytics-completed-tasks").innerText = completedTasks.length;

  const rate = activeTasks.length > 0 ? Math.round((completedTasks.length / activeTasks.length) * 100) : 0;
  document.getElementById("analytics-completion-rate").innerText = `${rate}%`;

  // Draw Status Distribution Graph
  const statusContainer = document.getElementById("status-bar-chart");
  statusContainer.innerHTML = "";
  
  COLUMNS.forEach(colName => {
    const count = activeTasks.filter(t => t.status === colName).length;
    const percentage = activeTasks.length > 0 ? (count / activeTasks.length) * 100 : 0;
    
    const row = document.createElement("div");
    row.className = "space-y-1";
    row.innerHTML = `
      <div class="flex justify-between text-xs font-semibold">
        <span class="dark:text-zinc-300">${colName}</span>
        <span class="text-on-surface-variant dark:text-zinc-400 font-bold">${count} tasks (${Math.round(percentage)}%)</span>
      </div>
      <div class="w-full bg-surface-container dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
        <div class="bg-secondary dark:bg-[#adc6ff] h-full" style="width: ${percentage}%"></div>
      </div>
    `;
    statusContainer.appendChild(row);
  });

  // Draw Priority Distribution Graph
  const priorityContainer = document.getElementById("priority-bar-chart");
  priorityContainer.innerHTML = "";
  
  const priorities = ["High", "Medium", "Low"];
  const colorMap = {
    High: "bg-error dark:bg-red-400",
    Medium: "bg-amber-500 dark:bg-amber-400",
    Low: "bg-secondary dark:bg-[#adc6ff]"
  };

  priorities.forEach(priority => {
    const count = activeTasks.filter(t => t.priority === priority).length;
    const percentage = activeTasks.length > 0 ? (count / activeTasks.length) * 100 : 0;

    const row = document.createElement("div");
    row.className = "space-y-1";
    row.innerHTML = `
      <div class="flex justify-between text-xs font-semibold">
        <span class="dark:text-zinc-300">${priority} Priority</span>
        <span class="text-on-surface-variant dark:text-zinc-400 font-bold">${count} tasks (${Math.round(percentage)}%)</span>
      </div>
      <div class="w-full bg-surface-container dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
        <div class="${colorMap[priority] || 'bg-secondary'} h-full" style="width: ${percentage}%"></div>
      </div>
    `;
    priorityContainer.appendChild(row);
  });
}

// ------------------ ARCHIVE CONTROLLER ------------------
function renderArchive() {
  const tbody = document.getElementById("archive-table-body");
  const emptyState = document.getElementById("archive-empty-state");
  tbody.innerHTML = "";

  const archived = getFilteredTasks(true);

  if (archived.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  archived.forEach(task => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-surface-container-low dark:hover:bg-zinc-800 transition-colors border-b border-outline-variant/10 dark:border-zinc-800 text-xs sm:text-sm";

    const tagClass = `tag-${task.category.toLowerCase().replace(" ", "")}`;

    tr.innerHTML = `
      <td class="p-4 font-semibold text-on-surface dark:text-zinc-100 max-w-[200px] truncate" title="${escapeHTML(task.title)}">
        ${escapeHTML(task.title)}
        <div class="text-xs font-normal text-on-surface-variant dark:text-zinc-400 mt-1 max-w-[300px] truncate">${escapeHTML(task.desc || "")}</div>
      </td>
      <td class="p-4">
        <span class="px-2.5 py-0.5 rounded text-[11px] font-bold ${tagClass}">${task.category}</span>
      </td>
      <td class="p-4">
        <span class="px-2 py-1 bg-surface-container dark:bg-zinc-800 rounded font-semibold text-xs">${task.status}</span>
      </td>
      <td class="p-4 text-xs font-medium dark:text-zinc-300">
        ${task.archiveDate ? new Date(task.archiveDate).toLocaleDateString() : "-"}
      </td>
      <td class="p-4 text-right">
        <div class="inline-flex space-x-1">
          <button class="restore-btn px-2.5 py-1 bg-secondary/10 text-secondary dark:text-[#adc6ff] hover:bg-secondary/20 rounded font-semibold text-xs transition-all" data-id="${task.id}">
            Restore
          </button>
          <button class="perm-delete-btn p-1.5 hover:bg-error-container/20 text-error rounded transition-all" data-id="${task.id}">
            <span class="material-symbols-outlined text-[18px]">delete_forever</span>
          </button>
        </div>
      </td>
    `;

    // Action binds
    tr.querySelector(".restore-btn").addEventListener("click", () => restoreTask(task.id));
    tr.querySelector(".perm-delete-btn").addEventListener("click", () => deletePermanently(task.id));

    tbody.appendChild(tr);
  });
}

function setupArchiveHandlers() {
  const emptyBtn = document.getElementById("empty-archive-btn");
  if (emptyBtn) {
    emptyBtn.addEventListener("click", () => {
      const archivedCount = tasks.filter(t => t.archived).length;
      if (archivedCount === 0) {
        alert("The archive is already empty.");
        return;
      }
      if (confirm(`Are you sure you want to permanently delete all ${archivedCount} archived tasks? This action is irreversible.`)) {
        tasks = tasks.filter(t => !t.archived);
        saveState();
      }
    });
  }
}

// ------------------ CRUD OPERATOR METHODS ------------------
function archiveTask(taskId) {
  const idx = tasks.findIndex(t => t.id === taskId);
  if (idx !== -1) {
    tasks[idx].archived = true;
    tasks[idx].archiveDate = new Date().toISOString();
    saveState();
  }
}

function restoreTask(taskId) {
  const idx = tasks.findIndex(t => t.id === taskId);
  if (idx !== -1) {
    tasks[idx].archived = false;
    tasks[idx].archiveDate = null;
    saveState();
  }
}

function deletePermanently(taskId) {
  if (confirm("Delete this task permanently? This cannot be undone.")) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveState();
  }
}

// ------------------ MODAL CONTROLLER ------------------
function setupModalHandlers() {
  closeModalBtn.addEventListener("click", closeModal);
  cancelModalBtn.addEventListener("click", closeModal);
  
  // Close on outside click
  taskModal.addEventListener("click", (e) => {
    if (e.target === taskModal) closeModal();
  });

  // Handle Submission
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    saveTaskForm();
  });

  // Handle Delete button inside Edit form
  deleteBtn.addEventListener("click", () => {
    const id = taskIdInput.value;
    if (id) {
      archiveTask(id);
      closeModal();
    }
  });

  // Synchronize progress value based on status changes (UX enhancement)
  taskStatusInput.addEventListener("change", () => {
    const status = taskStatusInput.value;
    if (status === "Done") {
      taskProgressInput.value = 100;
    } else if (status === "Backlog" || status === "To Do") {
      taskProgressInput.value = 0;
    }
  });
}

function openModalForCreate(defaultStatus = null, defaultDate = null) {
  taskForm.reset();
  taskIdInput.value = "";
  
  // Prefill defaults
  taskStatusInput.value = defaultStatus || "To Do";
  taskDueDateInput.value = defaultDate || new Date().toISOString().split("T")[0];
  taskProgressInput.value = 0;
  taskEstimateInput.value = 4;
  
  document.getElementById("modal-title").innerText = "Create New Task";
  deleteBtn.classList.add("hidden");
  
  // Show Modal with scale transition
  taskModal.classList.remove("hidden");
  setTimeout(() => {
    document.getElementById("task-modal-card").classList.replace("scale-95", "scale-100");
    document.getElementById("task-modal-card").classList.replace("opacity-0", "opacity-100");
  }, 10);
}

function openModalForEdit(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  taskIdInput.value = task.id;
  taskTitleInput.value = task.title;
  taskDescInput.value = task.desc || "";
  taskStatusInput.value = task.status;
  taskCategoryInput.value = task.category;
  taskPriorityInput.value = task.priority;
  taskDueDateInput.value = task.dueDate || "";
  taskProgressInput.value = task.progress || 0;
  taskEstimateInput.value = task.estimate || 4;

  document.getElementById("modal-title").innerText = "Edit Task Details";
  
  // Enable delete button for editing existing active tasks
  if (!task.archived) {
    deleteBtn.classList.remove("hidden");
    deleteBtn.innerText = "Archive Task";
  } else {
    deleteBtn.classList.add("hidden");
  }

  // Show Modal
  taskModal.classList.remove("hidden");
  setTimeout(() => {
    document.getElementById("task-modal-card").classList.replace("scale-95", "scale-100");
    document.getElementById("task-modal-card").classList.replace("opacity-0", "opacity-100");
  }, 10);
}

function closeModal() {
  document.getElementById("task-modal-card").classList.replace("scale-100", "scale-95");
  document.getElementById("task-modal-card").classList.replace("opacity-100", "opacity-0");
  setTimeout(() => {
    taskModal.classList.add("hidden");
  }, 200);
}

function saveTaskForm() {
  const id = taskIdInput.value;
  const title = taskTitleInput.value.trim();
  const desc = taskDescInput.value.trim();
  const status = taskStatusInput.value;
  const category = taskCategoryInput.value;
  const priority = taskPriorityInput.value;
  const dueDate = taskDueDateInput.value;
  const progress = parseInt(taskProgressInput.value) || 0;
  const estimate = parseInt(taskEstimateInput.value) || 0;

  if (id) {
    // Edit Mode
    const idx = tasks.findIndex(t => t.id === id);
    if (idx !== -1) {
      tasks[idx] = {
        ...tasks[idx],
        title,
        desc,
        status,
        category,
        priority,
        dueDate,
        progress,
        estimate
      };
    }
  } else {
    // Create Mode
    const newTask = {
      id: `task-${Date.now()}`,
      title,
      desc,
      status,
      category,
      priority,
      dueDate,
      progress,
      estimate,
      archived: false,
      archiveDate: null
    };
    tasks.push(newTask);
  }

  saveState();
  closeModal();
}
