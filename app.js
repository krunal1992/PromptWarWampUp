/**
 * ChefPlan - App Logic
 * Coordinates meal selection, budget checks, grocery lists, substitutions, and cooking todo progress.
 */

// Global Application State
const state = {
  selectedMeals: {
    breakfast: "",
    lunch: "",
    dinner: ""
  },
  budgetLimit: 15.00,
  activeSubstitutions: {}, // Key: ingredientId, Value: boolean
  checkedGroceryItems: {}, // Key: Category_ItemName, Value: boolean
  checkedTodoSteps: {},     // Key: recipeId_stepIndex, Value: boolean
  theme: "light"
};

// ==========================================
// CORE BUSINESS LOGIC (Pure/Testable Functions)
// ==========================================

/**
 * Retrieves a recipe by its ID from a provided recipe array.
 */
function findRecipeById(recipesList, id) {
  if (!recipesList || !id) return null;
  return recipesList.find(r => r.id === id) || null;
}

/**
 * Compiles and merges ingredients from selected recipes, applying substitutions.
 * Returns a grouped object by category.
 */
function compileGroceryList(recipesList, selectedMealIds, substitutions) {
  const merged = {};

  selectedMealIds.forEach(mealId => {
    const recipe = findRecipeById(recipesList, mealId);
    if (!recipe) return;

    recipe.ingredients.forEach(ing => {
      const isSubbed = !!substitutions[ing.id];
      let name, qty, unit, unitPrice, cost;

      if (isSubbed && ing.substitute) {
        name = ing.substitute.name;
        qty = ing.quantity * ing.substitute.factor;
        unit = ing.substitute.unit;
        unitPrice = ing.substitute.unitPrice;
      } else {
        name = ing.name;
        qty = ing.quantity;
        unit = ing.unit;
        unitPrice = ing.unitPrice;
      }

      cost = qty * unitPrice;
      const key = `${ing.category}_${name}`;

      if (merged[key]) {
        merged[key].quantity = parseFloat((merged[key].quantity + qty).toFixed(2));
        merged[key].cost = parseFloat((merged[key].cost + cost).toFixed(2));
      } else {
        merged[key] = {
          id: ing.id,
          name: name,
          quantity: parseFloat(qty.toFixed(2)),
          unit: unit,
          category: ing.category,
          cost: parseFloat(cost.toFixed(2)),
          hasSubstitute: !!ing.substitute,
          originalId: ing.id,
          isSubstituted: isSubbed,
          substituteName: ing.substitute ? ing.substitute.name : "",
          substituteNote: ing.substitute ? ing.substitute.note : ""
        };
      }
    });
  });

  // Group by category
  const categories = {};
  Object.values(merged).forEach(item => {
    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push(item);
  });

  return categories;
}

/**
 * Calculates the total cost of all categories in the grocery list.
 */
function calculateTotalGroceryCost(groceryCategories) {
  let total = 0;
  Object.values(groceryCategories).forEach(items => {
    items.forEach(item => {
      total += item.cost;
    });
  });
  return parseFloat(total.toFixed(2));
}

/**
 * Checks budget feasibility.
 * Returns { isFeasible: boolean, totalCost: number, remaining: number, ratio: number }
 */
function evaluateBudget(totalCost, budgetLimit) {
  const limit = parseFloat(budgetLimit) || 0;
  const remaining = parseFloat((limit - totalCost).toFixed(2));
  const ratio = limit > 0 ? (totalCost / limit) * 100 : 0;
  return {
    isFeasible: totalCost <= limit,
    totalCost,
    remaining,
    ratio: Math.min(ratio, 100)
  };
}

/**
 * Compiles a list of preparation steps for the selected meals.
 */
function compileTodoSteps(recipesList, selectedMeals) {
  const steps = [];
  
  const slots = ['breakfast', 'lunch', 'dinner'];
  slots.forEach(slot => {
    const mealId = selectedMeals[slot];
    const recipe = findRecipeById(recipesList, mealId);
    if (!recipe) return;

    recipe.steps.forEach((stepText, idx) => {
      steps.push({
        key: `${recipe.id}_${idx}`,
        mealSlot: slot,
        recipeName: recipe.name,
        stepText: stepText,
        index: idx
      });
    });
  });

  return steps;
}

// ==========================================
// UI & EVENT CONTROLLER LAYER
// ==========================================

