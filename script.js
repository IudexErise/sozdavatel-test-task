// Задание 1

const toggleViewButton = document.querySelector('#toggleView');
const tilesContainer = document.querySelector('#tilesContainer');
const showMoreButton = document.querySelector('#showMore');

toggleViewButton.addEventListener('click', function () {
  if (tilesContainer.className === 'tilesContainerTable') {
    tilesContainer.className = 'tilesContainerList';
    toggleViewButton.textContent = 'Показать таблицей'
  } else {
    tilesContainer.className = 'tilesContainerTable';
    toggleViewButton.textContent = 'Показать списком'
  }
});

function request() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([{}, {}, {}]);
    }, 500);
  });
}

showMoreButton.addEventListener('click', async function () {
  showMoreButton.disabled = true;
  showMoreButton.textContent = 'Загрузка...';

  const data = await request();

  data.forEach(() => {
    const div = document.createElement('div');
    div.className = 'tile';
    tilesContainer.appendChild(div);
  });

  showMoreButton.disabled = false;
  showMoreButton.textContent = 'Показать еще';
});

// Задание 2
const form = document.querySelector('#validateForm');

form.addEventListener("submit", (e) => {
  alert('Успешно');
});

// Задание 3 
function setPlusIcon() {
  const listItems = document.querySelectorAll('#menu li');

  listItems.forEach((li) => {
    const subList = li.querySelector('ul');
    const link = li.querySelector('a');

    if (!link) return;

    if (subList) {
      subList.style.display = 'none';
      link.textContent = '[+] ' + link.textContent;
    }
    link.onclick = aClick;
  });
}

function setPlusIcon() {
  const items = document.querySelectorAll('#menu li');

  items.forEach(li => {
    const subList = li.querySelector('ul');
    const link = li.querySelector('a');

    if (!link) return;

    if (subList) {
      li.classList.add('has-children');
    }

    link.onclick = aClick;
  });
}

function aClick(e) {
  const link = e.currentTarget;
  const li = link.closest('li');
  const subList = li.querySelector('ul');

  if (!subList) return true;

  const isOpen = li.classList.toggle('open');
  subList.style.display = isOpen ? 'block' : 'none';

  e.preventDefault();
}

document.addEventListener('DOMContentLoaded', setPlusIcon);

// Задание 4

const undoForm = document.querySelector('#undoForm');
const undoButton = document.querySelector('#undo');

let history = [];

function getFormState(form) {
  const data = {};

  Array.from(form.elements).forEach(el => {
    if (!el.name) return;

    if (el.type === 'checkbox') {
      data[el.name] = el.checked;
    } else {
      data[el.name] = el.value;
    }
  });

  return data;
}

function setFormState(form, state) {
  Array.from(form.elements).forEach(el => {
    if (!el.name || !(el.name in state)) return;

    if (el.type === 'checkbox') {
      el.checked = state[el.name];
    } else {
      el.value = state[el.name];
    }
  });
}

function saveState() {
  history.push(getFormState(undoForm));
}

function undo() {
  if (history.length <= 1) return;

  history.pop();

  const prevState = history[history.length - 1];
  setFormState(undoForm, prevState);
}

undoForm.addEventListener('input', saveState);

undoButton.addEventListener('click', undo);

document.addEventListener('DOMContentLoaded', () => {
  saveState();
});