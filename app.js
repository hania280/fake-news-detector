/**
 * VeritasAI - Frontend Controller & Coordinator
 * Seeds the dataset, handles navigation, binds event listeners, and updates dashboard metrics.
 */

import { TRAINING_DATA, TEMPLATE_ARTICLES, SOURCE_CREDIBILITY } from './dataset.js';
import { VeritasClassifier } from './model.js';

// Global variables
const classifier = new VeritasClassifier();
let isInitialized = false;

// Setup app on window load
window.addEventListener('DOMContentLoaded', () => {
  initApp();
});

/**
 * Initializes the application
 */
function initApp() {
  if (isInitialized) return;

  // 1. Train classifier on default training set
  classifier.trainBatch(TRAINING_DATA);

  // 2. Generate UI elements
  renderTemplates();
  renderSourcesTable(SOURCE_CREDIBILITY);
  updateModelStats();
  updateVocabTables();

  // 3. Setup event listeners
  const inputArea = document.getElementById('analyzer-input');
  if (inputArea) {
    inputArea.addEventListener('input', () => {
      const text = inputArea.value;
      const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
      document.getElementById('editor-word-count').innerText = `${wordCount} words`;
    });
  }

  // Set up custom radio labels events
  setupRadioToggles();

  // 4. Load first template by default to populate UI
  if (TEMPLATE_ARTICLES.length > 0) {
    loadTemplate(0);
    runAnalysis();
  }

  // 5. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 6. Setup interactive tooltips for highlight tags
  setupHighlightTooltips();

  isInitialized = true;
}

/**
 * Switch tabs in the main navigation
 */