// DOM Elements cache
let themeToggleBtn, themeIcon;
let breakfastSelect, lunchSelect, dinnerSelect;
let breakfastPreview, lunchPreview, dinnerPreview;
let budgetLimitInput, totalCostVal, remainingVal, budgetProgressBar, budgetAlert;
let groceryContainer, todoContainer, todoProgressPercent;

function cacheDomElements() {
  themeToggleBtn = document.getElementById("theme-toggle");
  themeIcon = document.getElementById("theme-icon");
  breakfastSelect = document.getElementById("breakfast-select");
  lunchSelect = document.getElementById("lunch-select");
  dinnerSelect = document.getElementById("dinner-select");
  breakfastPreview = document.getElementById("breakfast-preview");
  lunchPreview = document.getElementById("lunch-preview");
  dinnerPreview = document.getElementById("dinner-preview");
  budgetLimitInput = document.getElementById("budget-limit");
  totalCostVal = document.getElementById("total-cost-val");
  remainingVal = document.getElementById("remaining-val");
  budgetProgressBar = document.getElementById("budget-progress-bar");
  budgetAlert = document.getElementById("budget-alert");
  groceryContainer = document.getElementById("grocery-list-container");
  todoContainer = document.getElementById("todo-list-container");
  todoProgressPercent = document.getElementById("todo-progress-percent");
}

/**
 * LocalStorage management
 */
function loadStateFromStorage() {
  try {
    const saved = localStorage.getItem("chefplan_state");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed);
    }
  } catch (e) {
    console.error("Could not load state from localStorage:", e);
  }
}

function saveStateToStorage() {
  try {
    localStorage.setItem("chefplan_state", JSON.stringify(state));
  } catch (e) {
    console.error("Could not save state to localStorage:", e);
  }
}

/**
 * Populates meal selector dropdowns based on recipe category.
 */
function populateSelectors() {
  if (!window.recipes) return;

  const bOptions = window.recipes.filter(r => r.category === "breakfast");
  const lOptions = window.recipes.filter(r => r.category === "lunch");
  const dOptions = window.recipes.filter(r => r.category === "dinner");

  populateDropdown(breakfastSelect, bOptions, state.selectedMeals.breakfast);
  populateDropdown(lunchSelect, lOptions, state.selectedMeals.lunch);
  populateDropdown(dinnerSelect, dOptions, state.selectedMeals.dinner);
}

function populateDropdown(selectElement, options, selectedVal) {
  // Clear extra options beyond the placeholder
  while (selectElement.options.length > 1) {
    selectElement.remove(1);
  }

  options.forEach(opt => {
    const el = document.createElement("option");
    el.value = opt.id;
    el.textContent = `${opt.name} (approx. $${calculateRecipeBaseCost(opt).toFixed(2)})`;
    if (opt.id === selectedVal) {
      el.selected = true;
    }
    selectElement.appendChild(el);
  });
}

function calculateRecipeBaseCost(recipe) {
  return recipe.ingredients.reduce((sum, ing) => sum + (ing.quantity * ing.unitPrice), 0);
}

/**
 * Updates the preview content under the selectors.
 */
function updateMealPreviews() {
  updateSlotPreview("breakfast", breakfastPreview);
  updateSlotPreview("lunch", lunchPreview);
  updateSlotPreview("dinner", dinnerPreview);
}

function sanitizeHTML(str) {
  const temp = document.createElement('div');
  temp.textContent = str;
  return temp.innerHTML;
}

function updateSlotPreview(slotName, previewElement) {
  const mealId = state.selectedMeals[slotName];
  const recipe = findRecipeById(window.recipes, mealId);

  if (!recipe) {
    previewElement.innerHTML = `<p class="empty-state">No ${slotName} selected</p>`;
    return;
  }

  const baseCost = calculateRecipeBaseCost(recipe).toFixed(2);
  previewElement.innerHTML = `
    <div class="meal-details-preview">
      <div class="meal-name-title">${sanitizeHTML(recipe.name)}</div>
      <div class="meal-info-meta">
        <span>⏱️ ${recipe.prepTime} mins</span>
        <span class="meal-cost">est. $${baseCost}</span>
      </div>
    </div>
  `;
}

/**
 * Re-evaluates totals, updates progress bars, grocery list, and cooking steps.
 */
