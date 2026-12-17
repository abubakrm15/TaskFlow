
const STORAGE_KEYS = {
  board: "taskflow_board",
  saved: "taskflow_saved",
  theme: "taskflow_theme"
};

const COLORS = ["green", "gold", "orange", "blue", "purple"];

let board;
let savedBoards = [];
let activePriority = "ALL";
let modalSubtasks = [];
let draggedCardId = null;

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

function createDefaultBoard() {
  return {
    id: crypto.randomUUID(),
    title: "Main workspace",
    columns: [
      { id: crypto.randomUUID(), title: "Planned", color: "blue" },
      { id: crypto.randomUUID(), title: "In progress", color: "gold" },
      { id: crypto.randomUUID(), title: "Review", color: "purple" },
      { id: crypto.randomUUID(), title: "Completed", color: "green" }
    ],
    cards: [
      {
        id: crypto.randomUUID(),
        title: "Complete design system",
        description: "Finalize the visual language and reusable components.",
        columnId: null,
        priority: "Yuqori",
        tag: "Design",
        dueDate: "",
        subtasks: [
          { text: "Typography", done: true },
          { text: "Color palette", done: false }
        ]
      },
      {
        id: crypto.randomUUID(),
        title: "Build dashboard layout",
        description: "Create the responsive workspace interface.",
        columnId: null,
        priority: "O'rta",
        tag: "Frontend",
        dueDate: "",
        subtasks: []
      },
      {
        id: crypto.randomUUID(),
        title: "Test interactions",
        description: "Check task editing and drag and drop behavior.",
        columnId: null,
        priority: "Past",
        tag: "Testing",
        dueDate: "",
        subtasks: []
      }
    ]
  };
}

function initializeApp() {
  try {
    board = JSON.parse(localStorage.getItem(STORAGE_KEYS.board));
    savedBoards = JSON.parse(localStorage.getItem(STORAGE_KEYS.saved)) || [];
  } catch (error) {
    board = null;
    savedBoards = [];
  }

  if (!board || !Array.isArray(board.columns) || !Array.isArray(board.cards)) {
    board = createDefaultBoard();
    board.cards[0].columnId = board.columns[0].id;
    board.cards[1].columnId = board.columns[1].id;
    board.cards[2].columnId = board.columns[2].id;
  }

  board.columns.forEach(column => {
    column.color = COLORS.includes(column.color) ? column.color : "green";
  });

  board.cards.forEach(card => {
    if (!board.columns.some(column => column.id === card.columnId)) {
      card.columnId = board.columns[0]?.id || "";
    }
  });

  saveBoard();
  renderAll();
  bindEvents();
  startPreloader();
}

function saveBoard() {
  localStorage.setItem(STORAGE_KEYS.board, JSON.stringify(board));
}

function saveSnapshots() {
  localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedBoards));
}

function renderAll() {
  $("#boardTitle").value = board.title;
  $("#savedCount").textContent = savedBoards.length;
  renderBoard();
  renderStats();
}

function renderStats() {
  $("#totalTasks").textContent = board.cards.length;

  const completedColumn = board.columns.find(column =>
    /completed|done|bajarildi/i.test(column.title)
  );

  const completed = completedColumn
    ? board.cards.filter(card => card.columnId === completedColumn.id).length
    : 0;

  $("#completedTasks").textContent = completed;
}

function renderBoard() {
  const container = $("#kanbanBoard");
  const query = ($("#searchInput").value || $("#mobileSearchInput").value).trim().toLowerCase();

  container.replaceChildren();

  board.columns.forEach(column => {
    const template = $("#columnTemplate");
    const columnElement = template.content.firstElementChild.cloneNode(true);

    columnElement.dataset.columnId = column.id;
    columnElement.querySelector(".column-name").textContent = column.title;
    columnElement.querySelector(".column-indicator").dataset.color = column.color;

    const cardsContainer = columnElement.querySelector(".column-cards");

    const cards = board.cards.filter(card => {
      const matchesColumn = card.columnId === column.id;
      const matchesPriority = activePriority === "ALL" || card.priority === activePriority;
      const matchesSearch = `${card.title} ${card.description} ${card.tag}`.toLowerCase().includes(query);

      return matchesColumn && matchesPriority && matchesSearch;
    });

    columnElement.querySelector(".column-count").textContent = cards.length;

    if (!cards.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = query || activePriority !== "ALL" ? "No matching tasks" : "No tasks yet";
      cardsContainer.append(empty);
    }

    cards.forEach(card => {
      cardsContainer.append(createTaskElement(card));
    });

    columnElement.querySelector('[data-action="edit-column"]').dataset.columnId = column.id;
    columnElement.querySelector('[data-action="add-card"]').dataset.columnId = column.id;

    container.append(columnElement);
  });

  renderStats();
}

