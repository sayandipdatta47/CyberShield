/**
 * CyberShield Integrated Popup Controller
 */

document.addEventListener('DOMContentLoaded', async () => {
  const elements = {
    score: document.getElementById('score-num'),
    url: document.getElementById('current-url'),
    status: document.getElementById('status-badge'),
    reasons: document.getElementById('reasons-list'),
    gauge: document.getElementById('gauge-progress'),
    history: document.getElementById('history-list'),
    manualInput: document.getElementById('manual-url-input'),
    textInput: document.getElementById('text-input')
  };

  // 1. Tab Navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn, .tab-pane').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      if (btn.dataset.tab === 'logs') loadHistory();
    });
  });

  // 2. Initial Page Analysis
  chrome.storage.local.get(['lastResult'], (data) => {
    if (data.lastResult) renderResult(data.lastResult);
    checkCurrentTab();
  });

  async function checkCurrentTab() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab?.url && !tab.url.startsWith('chrome')) {
      chrome.runtime.sendMessage({ action: 'analyze_url', url: tab.url }, renderResult);
    }
  }

  // 3. Manual Scanners
  document.getElementById('scan-url-btn').addEventListener('click', () => {
    const url = elements.manualInput.value;
    if (url) {
      chrome.runtime.sendMessage({ action: 'analyze_url', url }, (res) => {
        renderResult(res);
        document.querySelector('[data-tab="status"]').click();
      });
    }
  });

  document.getElementById('scan-text-btn').addEventListener('click', () => {
    const text = elements.textInput.value;
    if (text) {
      chrome.runtime.sendMessage({ action: 'analyze_text', text }, (res) => {
        renderResult(res);
        document.querySelector('[data-tab="status"]').click();
      });
    }
  });

  document.getElementById('image-zone').addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'analyze_image' }, (res) => {
      renderResult(res);
      document.querySelector('[data-tab="status"]').click();
    });
  });

  // 4. Render Engine
  function renderResult(result) {
    if (!result) return;
    elements.url.textContent = result.url || result.input || "Analysis Result";
    animateValue(elements.score, parseInt(elements.score.innerText) || 0, result.score, 800);
    
    const circumference = 282.7;
    const offset = circumference - (result.score / 100) * circumference;
    let color = 'var(--safe)';
    if (result.score >= 70) color = 'var(--red)';
    else if (result.score >= 35) color = 'var(--accent)';
    
    elements.gauge.style.stroke = color;
    elements.gauge.style.strokeDashoffset = offset;
    elements.status.textContent = result.classification;
    elements.status.className = `badge ${result.classification.toLowerCase()}`;

    elements.reasons.innerHTML = '';
    result.reasons.forEach(reason => {
      const li = document.createElement('li');
      li.textContent = reason;
      li.className = result.score > 30 ? 'warn-item' : 'safe-item';
      elements.reasons.appendChild(li);
    });
  }

  function loadHistory() {
    chrome.storage.local.get(['history'], (data) => {
      elements.history.innerHTML = '';
      (data.history || []).forEach(item => {
        const div = document.createElement('div');
        div.className = `history-item ${item.classification.toLowerCase()}`;
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between">
            <b style="color:var(--gold)">${item.classification}</b>
            <span>Score: ${item.score}</span>
          </div>
          <div style="font-size:8px; opacity:0.6; margin-top:4px">${item.url || item.input}</div>
        `;
        elements.history.appendChild(div);
      });
    });
  }

  function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      obj.innerHTML = Math.floor(progress * (end - start) + start);
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }

  // 5. Simulation & Sandbox
  document.getElementById('simulate-btn').addEventListener('click', () => {
    const mock = { score: 92, classification: 'Phishing', url: 'http://bank-secure-auth.net', reasons: ["Known Phishing Signature", "High Urgency Detection"] };
    renderResult(mock);
  });

  document.getElementById('shield-btn').addEventListener('click', () => {
    alert("CyberShield Sandbox Initializing...\nThis would normally open a simulated secure tab.");
  });
});
