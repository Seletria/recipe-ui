const STORAGE_KEY = 'recipes';

const form = document.getElementById('recipe-form');
const list = document.getElementById('recipe-list');
const count = document.getElementById('recipe-count');
const emptyMessage = document.getElementById('empty-message');

function getRecipes() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveRecipes(recipes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

function renderRecipes() {
  const recipes = getRecipes();

  list.innerHTML = '';
  count.textContent = recipes.length;
  emptyMessage.hidden = recipes.length > 0;

  recipes.forEach((recipe) => {
    const li = document.createElement('li');
    li.className = 'recipe';

    const info = document.createElement('div');

    const title = document.createElement('h3');
    title.textContent = recipe.name;

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = `${recipe.category} · ${recipe.duration} min · ${recipe.difficulty}`;

    const ingredients = document.createElement('p');
    ingredients.className = 'ingredients';
    ingredients.textContent = recipe.ingredients.join(', ');

    info.append(title, meta, ingredients);

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';
    deleteButton.dataset.id = recipe.id;

    li.append(info, deleteButton);
    list.append(li);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const ingredients = document.getElementById('ingredients').value
    .split(',')
    .map((ingredient) => ingredient.trim())
    .filter(Boolean);

  if (ingredients.length === 0) {
    alert('Please enter at least one ingredient.');
    return;
  }

  const newRecipe = {
    id: Date.now(),
    name: document.getElementById('name').value.trim(),
    category: document.getElementById('category').value,
    duration: Number(document.getElementById('duration').value),
    difficulty: document.getElementById('difficulty').value,
    ingredients,
  };

  const recipes = getRecipes();
  // Newest recipe goes first
  recipes.unshift(newRecipe);
  saveRecipes(recipes);

  form.reset();
  renderRecipes();
});

list.addEventListener('click', (event) => {
  if (!event.target.classList.contains('delete-btn')) {
    return;
  }

  const id = Number(event.target.dataset.id);
  const recipes = getRecipes();
  const recipe = recipes.find((item) => item.id === id);

  if (!recipe) {
    return;
  }

  if (!confirm(`Delete "${recipe.name}"?`)) {
    return;
  }

  const remaining = recipes.filter((item) => item.id !== id);
  saveRecipes(remaining);
  renderRecipes();
});

renderRecipes();
