// === Конструктор персонажей D&D 5e ===
// Пока это заглушка: каркас визарда без логики шагов.
// Дальше сюда добавим state, рендер шагов и данные рас/классов.

"use strict";

// Список шагов визарда (пока пустые заглушки)
const STEPS = [
  { id: "race",    label: "Раса" },
  { id: "class",   label: "Класс" },
  { id: "stats",   label: "Характеристики" },
  { id: "skills",  label: "Навыки" },
  { id: "gear",    label: "Снаряжение" },
  { id: "details", label: "Детали" },
  { id: "sheet",   label: "Лист" },
];

// Текущее состояние визарда (пригодится позже)
const state = {
  currentStep: 0,
  race: null,
  class: null,
  stats: null,
  skills: [],
  gear: [],
  details: {},
};

// === DOM-элементы ===
const progressEl = document.getElementById("progress");
const contentEl = document.getElementById("step-content");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

// === Рендер прогресс-бара ===
function renderProgress() {
  progressEl.innerHTML = "";
  STEPS.forEach((step, i) => {
    const el = document.createElement("div");
    el.className = "progress-step";
    if (i === state.currentStep) el.classList.add("active");
    else if (i < state.currentStep) el.classList.add("done");
    el.textContent = step.label;
    progressEl.appendChild(el);
  });
}

// === Рендер текущего шага (пока заглушка) ===
function renderStep() {
  const step = STEPS[state.currentStep];
  contentEl.innerHTML = `
    <h2>${step.label}</h2>
    <p>Этот шаг пока в разработке. Скоро здесь появится выбор.</p>
  `;
}

// === Обновление кнопок навигации ===
function updateNav() {
  btnPrev.disabled = state.currentStep === 0;
  btnNext.disabled = state.currentStep === STEPS.length - 1;
}

// === Полный рендер ===
function render() {
  renderProgress();
  renderStep();
  updateNav();
}

// === Навигация ===
btnPrev.addEventListener("click", () => {
  if (state.currentStep > 0) {
    state.currentStep--;
    render();
  }
});

btnNext.addEventListener("click", () => {
  if (state.currentStep < STEPS.length - 1) {
    state.currentStep++;
    render();
  }
});

// === Старт ===
render();