window.switchTab = function(tabId) {
  const tabs = ['analyzer', 'sandbox', 'sources'];
  
  tabs.forEach(t => {
    const btn = document.getElementById(`tab-${t}-btn`);
    const view = document.getElementById(`view-${t}`);
    
    if (t === tabId) {
      btn.classList.add('active');
      view.classList.add('active');
    } else {
      btn.classList.remove('active');
      view.classList.remove('active');
    }
  });

  // Re-generate icons if needed
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

/**
 * Render quick-load articles in Analyzer view
 */
function renderTemplates() {
  const container = document.getElementById('template-buttons');
  if (!container) return;

  container.innerHTML = '';
  TEMPLATE_ARTICLES.forEach((tpl, index) => {
    const btn = document.createElement('button');
    btn.className = 'template-btn';
    btn.onclick = () => {
      loadTemplate(index);
      runAnalysis();
    };

    const isFake = tpl.title.includes('(Fake)');
    const isAi = tpl.title.includes('(AI');
    const badgeColor = isFake ? 'rgba(239, 68, 68, 0.1)' : (isAi ? 'rgba(6, 182, 212, 0.1)' : 'rgba(16, 185, 129, 0.1)');
    const borderAccent = isFake ? 'rgba(239, 68, 68, 0.2)' : (isAi ? 'rgba(6, 182, 212, 0.2)' : 'rgba(16, 185, 129, 0.2)');

    btn.style.borderLeft = `3px solid ${isFake ? '#ef4444' : (isAi ? '#06b6d4' : '#10b981')}`;

    btn.innerHTML = `
      <h4>${tpl.title}</h4>
      <p>${tpl.description}</p>
    `;
    container.appendChild(btn);
  });
}

/**
 * Loads a template into the text editor
 */
function loadTemplate(index) {
  const inputArea = document.getElementById('analyzer-input');
  if (inputArea && TEMPLATE_ARTICLES[index]) {
    inputArea.value = TEMPLATE_ARTICLES[index].text;
    
    // Update word count
    const wordCount = TEMPLATE_ARTICLES[index].text.split(/\s+/).length;
    document.getElementById('editor-word-count').innerText = `${wordCount} words`;
  }
}

/**
 * Clears text editor input
 */
window.clearInput = function() {
  const inputArea = document.getElementById('analyzer-input');
  if (inputArea) {
    inputArea.value = '';
    document.getElementById('editor-word-count').innerText = '0 words';
  }
};

/**
 * Run Analysis Pipeline
 */
window.runAnalysis = function() {
  const inputArea = document.getElementById('analyzer-input');
  if (!inputArea) return;

  const text = inputArea.value.trim();
  if (text === '') {
    alert('Please enter or paste an article to analyze.');
    return;
  }

  // 1. Get predictions and metrics
  const prediction = classifier.predict(text);
  const metrics = classifier.analyzeLinguisticMetrics(text);

  // 2. Render Veracity Gauge & Headline Verdict
  updateDashboard(prediction, metrics);

  // 3. Render Metric Cards
  updateMetricCards(metrics);

  // 4. Render Highlight Elements
  updateWordHighlights(text, prediction.wordAttributions);
};

/**
 * Updates the Veracity Gauge and associated texts
 */
function updateDashboard(prediction, metrics) {
  const scoreNum = document.getElementById('veracity-score-num');
  const circle = document.getElementById('gauge-circle');
  const verdictBadge = document.getElementById('veracity-verdict-badge');
  const headline = document.getElementById('veracity-headline');
  const explanation = document.getElementById('veracity-explanation');

  const score = prediction.realProb;

  // Animate text count
  let startValue = 0;
  const duration = 1000;
  const startTime = performance.now();

  function animateText(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const currentValue = Math.round(startValue + progress * (score - startValue));
    
    scoreNum.innerText = `${currentValue}%`;
    
    if (progress < 1) {
      requestAnimationFrame(animateText);
    }
  }
  requestAnimationFrame(animateText);

  // Radial track offset calculation (Circumference = 314.15)
  const offset = 314.15 * (1 - score / 100);
  circle.style.strokeDashoffset = offset;

  // Determine Class styling & Verdict Badges
  // If sensationalism is extremely low and pronouns are extremely low but veracity is moderate, it's AI
  const isAI = metrics.sensationalism < 10 && metrics.subjectivity < 15 && metrics.wordCount > 50 && score > 35 && score < 75;

  verdictBadge.className = 'verdict-badge';
  
  if (isAI) {
    verdictBadge.classList.add('ai-badge');
    verdictBadge.innerText = 'AI-Generated News';
    circle.style.stroke = 'var(--color-cyan)';
    circle.style.filter = 'drop-shadow(0 0 6px var(--color-cyan-glow))';
    headline.innerText = 'Synthetic / Artificial Content';
    explanation.innerText = 'The text exhibits high structural consistency, extremely low emotional valence, near-zero personal pronoun density, and a neutral tone characteristic of Large Language Models (LLMs).';
  } else if (score >= 65) {
    verdictBadge.classList.add('real-badge');
    verdictBadge.innerText = 'Verified Leaning';
    circle.style.stroke = 'var(--color-real)';
    circle.style.filter = 'drop-shadow(0 0 6px var(--color-real-glow))';
    headline.innerText = 'Factual Journalism Style';
    explanation.innerText = `Linguistic markers indicate standard journalistic standards. Attributions are explicit, sentence structure is analytical, and subjectivity ratios remain low.`;
  } else {
    verdictBadge.classList.add('fake-badge');
    verdictBadge.innerText = 'Sensational Leaning';
    circle.style.stroke = 'var(--color-fake)';
    circle.style.filter = 'drop-shadow(0 0 6px var(--color-fake-glow))';
    headline.innerText = 'Unverified or Satirical Style';
    explanation.innerText = 'High presence of sensationalism, first-person pronouns, clickbait phrasing, or structural formatting frequently aligned with fake news blogs or editorial opinions.';
  }
}

/**
 * Updates progress bars for sub-metrics
 */
function updateMetricCards(metrics) {
  // Sensationalism
  document.getElementById('metric-sensationalism-val').innerText = `${metrics.sensationalism}%`;
  const sBar = document.getElementById('metric-sensationalism-bar');
  sBar.style.width = `${metrics.sensationalism}%`;
  
  const sMeta = document.getElementById('metric-sensationalism-meta');
  if (metrics.sensationalism > 75) sMeta.innerText = 'Extreme sensationalism / clickbait';
  else if (metrics.sensationalism > 40) sMeta.innerText = 'Moderate emotional triggers';
  else sMeta.innerText = 'Low sensationalism / Objective';

  // Density
  document.getElementById('metric-density-val').innerText = `${metrics.density}%`;
  const dBar = document.getElementById('metric-density-bar');
  dBar.style.width = `${metrics.density}%`;

  const dMeta = document.getElementById('metric-density-meta');
  if (metrics.density > 60) dMeta.innerText = 'High density of nouns, dates & numbers';
  else if (metrics.density > 30) dMeta.innerText = 'Standard factual density';
  else dMeta.innerText = 'Vague context / Low information density';

  // Subjectivity
  document.getElementById('metric-subjectivity-val').innerText = `${metrics.subjectivity}%`;
  const subBar = document.getElementById('metric-subjectivity-bar');
  subBar.style.width = `${metrics.subjectivity}%`;

  const subMeta = document.getElementById('metric-subjectivity-meta');
  if (metrics.subjectivity > 60) subMeta.innerText = 'Highly conversational / subjective';
  else if (metrics.subjectivity > 30) subMeta.innerText = 'Mild bias or opinion elements';
  else subMeta.innerText = 'Neutral / Strict third-person perspective';

  // Readability
  document.getElementById('metric-readability-val').innerText = `G-${metrics.readabilityScore}`;
  const rBar = document.getElementById('metric-readability-bar');
  // Scale readability (1 to 18 grade levels) to percentage
  const rPct = Math.min(100, Math.max(10, (metrics.readabilityScore / 18) * 100));
  rBar.style.width = `${rPct}%`;
  document.getElementById('metric-readability-meta').innerText = metrics.readabilityLabel;
}

/**
 * Builds the text layout containing highlighted words with attribution weights.
 */
function updateWordHighlights(text, attributions) {
  const container = document.getElementById('highlighted-text-output');
  if (!container) return;

  const weightMap = {};
  const bigramMap = {};

  attributions.forEach(attr => {
    if (attr.isBigram) {
      bigramMap[attr.token] = attr.weight;
    } else {
      weightMap[attr.token] = attr.weight;
    }
  });

  // Tokenize preserving whitespace and linebreaks
  // Splitting on words (\b) but preserving punctuation and spaces
  const wordsAndSpacers = text.split(/(\b\w+\b)/g);
  const resultHTML = [];

  for (let i = 0; i < wordsAndSpacers.length; i++) {
    const part = wordsAndSpacers[i];
    const cleanWord = part.toLowerCase();

    // Check for bigram
    let bigramMatched = false;
    if (i + 2 < wordsAndSpacers.length && /^\w+$/.test(part)) {
      const nextWord = wordsAndSpacers[i + 2];
      if (/^\w+$/.test(nextWord)) {
        const bigramText = `${cleanWord} ${nextWord.toLowerCase()}`;
        if (bigramMap[bigramText] !== undefined) {
          const weight = bigramMap[bigramText];
          const badgeClass = weight > 0.4 ? 'hl-real' : (weight < -0.4 ? 'hl-fake' : '');
          if (badgeClass) {
            const combinedText = part + wordsAndSpacers[i+1] + nextWord;
            resultHTML.push(`<span class="hl-word ${badgeClass}" data-weight="${weight}">${escapeHTML(combinedText)}</span>`);
            i += 2; // skip separator and next word
            bigramMatched = true;
          }
        }
      }
    }

    if (!bigramMatched) {
      if (/^\w+$/.test(part) && weightMap[cleanWord] !== undefined) {
        const weight = weightMap[cleanWord];
        const badgeClass = weight > 0.4 ? 'hl-real' : (weight < -0.4 ? 'hl-fake' : '');
        if (badgeClass) {
          resultHTML.push(`<span class="hl-word ${badgeClass}" data-weight="${weight}">${escapeHTML(part)}</span>`);
        } else {
          resultHTML.push(escapeHTML(part));
        }
      } else {
        resultHTML.push(escapeHTML(part));
      }
    }
  }

  container.innerHTML = resultHTML.join('');
  
  // Re-bind hover tooltips on new elements
  setupHighlightTooltips();
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Handles highlighted word hover tooltip calculations
 */
function setupHighlightTooltips() {
  const tooltip = document.getElementById('weight-tooltip');
  if (!tooltip) return;

  const hlWords = document.querySelectorAll('.hl-word');
  
  hlWords.forEach(word => {
    word.addEventListener('mousemove', (e) => {
      const weight = parseFloat(word.getAttribute('data-weight'));
      const pullClass = weight > 0 ? 'Leans Real' : 'Leans Fake';
      const indicatorSymbol = weight > 0 ? '+' : '';
      
      tooltip.innerText = `Weight: ${indicatorSymbol}${weight} (${pullClass})`;
      
      // Position tooltip
      tooltip.style.left = `${e.pageX}px`;
      tooltip.style.top = `${e.pageY - 10}px`;
      tooltip.style.display = 'block';
    });

    word.addEventListener('mouseleave', () => {
      tooltip.style.display = 'none';
    });
  });
}

/**
 * Helper to style custom form radio toggle switches
 */
function setupRadioToggles() {
  const radios = document.querySelectorAll('input[name="train-label"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      // Toggle styles if needed
    });
  });
}

