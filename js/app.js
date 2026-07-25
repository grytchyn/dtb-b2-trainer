/* ============================================
   DTB B2 Trainer — Application Logic
   Zero dependencies, pure vanilla JS
   ============================================ */

(function() {
  'use strict';

  // ===== STATE =====
  const state = {
    currentView: 'menu',
    currentCategory: null,
    currentTest: null,     // Array of questions for current test
    currentIndex: 0,
    answers: {},           // { questionId: userAnswer }
    checked: {},           // { questionId: true/false }
    correctCount: 0,
    totalQuestions: 0,
    answeredQuestions: 0,
    isRandomMode: false,
    randomQuestions: []    // Pool for random mode
  };

  // ===== DOM REFS =====
  const $ = id => document.getElementById(id);
  const menuView = $('menuView');
  const testView = $('testView');
  const resultView = $('resultView');
  const categoriesGrid = $('categoriesGrid');
  const questionArea = $('questionArea');
  const testTitle = $('testTitle');
  const testProgress = $('testProgress');
  const scoreCorrect = $('scoreCorrect');
  const scoreTotal = $('scoreTotal');
  const totalCorrect = $('totalCorrect');
  const totalAnswered = $('totalAnswered');
  const progressPercent = $('progressPercent');
  const progressBar = $('progressBar');
  const backBtn = $('backBtn');
  const checkBtn = $('checkBtn');
  const showBtn = $('showBtn');
  const nextBtn = $('nextBtn');
  const retryBtn = $('retryBtn');
  const menuBtn = $('menuBtn');
  const randomTestBtn = $('randomTestBtn');

  // ===== INIT =====
  function init() {
    renderMenu();
    loadProgress();
    bindEvents();
  }

  // ===== MENU =====
  function renderMenu() {
    categoriesGrid.innerHTML = '';
    const categories = Object.keys(DTB_CATEGORIES);
    
    categories.forEach(catKey => {
      const cat = DTB_CATEGORIES[catKey];
      const data = DTB_DATA[catKey];
      if (!data || data.length === 0) return;
      
      const card = document.createElement('div');
      card.className = 'category-card';
      card.dataset.category = catKey;
      
      const count = data.length;
      const versions = data.map(d => d.title).join(', ');
      
      card.innerHTML = `
        <div class="category-icon">${cat.icon || '📄'}</div>
        <div class="category-info">
          <h3>${cat.name || catKey}</h3>
          <p>${cat.name_ru || ''}</p>
          <div class="category-count">${count} ${count === 1 ? 'тест' : 'тестов'}</div>
        </div>
      `;
      
      card.addEventListener('click', () => startCategory(catKey, 0));
      categoriesGrid.appendChild(card);
    });
  }

  // ===== START CATEGORY / TEST =====
  function startCategory(category, startIndex) {
    state.currentCategory = category;
    state.isRandomMode = false;
    
    const data = DTB_DATA[category];
    if (!data || data.length === 0) return;
    
    // Check if category has sections with items (like lesen_teil_1 has multiple versions)
    // or single complex items
    state.currentTest = data;
    state.currentIndex = startIndex || 0;
    state.answers = {};
    state.checked = {};
    state.correctCount = 0;
    state.totalQuestions = countAllQuestions(data);
    state.answeredQuestions = 0;
    
    showView('test');
    renderQuestion();
  }

  function countAllQuestions(testData) {
    if (!testData) return 0;
    let count = 0;
    testData.forEach(item => {
      if (item.persons) count += item.persons.length;
      else if (item.questions) count += item.questions.length;
      else if (item.gaps) count += item.gaps.length;
      else if (item.posts) count += item.posts.length;
      else count += 1;
    });
    return count;
  }

  // ===== RENDER QUESTION =====
  function renderQuestion() {
    if (!state.currentTest || state.currentIndex >= state.currentTest.length) {
      showResult();
      return;
    }
    
    const item = state.currentTest[state.currentIndex];
    const cat = DTB_CATEGORIES[state.currentCategory];
    const total = state.currentTest.length;
    
    testTitle.textContent = item.title || 'Тест';
    testProgress.textContent = `${state.currentIndex + 1} / ${total}`;
    updateProgressBar();
    
    const qt = item.type;
    
    switch (qt) {
      case 'matching': renderMatching(item); break;
      case 'matching_forum': renderForumMatching(item); break;
      case 'mixed': renderMixedText(item); break;
      case 'fill_gaps': renderFillGaps(item); break;
      case 'listening': renderListening(item); break;
      case 'telefonnotiz': renderTelefonnotiz(item); break;
      default: renderGeneric(item);
    }
    
    // Reset buttons
    checkBtn.disabled = false;
    showBtn.disabled = false;
    nextBtn.disabled = true;
    
    // Clear checked state for this item
    const key = getItemKey(item);
    if (state.checked[key]) {
      // Already checked - restore state
      applyCheckedState(item, key);
    }
  }

  function getItemKey(item) {
    return item.id || `${state.currentCategory}_${state.currentIndex}`;
  }

  // ===== MATCHING (Lesen 1) — кнопки a-h с мгновенной проверкой =====
  function renderMatching(item) {
    const key = getItemKey(item);
    const userAnswers = state.answers[key] || {};
    
    let html = `
      <div class="question-block">
        <div class="question-text">
          ${item.instruction}
          <button class="btn-translate toggle-translate">🇷🇺 Показать перевод</button>
          <div class="translation-text">${item.instruction_ru || ''}</div>
        </div>
      </div>
      <div class="matching-container">
        <div class="matching-column">
          <div style="font-weight:600;color:var(--text-secondary);margin-bottom:8px;font-size:0.85rem;">👤 Personen</div>
    `;
    
    item.persons.forEach(p => {
      const val = userAnswers[p.id] || '';
      
      html += `
        <div class="matching-item person-block">
          <div class="person-text"><span class="person-label">${p.id}.</span> ${p.text}
            <button class="btn-translate toggle-translate" data-target="p${p.id}">🇷🇺</button>
            <div class="translation-text" id="p${p.id}">${p.translation || ''}</div>
          </div>
          <div class="option-buttons" data-key="${key}" data-person="${p.id}">
      `;
      
      item.options.forEach(o => {
        const selected = val === o.id;
        let cls = 'opt-btn';
        if (selected && val === p.correct) cls += ' opt-correct opt-disabled';
        else if (selected && val !== p.correct) cls += ' opt-wrong opt-disabled';
        else if (selected) cls += ' opt-selected';
        if (state.checked[key]) cls += ' opt-disabled';
        html += `<button class="${cls}" data-value="${o.id}">${o.id}</button>`;
      });
      
      html += `</div></div>`;
    });
    
    html += `</div><div class="matching-column">
      <div style="font-weight:600;color:var(--text-secondary);margin-bottom:8px;font-size:0.85rem;">🏷️ Überschriften</div>`;
    
    // Right column: full texts always visible
    item.options.forEach(o => {
      html += `<div class="matching-item opt-card">
        <div class="opt-header"><strong>${o.id})</strong> ${o.text}
          <button class="btn-translate toggle-translate" data-target="o${o.id}">🇷🇺</button>
          <div class="translation-text" id="o${o.id}">${o.translation || ''}</div>
        </div>`;
      if (o.full_text) {
        html += `<div class="opt-fulltext">${o.full_text}
          <button class="btn-translate toggle-translate" data-target="ftr${o.id}">🇷🇺 Показать перевод</button>
          <div class="translation-text" id="ftr${o.id}">${o.full_text_ru || ''}</div>
        </div>`;
      }
      html += `</div>`;
    });
    
    html += `</div></div>`;
    
    questionArea.innerHTML = html;
    
    // Bind option button clicks (instant check)
    questionArea.querySelectorAll('.opt-btn:not(.opt-disabled)').forEach(btn => {
      btn.addEventListener('click', function() {
        const parentDiv = this.closest('.option-buttons');
        const pk = parentDiv.dataset.key;
        const pid = parseInt(parentDiv.dataset.person);
        const val = this.dataset.value;
        const person = item.persons.find(p => p.id === pid);
        
        // Deselect all in this group
        parentDiv.querySelectorAll('.opt-btn').forEach(b => {
          b.classList.remove('opt-selected', 'opt-correct', 'opt-wrong');
        });
        this.classList.add('opt-selected');
        
        // Store answer
        if (!state.answers[pk]) state.answers[pk] = {};
        state.answers[pk][pid] = val;
        
        // Instant check: green for correct, red+show correct for wrong
        if (val === person.correct) {
          this.classList.remove('opt-selected');
          this.classList.add('opt-correct');
        } else {
          this.classList.remove('opt-selected');
          this.classList.add('opt-wrong');
          parentDiv.querySelectorAll('.opt-btn').forEach(b => {
            if (b.dataset.value === person.correct) {
              b.classList.add('opt-correct');
            }
          });
        }
        
        // Disable buttons for this person
        parentDiv.querySelectorAll('.opt-btn').forEach(b => b.classList.add('opt-disabled'));
        
        updateMatchingScore(key, item);
        saveProgress();
      });
    });
    
    bindTranslateButtons();
  }
  
  function updateMatchingScore(key, item) {
    const userAnswers = state.answers[key] || {};
    let correct = 0;
    let total = (item.persons || []).length;
    (item.persons || []).forEach(p => {
      if (userAnswers[p.id] && userAnswers[p.id] === p.correct) correct++;
    });
    state.correctCount += correct - (state._prevMatchingScore || 0);
    state._prevMatchingScore = correct;
    state.answeredQuestions = total;
    scoreCorrect.textContent = state.correctCount;
    scoreTotal.textContent = state.answeredQuestions;
    updateGlobalStats();
  }

  // ===== FORUM MATCHING (Lesen 3) =====
  function renderForumMatching(item) {
    const key = getItemKey(item);
    const userAnswers = state.answers[key] || {};
    
    let html = `
      <div class="question-block">
        <div class="question-text">
          ${item.instruction}
          <button class="btn-translate toggle-translate">🇷🇺 Показать перевод</button>
          <div class="translation-text">${item.instruction_ru || ''}</div>
        </div>
      </div>
      <div class="matching-container">
        <div class="matching-column">
          <div style="font-weight:600;color:var(--text-secondary);margin-bottom:8px;font-size:0.85rem;">💬 Beiträge</div>
    `;
    
    item.posts.forEach(p => {
      const val = userAnswers[p.id] || '';
      html += `<div class="matching-item">
        <span class="person-label">${p.id}. ${p.author}:</span> ${p.text}
        <button class="btn-translate toggle-translate" data-target="fp${p.id}">🇷🇺</button>
        <div class="translation-text" id="fp${p.id}">${p.translation || ''}</div>
        <select class="matching-select" data-person="${p.id}" data-key="${key}">
          <option value="">— Antwort —</option>
      `;
      item.answers.forEach(a => {
        html += `<option value="${a.id}" ${val === a.id ? 'selected' : ''}>${a.id}) ${a.author}</option>`;
      });
      html += `<option value="x" ${val === 'x' ? 'selected' : ''}>x) Keine passende Antwort</option>`;
      html += `</select></div>`;
    });
    
    html += `</div><div class="matching-column">
      <div style="font-weight:600;color:var(--text-secondary);margin-bottom:8px;font-size:0.85rem;">💬 Antworten</div>`;
    
    item.answers.forEach(a => {
      html += `<div class="matching-item"><strong>${a.id}) ${a.author}:</strong> ${a.text}
        <button class="btn-translate toggle-translate" data-target="fa${a.id}">🇷🇺</button>
        <div class="translation-text" id="fa${a.id}">${a.translation || ''}</div>
      </div>`;
    });
    
    html += `</div></div>`;
    
    questionArea.innerHTML = html;
    
    questionArea.querySelectorAll('.matching-select').forEach(sel => {
      sel.addEventListener('change', function() {
        const pk = this.dataset.key;
        const pid = parseInt(this.dataset.person);
        if (!state.answers[pk]) state.answers[pk] = {};
        state.answers[pk][pid] = this.value;
        saveProgress();
      });
    });
    
    bindTranslateButtons();
  }

  // ===== MIXED TEXT (Lesen 2) =====
  function renderMixedText(item) {
    const key = getItemKey(item);
    const userAnswers = state.answers[key] || {};
    
    let html = `
      <div class="question-block">
        <div class="question-text">
          ${item.text}
          <button class="btn-translate toggle-translate">🇷🇺 Показать перевод</button>
          <div class="translation-text">${item.translation || ''}</div>
        </div>
      </div>
    `;
    
    item.questions.forEach((q, idx) => {
      const qKey = `${key}_q${idx}`;
      const ua = userAnswers[qKey];
      
      html += `<div class="question-block" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border-color);">
        <div class="question-text" style="font-size:0.9rem;">
          ${q.id || (idx+1)}. ${q.text}
          <button class="btn-translate toggle-translate" data-target="q${idx}">🇷🇺</button>
          <div class="translation-text" id="q${idx}">${q.translation || ''}</div>
        </div>
      `;
      
      if (q.type === 'choice') {
        html += `<div class="choice-group">`;
        q.options.forEach(o => {
          html += `<button class="option-btn choice-btn ${ua === o.id ? 'selected' : ''}" 
            data-qkey="${qKey}" data-value="${o.id}">
            ${o.id}) ${o.text}
          </button>`;
        });
        html += `</div>`;
      } else {
        // Richtig/Falsch
        html += `<div class="tf-buttons">
          <button class="btn-tf richtig ${ua === 'Richtig' ? 'selected-tf' : ''}" 
            data-qkey="${qKey}" data-value="Richtig">✔️ Richtig</button>
          <button class="btn-tf falsch ${ua === 'Falsch' ? 'selected-tf' : ''}" 
            data-qkey="${qKey}" data-value="Falsch">❌ Falsch</button>
        </div>`;
      }
      
      html += `</div>`;
    });
    
    questionArea.innerHTML = html;
    
    // Bind TF buttons
    questionArea.querySelectorAll('.btn-tf').forEach(btn => {
      btn.addEventListener('click', function() {
        const qk = this.dataset.qkey;
        const val = this.dataset.value;
        if (!state.answers[key]) state.answers[key] = {};
        state.answers[key][qk] = val;
        
        // Visual feedback
        const parent = this.parentElement;
        parent.querySelectorAll('.btn-tf').forEach(b => b.classList.remove('selected-tf'));
        this.classList.add('selected-tf');
        saveProgress();
      });
    });
    
    // Bind choice buttons
    questionArea.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const qk = this.dataset.qkey;
        const val = this.dataset.value;
        if (!state.answers[key]) state.answers[key] = {};
        state.answers[key][qk] = val;
        
        this.parentElement.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        saveProgress();
      });
    });
    
    bindTranslateButtons();
  }

  // ===== FILL GAPS (Sprachbausteine) =====
  function renderFillGaps(item) {
    const key = getItemKey(item);
    const userAnswers = state.answers[key] || {};
    
    let text = item.letter_text;
    
    // Replace gaps with selects
    if (item.gaps) {
      item.gaps.forEach(g => {
        const gapNum = g.number;
        const val = userAnswers[gapNum] || '';
        
        let options = '<option value="">___</option>';
        if (item.options && typeof item.options === 'object') {
          const keys = Object.keys(item.options).sort();
          keys.forEach(k => {
            options += `<option value="${k}" ${val === k ? 'selected' : ''}>${k}) ${item.options[k]}</option>`;
          });
        }
        
        const select = `<span class="gap-wrapper"><select class="gap-select" data-key="${key}" data-gap="${gapNum}">${options}</select></span>`;
        
        // Replace (46), [46] or 46 in the text
        text = text.replace(`(${gapNum})`, select);
        text = text.replace(`[${gapNum}]`, select);
        text = text.replace(new RegExp(`\\b${gapNum}\\b(?=[\\s,\\.;!?])`), select);
      });
    }
    
    let html = `
      <div class="question-block">
        <div class="letter-container">${text.replace(/\n/g, '<br>')}</div>
        <button class="btn-translate toggle-translate">🇷🇺 Показать перевод письма</button>
        <div class="translation-text">${(item.letter_translation || '').replace(/\n/g, '<br>')}</div>
      </div>
    `;
    
    questionArea.innerHTML = html;
    
    questionArea.querySelectorAll('.gap-select').forEach(sel => {
      sel.addEventListener('change', function() {
        const k = this.dataset.key;
        const gap = parseInt(this.dataset.gap);
        if (!state.answers[k]) state.answers[k] = {};
        state.answers[k][gap] = this.value;
        saveProgress();
      });
    });
    
    bindTranslateButtons();
  }

  // ===== LISTENING =====
  function renderListening(item) {
    const key = getItemKey(item);
    const userAnswers = state.answers[key] || {};
    
    let html = `
      <div class="question-block">
        <div class="question-text">
          ${item.instruction}
          <button class="btn-translate toggle-translate">🇷🇺 Показать перевод</button>
          <div class="translation-text">${item.instruction_ru || ''}</div>
        </div>
      </div>
    `;
    
    if (item.audio_src) {
      html += `<div class="audio-player">
        <audio controls src="${item.audio_src}"></audio>
      </div>`;
    } else {
      html += `<div class="audio-player" style="color:var(--text-muted);font-size:0.85rem;">
        ⚠️ Аудиофайл не найден. Добавьте файл в папку audio/.
      </div>`;
    }
    
    if (item.transcript) {
      html += `<div class="transcript-block">
        <strong>Транскрипт:</strong> ${item.transcript}
      </div>`;
    }
    
    if (item.questions) {
      item.questions.forEach((q, idx) => {
        const qKey = `${key}_q${idx}`;
        const ua = userAnswers[qKey] || '';
        
        html += `<div class="question-block" style="margin-top:16px;">
          <div class="question-text">${q.id || (idx+1)}. ${q.text}</div>
          <div class="choice-group">`;
        
        (q.options || []).forEach(o => {
          html += `<button class="option-btn choice-btn ${ua === o.id ? 'selected' : ''}" 
            data-qkey="${qKey}" data-value="${o.id}">${o.id}) ${o.text}</button>`;
        });
        
        html += `</div></div>`;
      });
    }
    
    questionArea.innerHTML = html;
    
    questionArea.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const qk = this.dataset.qkey;
        const val = this.dataset.value;
        if (!state.answers[key]) state.answers[key] = {};
        state.answers[key][qk] = val;
        this.parentElement.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        saveProgress();
      });
    });
    
    bindTranslateButtons();
  }

  // ===== TELEFONNOTIZ =====
  function renderTelefonnotiz(item) {
    const key = getItemKey(item);
    const userAnswers = state.answers[key] || {};
    
    let html = `
      <div class="question-block">
        <div class="question-text">
          ${item.instruction}
          <button class="btn-translate toggle-translate">🇷🇺 Показать перевод</button>
          <div class="translation-text">${item.instruction_ru || ''}</div>
        </div>
      </div>
    `;
    
    if (item.audio_src) {
      html += `<div class="audio-player"><audio controls src="${item.audio_src}"></audio></div>`;
    }
    
    html += `<div class="letter-container" style="max-width:500px;margin:0 auto;">
      <div style="font-size:1.1rem;font-weight:600;margin-bottom:16px;text-align:center;">📞 Telefonnotiz</div>
    `;
    
    (item.fields || []).forEach(f => {
      const val = userAnswers[f.name] || '';
      html += `<div style="margin-bottom:12px;">
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:4px;">${f.label}</div>
        <input type="text" class="gap-select" style="width:100%;padding:10px;" 
          data-key="${key}" data-field="${f.name}" value="${val}" placeholder="${f.label}">
      </div>`;
    });
    
    html += `</div>`;
    
    questionArea.innerHTML = html;
    
    questionArea.querySelectorAll('input[data-field]').forEach(inp => {
      inp.addEventListener('input', function() {
        const k = this.dataset.key;
        const field = this.dataset.field;
        if (!state.answers[k]) state.answers[k] = {};
        state.answers[k][field] = this.value;
        saveProgress();
      });
    });
    
    bindTranslateButtons();
  }

  function renderGeneric(item) {
    questionArea.innerHTML = `<div class="question-block">
      <div class="question-text">${item.title || 'Тест'}</div>
      <p style="color:var(--text-secondary);padding:20px;">Выберите вариант ответа.</p>
    </div>`;
  }

  // ===== TRANSLATE BUTTONS =====
  function bindTranslateButtons() {
    questionArea.querySelectorAll('.toggle-translate').forEach(btn => {
      btn.addEventListener('click', function() {
        const target = this.dataset.target;
        let transBlock;
        
        if (target) {
          transBlock = document.getElementById(target);
        } else {
          // Find sibling translation block
          transBlock = this.nextElementSibling;
          while (transBlock && !transBlock.classList.contains('translation-text')) {
            transBlock = transBlock.nextElementSibling;
          }
        }
        
        if (transBlock) {
          transBlock.classList.toggle('show');
          this.textContent = transBlock.classList.contains('show') ? '🇷🇺 Скрыть перевод' : '🇷🇺 Показать перевод';
        }
      });
    });
    
    // Full-text toggle buttons
    questionArea.querySelectorAll('.toggle-fulltext').forEach(btn => {
      btn.addEventListener('click', function() {
        const target = this.dataset.target;
        const textBlock = document.getElementById(target);
        if (textBlock) {
          if (textBlock.style.display === 'none' || !textBlock.style.display) {
            textBlock.style.display = 'block';
            this.textContent = '📖 Скрыть полный текст';
          } else {
            textBlock.style.display = 'none';
            this.textContent = '📖 Показать полный текст';
          }
        }
      });
    });
  }

  // ===== CHECK ANSWERS =====
  function checkCurrent() {
    const item = state.currentTest[state.currentIndex];
    const key = getItemKey(item);
    
    if (state.checked[key]) {
      // Already checked, just show result
      return;
    }
    
    const userAnswers = state.answers[key] || {};
    let allAnswered = true;
    let correctCount = 0;
    let totalChecks = 0;
    
    // Check based on type
    if (item.type === 'matching' || item.type === 'matching_forum') {
      const persons = item.persons || item.posts || [];
      totalChecks = persons.length;
      
      persons.forEach(p => {
        const ua = userAnswers[p.id];
        if (!ua || ua === '') { allAnswered = false; return; }
        
        const isCorrect = ua === p.correct;
        if (isCorrect) correctCount++;
        
        // Mark select
        const sel = questionArea.querySelector(`.matching-select[data-person="${p.id}"]`);
        if (sel) {
          sel.classList.remove('correct', 'wrong');
          sel.classList.add(isCorrect ? 'correct' : 'wrong');
          sel.disabled = true;
        }
      });
    } else if (item.type === 'mixed') {
      totalChecks = item.questions.length;
      
      item.questions.forEach((q, idx) => {
        const qKey = `${key}_q${idx}`;
        const ua = userAnswers[qKey];
        if (!ua) { allAnswered = false; return; }
        
        const isCorrect = ua === q.correct;
        if (isCorrect) correctCount++;
        
        if (q.type === 'choice') {
          questionArea.querySelectorAll(`.choice-btn[data-qkey="${qKey}"]`).forEach(b => {
            b.classList.remove('selected', 'correct', 'wrong');
            b.classList.add('disabled');
            if (b.dataset.value === q.correct) b.classList.add('correct');
            if (b.dataset.value === ua && ua !== q.correct) b.classList.add('wrong');
          });
        } else {
          questionArea.querySelectorAll(`.btn-tf[data-qkey="${qKey}"]`).forEach(b => {
            b.classList.remove('selected-tf', 'correct-tf', 'wrong-tf');
            b.classList.add('disabled');
            if (b.dataset.value === q.correct) b.classList.add('correct-tf');
            if (b.dataset.value === ua && ua !== q.correct) b.classList.add('wrong-tf');
          });
        }
      });
    } else if (item.type === 'fill_gaps') {
      totalChecks = item.gaps.length;
      
      item.gaps.forEach(g => {
        const ua = userAnswers[g.number];
        if (!ua || ua === '') { allAnswered = false; return; }
        
        // Check with answer_map first, then direct
        let correctAnswer = g.correct;
        if (item.answer_map && item.answer_map[g.number]) {
          correctAnswer = item.answer_map[g.number];
        }
        
        const isCorrect = ua === correctAnswer;
        if (isCorrect) correctCount++;
        
        const sel = questionArea.querySelector(`.gap-select[data-gap="${g.number}"]`);
        if (sel) {
          sel.classList.remove('correct', 'wrong');
          sel.classList.add(isCorrect ? 'correct' : 'wrong');
          sel.disabled = true;
        }
      });
    } else if (item.type === 'listening' && item.questions) {
      totalChecks = item.questions.length;
      
      item.questions.forEach((q, idx) => {
        const qKey = `${key}_q${idx}`;
        const ua = userAnswers[qKey];
        if (!ua) { allAnswered = false; return; }
        
        const isCorrect = ua === q.correct;
        if (isCorrect) correctCount++;
        
        questionArea.querySelectorAll(`.choice-btn[data-qkey="${qKey}"]`).forEach(b => {
          b.classList.remove('selected', 'correct', 'wrong');
          b.classList.add('disabled');
          if (b.dataset.value === q.correct) b.classList.add('correct');
          if (b.dataset.value === ua && ua !== q.correct) b.classList.add('wrong');
        });
      });
    } else {
      // Generic: mark as checked
      totalChecks = 1;
      correctCount = 1;
    }
    
    if (!allAnswered && totalChecks > 0) {
      alert('⚠️ Пожалуйста, ответьте на все вопросы перед проверкой!');
      return;
    }
    
    state.checked[key] = true;
    state.correctCount += correctCount;
    state.answeredQuestions += totalChecks;
    
    // Update display
    scoreCorrect.textContent = state.correctCount;
    scoreTotal.textContent = state.answeredQuestions;
    updateGlobalStats();
    
    checkBtn.disabled = true;
    showBtn.disabled = true;
    nextBtn.disabled = false;
    
    saveProgress();
  }

  // ===== SHOW ANSWERS =====
  function showAnswers() {
    const item = state.currentTest[state.currentIndex];
    const key = getItemKey(item);
    
    // Reveal correct answers visually
    if (item.type === 'matching' || item.type === 'matching_forum') {
      const persons = item.persons || item.posts || [];
      persons.forEach(p => {
        const sel = questionArea.querySelector(`.matching-select[data-person="${p.id}"]`);
        if (sel && !sel.disabled) {
          sel.value = p.correct;
          sel.classList.add('revealed');
          sel.disabled = true;
        }
      });
    } else if (item.type === 'fill_gaps') {
      item.gaps.forEach(g => {
        let correctAnswer = g.correct;
        if (item.answer_map && item.answer_map[g.number]) {
          correctAnswer = item.answer_map[g.number];
        }
        const sel = questionArea.querySelector(`.gap-select[data-gap="${g.number}"]`);
        if (sel && !sel.disabled) {
          sel.value = correctAnswer;
          sel.classList.add('correct');
          sel.disabled = true;
        }
      });
    } else if (item.type === 'mixed') {
      item.questions.forEach((q, idx) => {
        const qKey = `${key}_q${idx}`;
        if (q.type === 'choice') {
          questionArea.querySelectorAll(`.choice-btn[data-qkey="${qKey}"]`).forEach(b => {
            b.classList.add('disabled');
            if (b.dataset.value === q.correct) b.classList.add('revealed');
          });
        } else {
          questionArea.querySelectorAll(`.btn-tf[data-qkey="${qKey}"]`).forEach(b => {
            b.classList.add('disabled');
            if (b.dataset.value === q.correct) b.classList.add('correct-tf');
          });
        }
      });
    }
    
    state.checked[key] = true;
    checkBtn.disabled = true;
    showBtn.disabled = true;
    nextBtn.disabled = false;
  }

  // ===== APPLY CHECKED STATE =====
  function applyCheckedState(item, key) {
    // Re-apply visual markings if already checked
    if (item.persons) {
      item.persons.forEach(p => {
        const sel = questionArea.querySelector(`.matching-select[data-person="${p.id}"]`);
        if (sel) {
          sel.disabled = true;
          sel.classList.add(sel.value === p.correct ? 'correct' : 'wrong');
        }
      });
      checkBtn.disabled = true;
      showBtn.disabled = true;
      nextBtn.disabled = false;
    }
  }

  // ===== SHOW RESULT =====
  function showResult() {
    showView('result');
    
    const total = state.answeredQuestions;
    const correct = state.correctCount;
    const pct = total > 0 ? Math.round(correct / total * 100) : 0;
    
    $('resultScore').textContent = `${correct}/${total}`;
    $('resultPercent').textContent = `${pct}%`;
    $('resultCorrect').textContent = correct;
    $('resultTotal').textContent = total;
    
    let icon, title;
    if (pct >= 90) { icon = '🏆'; title = 'Отлично!'; }
    else if (pct >= 70) { icon = '🎉'; title = 'Хороший результат!'; }
    else if (pct >= 50) { icon = '👍'; title = 'Неплохо, продолжай тренироваться!'; }
    else { icon = '💪'; title = 'Нужна практика! Пробуй снова!'; }
    
    $('resultIcon').textContent = icon;
    $('resultTitle').textContent = title;
  }

  // ===== NAVIGATION =====
  function showView(view) {
    [menuView, testView, resultView].forEach(v => v.classList.remove('active'));
    
    switch (view) {
      case 'menu': menuView.classList.add('active'); break;
      case 'test': testView.classList.add('active'); break;
      case 'result': resultView.classList.add('active'); break;
    }
    
    state.currentView = view;
  }

  function goToMenu() {
    state.currentTest = null;
    state.currentIndex = 0;
    showView('menu');
    updateGlobalStats();
  }

  function nextQuestion() {
    state.currentIndex++;
    
    if (state.currentIndex >= state.currentTest.length) {
      showResult();
    } else {
      renderQuestion();
    }
  }

  // ===== PROGRESS =====
  function updateProgressBar() {
    const total = state.totalQuestions;
    const answered = state.answeredQuestions;
    const pct = total > 0 ? Math.round(answered / total * 100) : 0;
    
    progressBar.style.width = `${pct}%`;
    progressPercent.textContent = `${pct}%`;
  }

  function updateGlobalStats() {
    totalCorrect.textContent = state.correctCount;
    totalAnswered.textContent = state.answeredQuestions;
    
    const total = state.totalQuestions;
    const answered = state.answeredQuestions;
    const pct = total > 0 ? Math.round(answered / total * 100) : 0;
    
    progressBar.style.width = `${pct}%`;
    progressPercent.textContent = `${pct}%`;
  }

  // ===== LOCAL STORAGE =====
  function saveProgress() {
    try {
      const data = {
        answers: state.answers,
        checked: state.checked,
        correctCount: state.correctCount,
        answeredQuestions: state.answeredQuestions,
        currentCategory: state.currentCategory,
        currentIndex: state.currentIndex,
        timestamp: Date.now()
      };
      localStorage.setItem('dtb_trainer_progress', JSON.stringify(data));
    } catch(e) {
      // Storage full or unavailable
    }
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem('dtb_trainer_progress');
      if (!saved) return;
      
      const data = JSON.parse(saved);
      if (!data.timestamp) return;
      
      // Only restore if less than 24 hours old
      if (Date.now() - data.timestamp > 86400000) {
        localStorage.removeItem('dtb_trainer_progress');
        return;
      }
      
      state.answers = data.answers || {};
      state.checked = data.checked || {};
      state.correctCount = data.correctCount || 0;
      state.answeredQuestions = data.answeredQuestions || 0;
      
      updateGlobalStats();
      scoreCorrect.textContent = state.correctCount;
      scoreTotal.textContent = state.answeredQuestions;
    } catch(e) {
      // Ignore
    }
  }

  function clearProgress() {
    localStorage.removeItem('dtb_trainer_progress');
  }

  // ===== RANDOM TEST =====
  function startRandomTest() {
    // Gather all questions from all categories
    const allQuestions = [];
    
    Object.keys(DTB_DATA).forEach(catKey => {
      const items = DTB_DATA[catKey];
      if (!items) return;
      
      items.forEach(item => {
        if (item.persons) {
          // Matching type - each person is a sub-question
          allQuestions.push({
            category: catKey,
            item: item,
            type: 'matching'
          });
        } else if (item.questions) {
          item.questions.forEach((q, idx) => {
            allQuestions.push({
              category: catKey,
              item: item,
              questionIdx: idx,
              type: 'tf_choice'
            });
          });
        } else if (item.gaps) {
          allQuestions.push({
            category: catKey,
            item: item,
            type: 'fill_gaps'
          });
        } else {
          allQuestions.push({
            category: catKey,
            item: item,
            type: 'other'
          });
        }
      });
    });
    
    // Shuffle and take 10
    for (let i = allQuestions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }
    
    const selected = allQuestions.slice(0, Math.min(10, allQuestions.length));
    
    // For now, just pick 3 random categories and start
    const cats = Object.keys(DTB_DATA).filter(k => DTB_DATA[k] && DTB_DATA[k].length > 0);
    if (cats.length === 0) return;
    
    const randomCat = cats[Math.floor(Math.random() * cats.length)];
    const items = DTB_DATA[randomCat];
    const randomIdx = Math.floor(Math.random() * items.length);
    
    state.isRandomMode = true;
    startCategory(randomCat, randomIdx);
  }

  // ===== EVENTS =====
  function bindEvents() {
    backBtn.addEventListener('click', goToMenu);
    checkBtn.addEventListener('click', checkCurrent);
    showBtn.addEventListener('click', showAnswers);
    nextBtn.addEventListener('click', nextQuestion);
    retryBtn.addEventListener('click', () => {
      if (state.currentCategory) {
        startCategory(state.currentCategory, 0);
      }
    });
    menuBtn.addEventListener('click', goToMenu);
    randomTestBtn.addEventListener('click', startRandomTest);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (state.currentView === 'test') {
        if (e.key === 'Enter' && !checkBtn.disabled) checkCurrent();
        if (e.key === ' ' && !nextBtn.disabled) { e.preventDefault(); nextQuestion(); }
      }
    });
  }

  // ===== START =====
  document.addEventListener('DOMContentLoaded', init);

})();
