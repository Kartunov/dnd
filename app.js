// === Конструктор персонажей D&D 5e ===
"use strict";

// ---------- ДАННЫЕ: РАСЫ ----------
const LANGUAGES = [
  { id: "elvish",      name: "Эльфийский" },
  { id: "draconic",    name: "Драконорождённый" },
  { id: "giant",       name: "Великаний" },
  { id: "dwarvish",    name: "Дварфийский" },
  { id: "goblin",      name: "Гоблинский" },
  { id: "gnome",       name: "Гномий" },
  { id: "sylvan",      name: "Сильван" },
  { id: "abyssal",     name: "Бездны" },
  { id: "infernal",    name: "Инфернальный" },
];

const SKILLS = [
  { id: "athletics",    name: "Атлетика",           stat: "str" },
  { id: "acrobatics",   name: "Акробатика",         stat: "dex" },
  { id: "sleight",      name: "Ловкость рук",       stat: "dex" },
  { id: "stealth",      name: "Скрытность",         stat: "dex" },
  { id: "arcana",       name: "Магия",              stat: "int" },
  { id: "history",      name: "История",            stat: "int" },
  { id: "investigation",name: "Анализ",             stat: "int" },
  { id: "nature",       name: "Природа",            stat: "int" },
  { id: "religion",     name: "Религия",            stat: "int" },
  { id: "animal",       name: "Обращение с животными", stat: "wis" },
  { id: "insight",      name: "Проницательность",   stat: "wis" },
  { id: "medicine",     name: "Медицина",           stat: "wis" },
  { id: "perception",   name: "Внимательность",     stat: "wis" },
  { id: "survival",     name: "Выживание",          stat: "wis" },
  { id: "deception",    name: "Обман",              stat: "cha" },
  { id: "intimidation", name: "Запугивание",        stat: "cha" },
  { id: "performance",  name: "Выступление",        stat: "cha" },
  { id: "persuasion",   name: "Убеждение",          stat: "cha" },
];

const STATS = [
  { id: "str", name: "Сила" },
  { id: "dex", name: "Ловкость" },
  { id: "con", name: "Телосложение" },
  { id: "int", name: "Интеллект" },
  { id: "wis", name: "Мудрость" },
  { id: "cha", name: "Харизма" },
];

const RACES = [
  {
    id: "human",
    name: "Человек",
    size: "Средний",
    speed: 30,
    description: "Универсальная раса. Выберите один из двух вариантов бонусов.",
    variants: [
      {
        id: "standard",
        name: "Стандартный человек",
        summary: "+1 ко всем характеристикам, один язык на выбор.",
        abilityBonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
        choices: [
          { id: "language", type: "select-one", label: "Дополнительный язык", pool: LANGUAGES },
        ],
      },
      {
        id: "variant",
        name: "Вариантный человек",
        summary: "+1 к двум характеристикам на выбор, навык на выбор, черта (черты позже).",
        abilityBonuses: {},
        choices: [
          { id: "stat1", type: "select-one", label: "Первая характеристика (+1)", pool: STATS },
          { id: "stat2", type: "select-one", label: "Вторая характеристика (+1)", pool: STATS },
          { id: "skill", type: "select-one", label: "Навык", pool: SKILLS },
          // черта — задел на будущее, пока не добавляем
        ],
      },
    ],
  },
];

// ---------- ШАГИ ВИЗАРДА ----------
const STEPS = [
  { id: "race",    label: "Раса" },
  { id: "class",   label: "Класс" },
  { id: "stats",   label: "Характеристики" },
  { id: "skills",  label: "Навыки" },
  { id: "gear",    label: "Снаряжение" },
  { id: "details", label: "Детали" },
  { id: "sheet",   label: "Лист" },
];