/**
 * Updates model stats shown in Sandbox
 */
function updateModelStats() {
  document.getElementById('stat-vocab-size').innerText = classifier.vocabulary.size.toLocaleString();
  document.getElementById('stat-real-docs').innerText = classifier.docCounts.real;
  document.getElementById('stat-fake-docs').innerText = classifier.docCounts.fake;
}

/**
 * Re-populates Learned Weights Tables in Sandbox
 */
function updateVocabTables() {
  const { realLeaning, fakeLeaning } = classifier.getTopFeatures(15);
  
  const realBody = document.querySelector('#vocab-real-table tbody');
  const fakeBody = document.querySelector('#vocab-fake-table tbody');
  
  if (!realBody || !fakeBody) return;

  realBody.innerHTML = '';
  fakeBody.innerHTML = '';

  // Max logs to scale progress bars
  const maxLogReal = realLeaning.length > 0 ? Math.max(...realLeaning.map(f => f.logRatio)) : 1;
  const maxLogFake = fakeLeaning.length > 0 ? Math.max(...fakeLeaning.map(f => Math.abs(f.logRatio))) : 1;

  // Real items
  realLeaning.forEach(item => {
    const row = document.createElement('tr');
    const widthPct = Math.min(100, Math.round((item.logRatio / maxLogReal) * 100));
    
    row.innerHTML = `
      <td>${item.feature}</td>
      <td class="weight-bar-cell">
        <span>+${item.logRatio.toFixed(2)}</span>
        <div class="weight-bar-bg">
          <div class="weight-bar-fill real" style="width: ${widthPct}%"></div>
        </div>
      </td>
    `;
    realBody.appendChild(row);
  });

  if (realLeaning.length === 0) {
    realBody.innerHTML = '<tr><td colspan="2" style="text-align: center; color: var(--text-muted);">No vocabulary weights.</td></tr>';
  }

  // Fake items
  fakeLeaning.forEach(item => {
    const row = document.createElement('tr');
    const absVal = Math.abs(item.logRatio);
    const widthPct = Math.min(100, Math.round((absVal / maxLogFake) * 100));
    
    row.innerHTML = `
      <td>${item.feature}</td>
      <td class="weight-bar-cell">
        <span>${item.logRatio.toFixed(2)}</span>
        <div class="weight-bar-bg">
          <div class="weight-bar-fill fake" style="width: ${widthPct}%"></div>
        </div>
      </td>
    `;
    fakeBody.appendChild(row);
  });

  if (fakeLeaning.length === 0) {
    fakeBody.innerHTML = '<tr><td colspan="2" style="text-align: center; color: var(--text-muted);">No vocabulary weights.</td></tr>';
  }
}

