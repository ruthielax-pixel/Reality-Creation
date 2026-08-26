const storageKey = 'future-self-practice-v2';

const fields = {};
document.querySelectorAll('textarea[data-key]').forEach((element) => {
  fields[element.dataset.key] = element;
});

const summaryBox = document.getElementById('summary');
const resetBtn = document.getElementById('resetBtn');
const saveBtn = document.getElementById('saveBtn');

function loadSavedData() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    Object.entries(fields).forEach(([key, element]) => {
      if (parsed[key]) {
        element.value = parsed[key];
      }
    });
  } catch (error) {
    console.warn('Could not parse saved data', error);
  }
}

function saveData() {
  const payload = Object.fromEntries(
    Object.entries(fields).map(([key, element]) => [key, element.value.trim()])
  );

  localStorage.setItem(storageKey, JSON.stringify(payload));
  updateSummary();
}

function updateSummary() {
  const values = Object.values(fields)
    .map((element) => element.value.trim())
    .filter(Boolean);

  if (!values.length) {
    summaryBox.textContent = 'אני בונה את המציאות שלי, שורה אחר שורה, יום אחר יום.';
    return;
  }

  summaryBox.textContent = values.slice(0, 10).join('\n\n');
}

Object.values(fields).forEach((element) => {
  element.addEventListener('input', saveData);
});

if (saveBtn) {
  saveBtn.addEventListener('click', saveData);
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    Object.values(fields).forEach((element) => {
      element.value = '';
    });
    localStorage.removeItem(storageKey);
    updateSummary();
  });
}

loadSavedData();
updateSummary();