// ---------- СОСТОЯНИЕ ----------
const state = {
  currentStep: 0,
  race: {
    raceId: null,        // "human"
    variantId: null,     // "standard" | "variant"
    choices: {},         // { language: "elvish", stat1: "str", ... }
  },
  class: null,
  stats: null,
  skills: [],
  gear: [],
  details: {},
};

// ---------- DOM ----------
const progressEl = document.getElementById("progress");
const contentEl = document.getElementById("step-content");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

// ---------- ХЕЛПЕРЫ ----------
function getRace() {
  return RACES.find(r => r.id === state.race.raceId) || null;
}
function getVariant() {
  const race = getRace();
  if (!race || !state.race.variantId) return null;
  return race.variants.find(v => v.id === state.race.variantId) || null;
}

// ---------- ПРОГРЕСС ----------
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

// ---------- ШАГ: РАСА ----------
function renderRaceStep() {
  const race = getRace();
  const variant = getVariant();

  // 1. Выбор расы
  let html = `<h2>Раса</h2>`;
  html += `<div class="card-grid">`;
  RACES.forEach(r => {
    const selected = state.race.raceId === r.id ? " selected" : "";
    html += `
      <button type="button" class="card${selected}" data-race="${r.id}">
        <strong>${r.name}</strong>
        <span class="card-meta">Размер: ${r.size} · Скорость: ${r.speed} фт</span>
        <span class="card-desc">${r.description}</span>
      </button>`;
  });
  html += `</div>`;

  // 2. Выбор варианта (если раса выбрана)
  if (race) {
    html += `<h3>Вариант бонусов</h3><div class="card-grid">`;
    race.variants.forEach(v => {
      const selected = state.race.variantId === v.id ? " selected" : "";
      html += `
        <button type="button" class="card${selected}" data-variant="${v.id}">
          <strong>${v.name}</strong>
          <span class="card-desc">${v.summary}</span>
        </button>`;
    });
    html += `</div>`;
  }

  // 3. Подвыборы варианта
  if (variant) {
    html += `<h3>Дополнительные выборы</h3>`;
    variant.choices.forEach(choice => {
      const current = state.race.choices[choice.id] || "";
      html += `
        <label class="field">
          <span class="field-label">${choice.label}</span>
          <select data-choice="${choice.id}">
            <option value="">— выберите —</option>
            ${choice.pool.map(opt => `
              <option value="${opt.id}"${current === opt.id ? " selected" : ""}>${opt.name}</option>
            `).join("")}
          </select>
        </label>`;
    });
  }

  contentEl.innerHTML = html;

  // обработчики
  contentEl.querySelectorAll("[data-race]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.race.raceId = btn.dataset.race;
      state.race.variantId = null;
      state.race.choices = {};
      render();
    });
  });
  contentEl.querySelectorAll("[data-variant]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.race.variantId = btn.dataset.variant;
      state.race.choices = {};
      render();
    });
  });
  contentEl.querySelectorAll("[data-choice]").forEach(sel => {
    sel.addEventListener("change", () => {
      state.race.choices[sel.dataset.choice] = sel.value || null;
      render();
    });
  });
}

// ---------- РЕНДЕР ШАГА ----------
function renderStep() {
  const step = STEPS[state.currentStep];
  if (step.id === "race") return renderRaceStep();
  contentEl.innerHTML = `
    <h2>${step.label}</h2>
    <p>Этот шаг пока в разработке.</p>
  `;
}

// ---------- КНОПКИ ----------
function updateNav() {
  btnPrev.disabled = state.currentStep === 0;
  btnNext.disabled = state.currentStep === STEPS.length - 1;
}

// ---------- ОБЩИЙ РЕНДЕР ----------
function render() {
  renderProgress();
  renderStep();
  updateNav();
}

btnPrev.addEventListener("click", () => {
  if (state.currentStep > 0) { state.currentStep--; render(); }
});
btnNext.addEventListener("click", () => {
  if (state.currentStep < STEPS.length - 1) { state.currentStep++; render(); }
});

render();