/**
 * Handle new training sample submit form
 */
window.handleTrainSubmit = function(event) {
  event.preventDefault();

  const title = document.getElementById('train-title').value.trim();
  const category = document.getElementById('train-category').value;
  const label = document.querySelector('input[name="train-label"]:checked').value;
  const text = document.getElementById('train-text').value.trim();

  if (text === '') return;

  // 1. Train model
  classifier.train(text, label);

  // 2. Clear Form
  document.getElementById('train-title').value = '';
  document.getElementById('train-text').value = '';

  // 3. Update Model Info
  updateModelStats();
  updateVocabTables();

  // 4. Toast/Notify success
  alert(`Successfully trained model instance under category "${category}" with label "${label.toUpperCase()} NEWS"!`);

  // 5. Re-run analysis on editor if not empty, so weights take effect immediately
  const editorInput = document.getElementById('analyzer-input').value.trim();
  if (editorInput !== '') {
    runAnalysis();
  }
};

/**
 * Reset Model to baseline seeding
 */
window.resetModel = function() {
  if (confirm('Are you sure you want to wipe the current ML model weights? This will clear all trained data and reset the classifier.')) {
    classifier.reset();
    updateModelStats();
    updateVocabTables();
    
    // Also re-run prediction to show zero states
    const editorInput = document.getElementById('analyzer-input').value.trim();
    if (editorInput !== '') {
      runAnalysis();
    }
  }
};

/**
 * Domain credibility directory loading
 */
function renderSourcesTable(sources) {
  const body = document.getElementById('sources-directory-body');
  if (!body) return;

  body.innerHTML = '';
  sources.forEach(src => {
    const row = document.createElement('tr');
    
    // Determine rating styling
    let badgeClass = 'cred-badge ';
    if (src.rating.includes('Very High')) badgeClass += 'very-high-cred';
    else if (src.rating.includes('High')) badgeClass += 'high-cred';
    else if (src.rating.includes('Very Low')) badgeClass += 'very-low-cred';
    else if (src.rating.includes('Low')) badgeClass += 'low-cred';
    else if (src.rating.includes('Satire')) badgeClass += 'satire-cred';

    row.innerHTML = `
      <td><strong>${src.domain}</strong></td>
      <td>${src.name}</td>
      <td>${src.type}</td>
      <td><span class="${badgeClass}">${src.rating}</span></td>
      <td style="font-size: 0.82rem; color: var(--text-secondary);">${src.note}</td>
    `;
    body.appendChild(row);
  });
}

/**
 * Filters source credibility table by search input
 */
window.filterSources = function() {
  const query = document.getElementById('source-search-input').value.trim().toLowerCase();
  
  const filtered = SOURCE_CREDIBILITY.filter(src => {
    return src.domain.toLowerCase().includes(query) ||
           src.name.toLowerCase().includes(query) ||
           src.type.toLowerCase().includes(query) ||
           src.rating.toLowerCase().includes(query);
  });

  renderSourcesTable(filtered);
};