function createTaskElement(card) {
  const template = $("#taskTemplate");
  const element = template.content.firstElementChild.cloneNode(true);

  element.dataset.cardId = card.id;
  element.querySelector(".task-title").textContent = card.title;

  const description = element.querySelector(".task-description");
  description.textContent = card.description || "";
  description.hidden = !card.description;

  const priority = element.querySelector(".priority-badge");
  priority.textContent = card.priority || "O'rta";
  priority.classList.add(
    card.priority === "Yuqori" ? "high" :
    card.priority === "Past" ? "low" : "medium"
  );

  const tag = element.querySelector(".task-tag");
  tag.textContent = card.tag || "";
  tag.hidden = !card.tag;

  const subtasks = card.subtasks || [];
  const completed = subtasks.filter(item => item.done).length;

  element.querySelector(".task-subtasks").textContent =
    subtasks.length ? `✓ ${completed}/${subtasks.length}` : "";

  element.querySelector(".task-date").textContent = card.dueDate || "";

  return element;
}

function openModal(id) {
  $("#" + id).classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  $("#" + id).classList.remove("open");

  if (!$(".modal-overlay.open")) {
    document.body.style.overflow = "";
  }
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  $("#toastContainer").append(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

function openCardModal(cardId = null, columnId = null) {
  const columnSelect = $("#cardColumn");
  columnSelect.replaceChildren();

  board.columns.forEach(column => {
    const option = document.createElement("option");
    option.value = column.id;
    option.textContent = column.title;
    columnSelect.append(option);
  });

  const card = cardId
    ? board.cards.find(item => item.id === cardId)
    : null;

  $("#cardModalHeading").textContent = card ? "Edit task" : "Create task";
  $("#cardId").value = card?.id || "";
  $("#cardTitle").value = card?.title || "";
  $("#cardDescription").value = card?.description || "";
  $("#cardPriority").value = card?.priority || "O'rta";
  $("#cardTag").value = card?.tag || "";
  $("#cardDate").value = card?.dueDate || "";
  columnSelect.value = card?.columnId || columnId || board.columns[0]?.id || "";

  $("#deleteCardButton").classList.toggle("hidden", !card);

  modalSubtasks = (card?.subtasks || []).map(item => ({ ...item }));

  renderSubtasks();
  openModal("cardModal");
}

function renderSubtasks() {
  const container = $("#subtaskList");
  const template = $("#subtaskTemplate");
  const completed = modalSubtasks.filter(item => item.done).length;

  $("#subtaskCounter").textContent = `${completed}/${modalSubtasks.length}`;
  container.replaceChildren();

  modalSubtasks.forEach((item, index) => {
    const element = template.content.firstElementChild.cloneNode(true);
    const checkbox = element.querySelector("input");
    const text = element.querySelector(".subtask-text");

    checkbox.checked = item.done;
    text.textContent = item.text;
    text.classList.toggle("done", item.done);

    checkbox.addEventListener("change", () => {
      modalSubtasks[index].done = checkbox.checked;
      renderSubtasks();
    });

    element.querySelector(".subtask-delete").addEventListener("click", () => {
      modalSubtasks.splice(index, 1);
      renderSubtasks();
    });

    container.append(element);
  });
}

function addSubtask() {
  const input = $("#newSubtask");
  const value = input.value.trim();

  if (!value) return;

  modalSubtasks.push({ text: value, done: false });
  input.value = "";
  renderSubtasks();
}

function saveCard(event) {
  event.preventDefault();

  const id = $("#cardId").value;

  const data = {
    title: $("#cardTitle").value.trim(),
    description: $("#cardDescription").value.trim(),
    columnId: $("#cardColumn").value,
    priority: $("#cardPriority").value,
    tag: $("#cardTag").value.trim(),
    dueDate: $("#cardDate").value,
    subtasks: modalSubtasks.map(item => ({ ...item }))
  };

  if (!data.title || !data.columnId) return;

  if (id) {
    const card = board.cards.find(item => item.id === id);
    if (card) Object.assign(card, data);
    showToast("Task updated");
  } else {
    board.cards.push({ id: crypto.randomUUID(), ...data });
    showToast("New task created");
  }

  saveBoard();
  renderBoard();
  closeModal("cardModal");
}

function deleteCard() {
  const id = $("#cardId").value;

  board.cards = board.cards.filter(card => card.id !== id);

  saveBoard();
  renderBoard();
  closeModal("cardModal");
  showToast("Task deleted");
}

function openColumnModal(columnId = null) {
  const column = columnId
    ? board.columns.find(item => item.id === columnId)
    : null;

  $("#columnModalHeading").textContent = column ? "Edit column" : "Create column";
  $("#columnId").value = column?.id || "";
  $("#columnTitle").value = column?.title || "";

  $("#deleteColumnButton").classList.toggle("hidden", !column);

  setSelectedColor(column?.color || "green");
  openModal("columnModal");
}

function setSelectedColor(color) {
  $$(".color-option").forEach(button => {
    button.classList.toggle("selected", button.dataset.color === color);
  });
}

function saveColumn(event) {
  event.preventDefault();

  const id = $("#columnId").value;
  const title = $("#columnTitle").value.trim();
  const color = $(".color-option.selected")?.dataset.color || "green";

  if (!title) return;

  if (id) {
    const column = board.columns.find(item => item.id === id);
    if (column) Object.assign(column, { title, color });
    showToast("Column updated");
  } else {
    board.columns.push({
      id: crypto.randomUUID(),
      title,
      color
    });
    showToast("Column created");
  }

  saveBoard();
  renderBoard();
  closeModal("columnModal");
}

function deleteColumn() {
  const id = $("#columnId").value;

  if (board.columns.length <= 1) {
    showToast("At least one column is required");
    return;
  }

  const fallback = board.columns.find(column => column.id !== id);

  board.cards.forEach(card => {
    if (card.columnId === id) card.columnId = fallback.id;
  });

  board.columns = board.columns.filter(column => column.id !== id);

  saveBoard();
  renderBoard();
  closeModal("columnModal");
  showToast("Column deleted");
}

function moveCard(cardId, columnId) {
  const card = board.cards.find(item => item.id === cardId);
  if (!card) return;

  card.columnId = columnId;

  saveBoard();
  renderBoard();
}

function saveCurrentBoard() {
  savedBoards.unshift({
    id: crypto.randomUUID(),
    title: board.title,
    date: new Date().toLocaleDateString(),
    data: JSON.parse(JSON.stringify(board))
  });

  saveSnapshots();
  renderAll();
  renderSavedBoards();
  showToast("Board saved");
}

function createNewBoard() {
  board = {
    id: crypto.randomUUID(),
    title: "New workspace",
    columns: [
      { id: crypto.randomUUID(), title: "To do", color: "blue" },
      { id: crypto.randomUUID(), title: "In progress", color: "gold" },
      { id: crypto.randomUUID(), title: "Done", color: "green" }
    ],
    cards: []
  };

  saveBoard();
  renderAll();
  closeModal("boardsModal");
  showToast("New board created");
}

function loadSavedBoard(id) {
  const saved = savedBoards.find(item => item.id === id);
  if (!saved) return;

  board = JSON.parse(JSON.stringify(saved.data));

  saveBoard();
  renderAll();
  closeModal("boardsModal");
  showToast("Board loaded");
}

function deleteSavedBoard(id) {
  savedBoards = savedBoards.filter(item => item.id !== id);

  saveSnapshots();
  renderAll();
  renderSavedBoards();
}

function renderSavedBoards() {
  const container = $("#savedBoardList");
  container.replaceChildren();

  if (!savedBoards.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No saved boards yet";
    container.append(empty);
    return;
  }

  savedBoards.forEach(saved => {
    const item = document.createElement("div");
    item.className = "saved-board-item";

    const info = document.createElement("div");
    info.className = "saved-board-info";

    const title = document.createElement("strong");
    title.textContent = saved.title;

    const date = document.createElement("span");
    date.textContent = `${saved.data.cards.length} tasks · ${saved.date}`;

    info.append(title, date);

    const actions = document.createElement("div");
    actions.className = "saved-board-actions";

    const loadButton = document.createElement("button");
    loadButton.textContent = "Open";
    loadButton.addEventListener("click", () => loadSavedBoard(saved.id));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteSavedBoard(saved.id));

    actions.append(loadButton, deleteButton);
    item.append(info, actions);
    container.append(item);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEYS.theme, theme);

  $$(".theme-option").forEach(button => {
    button.classList.toggle("active", button.dataset.themeChoice === theme);
  });
}

function setPriorityFilter(priority) {
  activePriority = priority;

  $$(".filter-button").forEach(button => {
    button.classList.toggle("active", button.dataset.priority === priority);
  });

  $("#mobilePriority").value = priority;
  renderBoard();
}

function bindEvents() {
  $("#boardTitle").addEventListener("change", event => {
    board.title = event.target.value.trim() || "Main workspace";
    event.target.value = board.title;
    saveBoard();
  });

  $("#searchInput").addEventListener("input", event => {
    $("#mobileSearchInput").value = event.target.value;
    renderBoard();
  });

  $("#mobileSearchInput").addEventListener("input", event => {
    $("#searchInput").value = event.target.value;
    renderBoard();
  });

  $$(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      setPriorityFilter(button.dataset.priority);
    });
  });

  $("#mobilePriority").addEventListener("change", event => {
    setPriorityFilter(event.target.value);
  });

  $("#addTaskButton").addEventListener("click", () => openCardModal());
  $("#addColumnButton").addEventListener("click", () => openColumnModal());

  $("#settingsButton").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme);
    openModal("settingsModal");
  });

  $("#boardsButton").addEventListener("click", () => {
    renderSavedBoards();
    openModal("boardsModal");
  });

  $("#cardForm").addEventListener("submit", saveCard);
  $("#columnForm").addEventListener("submit", saveColumn);
  $("#addSubtaskButton").addEventListener("click", addSubtask);
  $("#deleteCardButton").addEventListener("click", deleteCard);
  $("#deleteColumnButton").addEventListener("click", deleteColumn);

  $("#newSubtask").addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      addSubtask();
    }
  });

  $("#saveBoardButton").addEventListener("click", saveCurrentBoard);
  $("#newBoardButton").addEventListener("click", createNewBoard);

  $$(".color-option").forEach(button => {
    button.addEventListener("click", () => setSelectedColor(button.dataset.color));
  });

  $$(".theme-option").forEach(button => {
    button.addEventListener("click", () => applyTheme(button.dataset.themeChoice));
  });

  $$("[data-close]").forEach(button => {
    button.addEventListener("click", () => closeModal(button.dataset.close));
  });

  $$(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", event => {
      if (event.target === overlay) closeModal(overlay.id);
    });
  });

  $("#kanbanBoard").addEventListener("click", event => {
    const card = event.target.closest(".task-card");
    const editColumn = event.target.closest('[data-action="edit-column"]');
    const addCard = event.target.closest('[data-action="add-card"]');

    if (editColumn) {
      openColumnModal(editColumn.dataset.columnId);
      return;
    }

    if (addCard) {
      openCardModal(null, addCard.dataset.columnId);
      return;
    }

    if (card) openCardModal(card.dataset.cardId);
  });

  $("#kanbanBoard").addEventListener("dragstart", event => {
    const card = event.target.closest(".task-card");
    if (!card) return;

    draggedCardId = card.dataset.cardId;
    card.classList.add("dragging");

    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", draggedCardId);
  });

  $("#kanbanBoard").addEventListener("dragend", event => {
    const card = event.target.closest(".task-card");
    if (card) card.classList.remove("dragging");

    $$(".kanban-column").forEach(column => column.classList.remove("drag-over"));
    draggedCardId = null;
  });

  $("#kanbanBoard").addEventListener("dragover", event => {
    const column = event.target.closest(".kanban-column");
    if (!column || !draggedCardId) return;

    event.preventDefault();
    column.classList.add("drag-over");
  });

  $("#kanbanBoard").addEventListener("dragleave", event => {
    const column = event.target.closest(".kanban-column");
    if (column && !column.contains(event.relatedTarget)) {
      column.classList.remove("drag-over");
    }
  });

  $("#kanbanBoard").addEventListener("drop", event => {
    const column = event.target.closest(".kanban-column");
    if (!column || !draggedCardId) return;

    event.preventDefault();

    const cardId = event.dataTransfer.getData("text/plain") || draggedCardId;
    moveCard(cardId, column.dataset.columnId);

    column.classList.remove("drag-over");
    draggedCardId = null;
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      $$(".modal-overlay.open").forEach(modal => closeModal(modal.id));
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      $("#searchInput").focus();
    }
  });
}

function startPreloader() {
  const loader = $("#preloader");
  const progress = $("#loaderProgress");
  const percent = $("#loaderPercent");
  const label = $("#loaderLabel");

  let value = 0;

  const interval = setInterval(() => {
    value = Math.min(value + 1, 100);

    progress.style.width = `${value}%`;
    percent.textContent = `${value}%`;

    if (value === 35) label.textContent = "Preparing workspace";
    if (value === 70) label.textContent = "Loading your boards";

    if (value >= 100) {
      clearInterval(interval);
      label.textContent = "Ready";

      setTimeout(() => {
        loader.classList.add("is-hidden");
      }, 300);
    }
  }, 10);
}

document.addEventListener("DOMContentLoaded", initializeApp);
try {
      document.documentElement.dataset.theme = localStorage.getItem("taskflow_theme") || "dark";
    } catch (error) {}