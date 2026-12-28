const STORAGE_KEY = "coffee_daily_goals_v1";

const defaultGoals = [
    { id: crypto.randomUUID(), title: "Finish portfolio layout", category: "Project", priority: "High", progress: 100, targetTime: "10:00 AM", completed: true },
    { id: crypto.randomUUID(), title: "Practice JS array methods", category: "Coding", priority: "Medium", progress: 100, targetTime: "1:00 PM", completed: true },
    { id: crypto.randomUUID(), title: "Update resume bullets", category: "Career", priority: "High", progress: 100, targetTime: "4:00 PM", completed: true },
    { id: crypto.randomUUID(), title: "Read system notes", category: "Study", priority: "Low", progress: 100, targetTime: "6:00 PM", completed: true },
    { id: crypto.randomUUID(), title: "Evening walk", category: "Personal", priority: "Medium", progress: 20, targetTime: "8:00 PM", completed: false }
];

const goalsListEl = document.getElementById("goalsList");
const searchInputEl = document.getElementById("goalSearch");
const modalEl = document.getElementById("goalModal");
const openModalBtn = document.getElementById("openGoalModal");
const closeModalBtn = document.getElementById("closeGoalModal");
const closePageBtn = document.getElementById("closePageBtn");
const goalFormEl = document.getElementById("goalForm");

const completedCountEl = document.getElementById("completedCount");
const totalCountEl = document.getElementById("totalCount");
const todayScoreEl = document.getElementById("todayScore");
const streakCountEl = document.getElementById("streakCount");
const totalGoalsEl = document.getElementById("totalGoals");

let state = loadState();

function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (saved && Array.isArray(saved.goals)) {
            return saved;
        }
    } catch {
        // Fallback to defaults if storage is corrupted
    }
    return { goals: defaultGoals, streak: 1, lastCompletedDate: null };
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function openModal() {
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
    document.getElementById("newGoalTitle").focus();
}

function closeModal() {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    goalFormEl.reset();
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function updateStats() {
    const total = state.goals.length;
    const completed = state.goals.filter((g) => g.completed).length;
    const score = total === 0 ? 0 : Math.round((completed / total) * 100);

    const todayKey = new Date().toISOString().slice(0, 10);
    if (total > 0 && completed === total && state.lastCompletedDate !== todayKey) {
        state.streak = (state.streak || 0) + 1;
        state.lastCompletedDate = todayKey;
        saveState();
    }

    completedCountEl.textContent = completed;
    totalCountEl.textContent = total;
    totalGoalsEl.textContent = total;
    todayScoreEl.textContent = `${score}%`;
    streakCountEl.textContent = state.streak || 0;
}

function renderGoals() {
    const query = searchInputEl.value.trim().toLowerCase();
    const filtered = state.goals.filter(
        (g) =>
            g.title.toLowerCase().includes(query) ||
            g.category.toLowerCase().includes(query) ||
            g.priority.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        goalsListEl.innerHTML = `<div class="empty-state">No goals match your view. Click <b>Add Goal</b> to create one.</div>`;
        updateStats();
        return;
    }

    goalsListEl.innerHTML = filtered
        .map((goal) => {
            const priorityClass = `priority-${goal.priority.toLowerCase()}`;
            return `
                <div class="goal-row ${goal.completed ? "completed" : ""}" data-id="${goal.id}">
                    <span class="goal-title-text"><strong>${escapeHtml(goal.title)}</strong></span>
                    <span><span class="badge">${escapeHtml(goal.category)}</span></span>
                    <span><span class="badge ${priorityClass}">${escapeHtml(goal.priority)}</span></span>
                    <div class="progress-wrap">
                        <input type="range" min="0" max="100" value="${goal.progress}" class="progress-slider" aria-label="Progress for ${escapeHtml(goal.title)}">
                        <span>${goal.progress}%</span>
                    </div>
                    <span>${escapeHtml(goal.targetTime || "—")}</span>
                    <span class="${goal.completed ? "status-done" : "status-pending"}">
                        ${goal.completed ? "Completed" : "In Progress"}
                    </span>
                    <div class="action-btns">
                        <button type="button" class="icon-btn toggle-btn" title="Toggle Complete" aria-label="Toggle Complete">✓</button>
                        <button type="button" class="icon-btn delete-btn" title="Delete Goal" aria-label="Delete Goal">🗑</button>
                    </div>
                </div>
            `;
        })
        .join("");

    updateStats();
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl.classList.contains("open")) {
        closeModal();
    }
});

goalFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newGoalTitle").value.trim();
    if (!title) return;

    const newGoal = {
        id: crypto.randomUUID(),
        title,
        category: document.getElementById("newGoalCategory").value,
        priority: document.getElementById("newGoalPriority").value,
        targetTime: document.getElementById("newGoalTime").value.trim() || "Anytime",
        progress: 0,
        completed: false
    };

    state.goals.unshift(newGoal);
    saveState();
    renderGoals();
    closeModal();
});

searchInputEl.addEventListener("input", renderGoals);

goalsListEl.addEventListener("input", (e) => {
    if (!e.target.classList.contains("progress-slider")) return;
    const row = e.target.closest(".goal-row");
    const goal = state.goals.find((g) => g.id === row.dataset.id);
    if (!goal) return;

    goal.progress = Number(e.target.value);
    goal.completed = goal.progress === 100;
    saveState();
    renderGoals();
});

goalsListEl.addEventListener("click", (e) => {
    const row = e.target.closest(".goal-row");
    if (!row) return;
    const goalIndex = state.goals.findIndex((g) => g.id === row.dataset.id);
    if (goalIndex === -1) return;

    if (e.target.classList.contains("toggle-btn")) {
        const goal = state.goals[goalIndex];
        goal.completed = !goal.completed;
        goal.progress = goal.completed ? 100 : 0;
        saveState();
        renderGoals();
    } else if (e.target.classList.contains("delete-btn")) {
        state.goals.splice(goalIndex, 1);
        saveState();
        renderGoals();
    }
});

closePageBtn.addEventListener("click", () => {
    document.querySelector(".daily-goals-fullpage").classList.toggle("is-hidden");
});

renderGoals();