function updateAppView() {
  const selectedIds = Object.values(state.selectedMeals).filter(id => !!id);
  
  // 1. Compile Groceries
  const groceryCats = compileGroceryList(window.recipes, selectedIds, state.activeSubstitutions);
  
  // 2. Budget Feasibility checks
  const totalCost = calculateTotalGroceryCost(groceryCats);
  const budgetStats = evaluateBudget(totalCost, state.budgetLimit);

  // Update budget display
  totalCostVal.textContent = `$${budgetStats.totalCost.toFixed(2)}`;
  
  if (budgetStats.remaining < 0) {
    remainingVal.textContent = `-$${Math.abs(budgetStats.remaining).toFixed(2)}`;
    remainingVal.className = "stat-value over-budget";
  } else {
    remainingVal.textContent = `$${budgetStats.remaining.toFixed(2)}`;
    remainingVal.className = "stat-value under-budget";
  }

  // Progress bar class styling
  budgetProgressBar.style.width = `${budgetStats.ratio}%`;
  budgetProgressBar.className = "progress-bar";
  if (budgetStats.ratio >= 100) {
    budgetProgressBar.classList.add("danger");
    budgetAlert.classList.remove("hidden");
  } else if (budgetStats.ratio >= 85) {
    budgetProgressBar.classList.add("warning");
    budgetAlert.classList.add("hidden");
  } else {
    budgetAlert.classList.add("hidden");
  }

  // 3. Render Grocery List
  renderGroceryList(groceryCats);

  // 4. Render Prep Todo List
  renderTodoList();
}

/**
 * Renders the compiled grocery categories to the DOM.
 */
function renderGroceryList(categories) {
  if (Object.keys(categories).length === 0) {
    groceryContainer.innerHTML = `<p class="empty-state">Select meals to generate your grocery list.</p>`;
    return;
  }

  groceryContainer.innerHTML = "";

  Object.entries(categories).forEach(([categoryName, items]) => {
    const catSection = document.createElement("div");
    catSection.className = "grocery-category-group";

    const title = document.createElement("h3");
    title.className = "category-header";
    title.textContent = categoryName;
    catSection.appendChild(title);

    items.forEach(item => {
      const itemKey = `${categoryName}_${item.name}`;
      const isChecked = !!state.checkedGroceryItems[itemKey];

      const itemRow = document.createElement("div");
      itemRow.className = "grocery-item-row";

      const left = document.createElement("div");
      left.className = "item-left";

      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.className = "grocery-checkbox";
      chk.checked = isChecked;
      chk.id = `chk-${itemKey.replace(/\s+/g, '-')}`;
      chk.addEventListener("change", (e) => {
        state.checkedGroceryItems[itemKey] = e.target.checked;
        saveStateToStorage();
      });

      const labelContainer = document.createElement("div");
      labelContainer.className = "grocery-label-container";

      const label = document.createElement("label");
      label.setAttribute("for", chk.id);
      label.className = "grocery-item-name";
      label.textContent = item.name;

      const qtySpan = document.createElement("span");
      qtySpan.className = "grocery-qty";
      qtySpan.textContent = `Quantity: ${item.quantity.toFixed(1).replace(/\.0$/, '')} ${item.unit}`;

      labelContainer.appendChild(label);
      labelContainer.appendChild(qtySpan);
      left.appendChild(chk);
      left.appendChild(labelContainer);

      const right = document.createElement("div");
      right.className = "item-right";

      const price = document.createElement("span");
      price.className = "item-price";
      price.textContent = `$${item.cost.toFixed(2)}`;
      right.appendChild(price);

      if (item.hasSubstitute) {
        const subBtn = document.createElement("button");
        subBtn.className = `substitute-badge ${item.isSubstituted ? 'active-sub' : ''}`;
        subBtn.textContent = item.isSubstituted ? "↩️ Reset Original" : "💡 Swap Alt";
        subBtn.title = item.isSubstituted ? `Swapped to: ${item.name}` : `Swap to: ${item.substituteName} (${item.substituteNote})`;
        subBtn.addEventListener("click", () => {
          state.activeSubstitutions[item.originalId] = !item.isSubstituted;
          saveStateToStorage();
          updateAppView();
        });
        right.appendChild(subBtn);

        if (item.isSubstituted) {
          const subNote = document.createElement("span");
          subNote.className = "substitute-note";
          subNote.textContent = item.substituteNote;
          right.appendChild(subNote);
        }
      }

      itemRow.appendChild(left);
      itemRow.appendChild(right);
      catSection.appendChild(itemRow);
    });

    groceryContainer.appendChild(catSection);
  });
}

