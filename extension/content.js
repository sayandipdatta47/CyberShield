/**
 * CyberShield Content Script
 * Real-time DOM analysis and Warning Injections
 */

console.log("%c🔐 CyberShield Active: Shielding Perimeter...", "color: #FF8C00; font-weight: bold; font-size: 14px;");

function init() {
  const currentUrl = window.location.href;

  // Send to background for analysis
  chrome.runtime.sendMessage({ action: 'analyze_url', url: currentUrl }, (response) => {
    if (response && (response.classification === 'Phishing' || response.classification === 'Suspicious')) {
      injectWarningBanner(response);
    }
  });

  // Email Scanner Integration
  if (currentUrl.includes('mail.google.com') || currentUrl.includes('outlook.live.com')) {
    scanEmailContent();
  }
}

function injectWarningBanner(result) {
  // Prevent duplicate banners
  if (document.getElementById('cybershield-banner')) return;

  const banner = document.createElement('div');
  banner.id = 'cybershield-banner';
  banner.className = `cs-banner cs-type-${result.classification.toLowerCase()}`;
  
  banner.innerHTML = `
    <div class="cs-banner-content">
      <div class="cs-banner-icon">⚠️</div>
      <div class="cs-banner-text">
        <span class="cs-banner-title">CYBERSHIELD THREAT DETECTED</span>
        <span class="cs-banner-desc">This site exhibits ${result.classification.toLowerCase()} behavior (Risk Score: ${result.score})</span>
      </div>
      <div class="cs-banner-actions">
        <button id="cs-btn-back" class="cs-btn">SAFE EXIT</button>
        <button id="cs-btn-ignore" class="cs-btn secondary">IGNORE</button>
      </div>
    </div>
  `;

  document.body.prepend(banner);

  document.getElementById('cs-btn-back').addEventListener('click', () => {
    window.history.back();
    if (window.history.length <= 1) window.close();
  });

  document.getElementById('cs-btn-ignore').addEventListener('click', () => {
    banner.style.transform = 'translateY(-100%)';
    setTimeout(() => banner.remove(), 400);
  });
}

function scanEmailContent() {
  const urgencyKeywords = ['immediate action', 'suspended', 'unauthorized access', 'verify now', 'last chance'];
  
  // Set interval to catch dynamically loaded emails
  setInterval(() => {
    const emailBody = document.body.innerText;
    let foundRisk = false;

    urgencyKeywords.forEach(keyword => {
      if (emailBody.toLowerCase().includes(keyword) && !document.querySelector('.cs-email-warning')) {
        foundRisk = true;
      }
    });

    if (foundRisk) {
      highlightRisks();
    }
  }, 3000);
}

function highlightRisks() {
  console.log("CyberShield: Threat patterns detected in email content.");
  // Implementation of in-email UI hints could go here
}

init();
