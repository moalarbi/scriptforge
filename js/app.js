// ── ScriptForge v2 — app.js ──

let selectedNiche = 'Stoic Philosophy';
let builtPrompt = '';

// Niche chip selection
function initNicheChips() {
  document.querySelectorAll('.niche-chip').forEach(chip => {
    chip.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      document.querySelectorAll('.niche-chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      selectedNiche = this.dataset.niche;
      console.log('Selected Niche:', selectedNiche);
    });
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNicheChips);
} else {
  initNicheChips();
}

// ── Generate prompt ──
function generatePrompt() {
  const topic = document.getElementById('topicInput').value.trim();

  if (!topic) {
    const inp = document.getElementById('topicInput').closest('.input-wrap');
    inp.classList.add('shake');
    document.getElementById('topicInput').style.borderColor = 'var(--red)';
    document.getElementById('topicInput').focus();
    setTimeout(() => {
      inp.classList.remove('shake');
      document.getElementById('topicInput').style.borderColor = '';
    }, 2500);
    return;
  }

  const [duration, words] = document.getElementById('durationSelect').value.split('|');
  const tone     = document.getElementById('toneSelect').value;
  const audience = document.getElementById('audienceSelect').value;
  const extra    = document.getElementById('extraInput').value.trim();

  builtPrompt = `You are a professional YouTube scriptwriter for a top motivational channel.
Write a complete ${duration}-minute script (~${words} words) for the topic: "${topic}"

Niche: ${selectedNiche}
Tone: ${tone}
Target audience: ${audience}${extra ? `\nAdditional instructions: ${extra}` : ''}

Structure the script with these EXACT labeled sections:

[HOOK]
An irresistible 3-4 sentence opening that grabs attention immediately. Make it provocative, surprising, or deeply relatable. Do NOT introduce yourself.

[INTRO]
2-3 sentences transitioning from the hook, introducing the theme and promising value.

[MAIN CONTENT]
The core of the script — use storytelling, historical references, philosophy, or real examples. Build tension and insight progressively. Write in a spoken, natural style.

[TURNING POINT]
The moment of insight or revelation — the "aha" moment that reframes everything for the viewer.

[PRACTICAL WISDOM]
3-4 actionable takeaways or reflections the viewer can apply starting today.

[CALL TO ACTION]
A powerful 2-3 sentence emotional closing, followed by a natural CTA to like and subscribe.

Rules:
- Write in natural spoken English, perfect for voiceover recording
- No bullet points — flowing sentences only
- No filler words like "certainly" or "absolutely"
- Make it exceptional, cinematic, and deeply moving`;

  // Word count
  const wc = builtPrompt.split(/\s+/).filter(Boolean).length;
  document.getElementById('wordCount').textContent = `${wc.toLocaleString()} words in prompt`;

  // Render with highlighted section tags
  const rendered = builtPrompt.replace(/\[([A-Z\s]+)\]/g, match => {
    return `<span class="tag">${match}</span>`;
  });

  // Show output
  document.getElementById('placeholderState').style.display = 'none';
  const output = document.getElementById('promptOutput');
  output.classList.add('visible');
  document.getElementById('promptBox').innerHTML = rendered;

  const titleEl = document.getElementById('outputTitle');
  titleEl.textContent = `"${topic}"`;
  titleEl.classList.add('has-content');

  ['copyBtn', 'openClaudeBtn', 'openGPTBtn'].forEach(id => {
    document.getElementById(id).classList.add('visible');
  });

  // Scroll on mobile
  if (window.innerWidth < 900) {
    document.querySelector('.panel-right').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ── Copy prompt ──
function copyPrompt() {
  if (!builtPrompt) return;
  navigator.clipboard.writeText(builtPrompt).then(() => {
    const btn = document.getElementById('copyBtn');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>✓</span> Copied!';
    btn.style.borderColor = 'var(--green)';
    btn.style.color = 'var(--green)';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.borderColor = '';
      btn.style.color = '';
    }, 2400);
  });
}

// ── External links ──
function openClaude() { window.open('https://claude.ai', '_blank'); }
function openGPT()    { window.open('https://chatgpt.com', '_blank'); }

// ── Enter key shortcut ──
function initEnterKey() {
  const topicInput = document.getElementById('topicInput');
  if (topicInput) {
    topicInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') generatePrompt();
    });
  }
}

// Initialize Enter key listener
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEnterKey);
} else {
  initEnterKey();
}
