/**
 * CyberShield Integrated Service Worker
 * Combined Engine: URL, Text, and OCR Analysis
 */

const suspiciousKeywords = [
  'login', 'verify', 'update', 'account', 'bank', 'secure', 'billing', 
  'support', 'signin', 'password', 'confirm', 'urgent', 'immediate',
  'action', 'required', 'offer', 'win', 'prize', 'gift', 'bonus'
];

const urgencyPhrases = [
  'immediate action required', 'account will be suspended', 
  'verify your identity', 'suspicious activity detected',
  'limited time offer', 'congratulations you won'
];

function finalizeResult(score, reasons) {
  const cappedScore = Math.min(100, score);
  let classification = 'Safe';
  if (cappedScore >= 70) classification = 'Phishing';
  else if (cappedScore >= 35) classification = 'Suspicious';

  return {
    score: cappedScore,
    classification,
    reasons: reasons.length > 0 ? reasons : ["No immediate threats detected"],
    timestamp: Date.now()
  };
}

async function analyzeURL(url) {
  try {
    const response = await fetch("http://localhost:8000/api/scan/url", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });
    
    if (response.ok) {
      const result = await response.json();
      console.log("AI Decision Engine result:", result);
      return result;
    }
  } catch (error) {
    console.warn("AI Backend unreachable, falling back to local rule engine.", error);
  }

  // Fallback Rule-based logic (original logic)
  let score = 0;
  const reasons = ["Using local fallback engine (AI Offline)"];
  try {
    const urlObj = new URL(url.startsWith('http') ? url : `http://${url}`);
    const domain = urlObj.hostname;
    if (urlObj.protocol !== 'https:') { score += 25; reasons.push("Insecure connection (no HTTPS)"); }
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    if (ipRegex.test(domain)) { score += 45; reasons.push("Uses IP address instead of domain"); }
    if (url.length > 75) { score += 15; reasons.push("Excessively long URL"); }
    suspiciousKeywords.forEach(word => {
      if (domain.toLowerCase().includes(word)) { score += 15; reasons.push(`Keyword in domain: ${word}`); }
    });
    const subdomainCount = domain.split('.').length - 2;
    if (subdomainCount > 2) { score += 15; reasons.push(`High subdomain count: ${subdomainCount}`); }
  } catch (e) {
    return { score: 100, classification: 'Phishing', reasons: ["Invalid URL pattern"] };
  }
  return { ...finalizeResult(score, reasons), url };
}

function analyzeText(text) {
  let score = 0;
  const reasons = [];
  const lowerText = text.toLowerCase();
  urgencyPhrases.forEach(ph => { if (lowerText.includes(ph)) { score += 30; reasons.push(`Urgency phrase: ${ph}`); } });
  let kwCount = 0;
  suspiciousKeywords.forEach(word => { if (lowerText.includes(word)) kwCount++; });
  if (kwCount > 3) { score += 20; reasons.push(`Suspicious keyword density (${kwCount})`); }
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = text.match(urlRegex) || [];
  if (urls.length > 0) {
    urls.forEach(u => { const r = analyzeURL(u); if (r.score > 40) { score += 30; reasons.push(`Suspicious link: ${u}`); } });
  }
  return { ...finalizeResult(score, reasons), input: text.substring(0, 50) + "..." };
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyze_url') {
    analyzeURL(request.url).then(res => {
      saveToHistory(res);
      sendResponse(res);
    });
    return true; // Keep channel open for async response
  } else if (request.action === 'analyze_text') {
    const res = analyzeText(request.text);
    saveToHistory({ ...res, type: 'TEXT' });
    sendResponse(res);
  } else if (request.action === 'analyze_image') {
    // Simulated OCR
    setTimeout(() => {
      const res = analyzeText("URGENT: Your account has suspicious activity. Click bank-verify.com to avoid suspension.");
      saveToHistory({ ...res, type: 'IMAGE' });
      sendResponse({ ...res, extracted: "URGENT: account suspicious activity..." });
    }, 1500);
    return true;
  }
  return true;
});

function saveToHistory(item) {
  chrome.storage.local.get(['history'], (data) => {
    const hist = data.history || [];
    chrome.storage.local.set({ history: [item, ...hist].slice(0, 20), lastResult: item });
  });
}
