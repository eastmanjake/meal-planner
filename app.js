const MAX_SELECTED = 7;
let selected = new Set();
let displayed = [...RECIPES];

// Set the week date in the header
function setWeekDate() {
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  const options = { month: "short", day: "numeric" };
  document.getElementById("week-date").textContent =
    "Mar 17"; // update this each week, or we'll automate it later
}

// Render all recipe cards
function renderRecipes() {
  const grid = document.getElementById("recipe-grid");
  grid.innerHTML = "";

  displayed.forEach((recipe) => {
    const isSelected = selected.has(recipe.id);

    const card = document.createElement("div");
    card.className = "recipe-card" + (isSelected ? " selected" : "");
    card.innerHTML = `
      <div class="check-badge">✓</div>
      <div class="recipe-thumb">${recipe.emoji}</div>
      <div class="recipe-info">
        <div class="recipe-name">${recipe.name}</div>
        <div class="recipe-meta">${recipe.time}</div>
        <span class="recipe-tag">${recipe.tags[0]}</span>
      </div>
    `;

    card.addEventListener("click", () => toggleRecipe(recipe.id));
    grid.appendChild(card);
  });

  updateCounter();
}

// Toggle a recipe selected/deselected
function toggleRecipe(id) {
  if (selected.has(id)) {
    selected.delete(id);
  } else if (selected.size < MAX_SELECTED) {
    selected.add(id);
  }
  renderRecipes();
}

// Update the counter and build button state
function updateCounter() {
  document.getElementById("selection-count").textContent =
    `${selected.size} / ${MAX_SELECTED} selected`;
  document.getElementById("build-btn").disabled = selected.size === 0;
}

// Shuffle the recipe list
function shuffle() {
  displayed = [...RECIPES].sort(() => Math.random() - 0.5);
  renderRecipes();
}

// Build button — we'll wire this to the calendar in Milestone 2
document.getElementById("build-btn").addEventListener("click", () => {
  alert("Calendar view coming in Milestone 2!");
});

document.getElementById("shuffle-btn").addEventListener("click", shuffle);

// Init
setWeekDate();
renderRecipes();