/**
 * Renders the cooking todo list and recalculates progress.
 */
function renderTodoList() {
  const todoSteps = compileTodoSteps(window.recipes, state.selectedMeals);

  if (todoSteps.length === 0) {
    todoContainer.innerHTML = `<p class="empty-state">Select meals to generate your step-by-step preparation list.</p>`;
    todoProgressPercent.textContent = "0%";
    return;
  }

  todoContainer.innerHTML = "";
  let checkedCount = 0;

  todoSteps.forEach(step => {
    const isChecked = !!state.checkedTodoSteps[step.key];
    if (isChecked) checkedCount++;

    const stepCard = document.createElement("div");
    stepCard.className = "todo-item-card";

    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.className = "todo-checkbox";
    chk.id = `todo-${step.key}`;
    chk.checked = isChecked;
    chk.addEventListener("change", (e) => {
      state.checkedTodoSteps[step.key] = e.target.checked;
      saveStateToStorage();
      renderTodoList(); // Recalculate progress count and re-strike text
    });

    const details = document.createElement("div");
    details.className = "todo-details";

    const tag = document.createElement("span");
    tag.className = `todo-meal-tag ${step.mealSlot}-tag`;
    tag.textContent = `${step.mealSlot}: ${step.recipeName}`;

    const text = document.createElement("label");
    text.setAttribute("for", chk.id);
    text.className = "todo-text";
    text.textContent = step.stepText;

    details.appendChild(tag);
    details.appendChild(text);
    stepCard.appendChild(chk);
    stepCard.appendChild(details);

    todoContainer.appendChild(stepCard);
  });

  const progressRatio = todoSteps.length > 0 ? Math.round((checkedCount / todoSteps.length) * 100) : 0;
  todoProgressPercent.textContent = `${progressRatio}%`;
}

/**
 * Toggles the color theme between Dark & Light.
 */
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  
  document.documentElement.setAttribute("data-theme", newTheme);
  state.theme = newTheme;
  saveStateToStorage();

  if (newTheme === "dark") {
    themeIcon.textContent = "☀️";
    themeToggleBtn.setAttribute("aria-label", "Switch to light mode");
    themeToggleBtn.setAttribute("title", "Switch to light mode");
  } else {
    themeIcon.textContent = "🌙";
    themeToggleBtn.setAttribute("aria-label", "Switch to dark mode");
    themeToggleBtn.setAttribute("title", "Switch to dark mode");
  }
}

/**
 * Initializes the interface and connects events.
 */
function initApp() {
  cacheDomElements();
  loadStateFromStorage();

  // Initialize theme
  document.documentElement.setAttribute("data-theme", state.theme);
  if (state.theme === "dark") {
    themeIcon.textContent = "☀️";
  }

  // Populate UI values from State
  budgetLimitInput.value = state.budgetLimit.toFixed(2);
  populateSelectors();
  updateMealPreviews();
  updateAppView();

  // Attach Event Listeners
  themeToggleBtn.addEventListener("click", toggleTheme);

  budgetLimitInput.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val >= 0) {
      state.budgetLimit = val;
      saveStateToStorage();
      updateAppView();
    }
  });

  breakfastSelect.addEventListener("change", (e) => {
    state.selectedMeals.breakfast = e.target.value;
    saveStateToStorage();
    updateMealPreviews();
    updateAppView();
  });

  lunchSelect.addEventListener("change", (e) => {
    state.selectedMeals.lunch = e.target.value;
    saveStateToStorage();
    updateMealPreviews();
    updateAppView();
  });

  dinnerSelect.addEventListener("change", (e) => {
    state.selectedMeals.dinner = e.target.value;
    saveStateToStorage();
    updateMealPreviews();
    updateAppView();
  });
}

// Start app when DOM is fully prepared
if (typeof window !== 'undefined') {
  window.addEventListener("DOMContentLoaded", initApp);
}

// Export functions for test suite (if running in node test environment)
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
  module.exports = {
    state,
    findRecipeById,
    compileGroceryList,
    calculateTotalGroceryCost,
    evaluateBudget,
    compileTodoSteps
  };
}
