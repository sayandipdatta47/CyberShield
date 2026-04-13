/**
 * CyberShield Risk Engine
 * Hybrid approach: Rule-based + Intelligence Simulation
 */

const suspiciousKeywords = [
  'login', 'verify', 'update', 'account', 'bank', 'secure', 'billing', 
  'support', 'signin', 'password', 'confirm', 'urgent', 'immediate',
  'action', 'required', 'offer', 'win', 'prize', 'gift', 'bonus'
];

const urgencyPhrases = [
  'immediate action required', 
  'account will be suspended', 
  'verify your identity', 
  'suspicious activity detected',
  'limited time offer',
  'congratulations you won'
];

export const analyzeURL = (url) => {
  let score = 0;
  const reasons = [];

  try {
    const urlObj = new URL(url.startsWith('http') ? url : `http://${url}`);
    const domain = urlObj.hostname;

    // 1. HTTPS Check
    if (!url.startsWith('https')) {
      score += 20;
      reasons.push("Insecure connection (no HTTPS)");
    }

    // 2. IP Address check
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    if (ipRegex.test(domain)) {
      score += 40;
      reasons.push("Uses IP address instead of domain name");
    }

    // 3. URL Length
    if (url.length > 75) {
      score += 15;
      reasons.push("Excessively long URL (common in phishing)");
    }

    // 4. Suspicious Keywords in domain
    suspiciousKeywords.forEach(word => {
      if (domain.toLowerCase().includes(word)) {
        score += 10;
        reasons.push(`Contains suspicious keyword: "${word}"`);
      }
    });

    // 5. Excessive Subdomains
    const subdomainCount = domain.split('.').length - 2;
    if (subdomainCount > 2) {
      score += 15;
      reasons.push(`Unusual number of subdomains (${subdomainCount})`);
    }

    // 6. External API Simulation (Random factor for "Live Intelligence")
    const apiScore = Math.floor(Math.random() * 20);
    if (apiScore > 10) {
      score += apiScore;
      reasons.push("Flagged by threat intelligence databases");
    }

  } catch (e) {
    return {
      score: 100,
      classification: 'Phishing',
      reasons: ["Invalid or malformed URL pattern"],
      status: 'error'
    };
  }

  return finalizeResult(score, reasons);
};

export const analyzeText = (text) => {
  let score = 0;
  const reasons = [];
  const lowerText = text.toLowerCase();

  // 1. Urgency Detection
  urgencyPhrases.forEach(phrase => {
    if (lowerText.includes(phrase)) {
      score += 25;
      reasons.push(`Detected urgency/threat phrase: "${phrase}"`);
    }
  });

  // 2. Suspicious Keywords
  let keywordCount = 0;
  suspiciousKeywords.forEach(word => {
    if (lowerText.includes(word)) {
      keywordCount++;
    }
  });

  if (keywordCount > 3) {
    score += 20;
    reasons.push(`High density of suspicious keywords (${keywordCount})`);
  }

  // 3. URL Extraction & Analysis
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = text.match(urlRegex) || [];
  
  if (urls.length > 0) {
    reasons.push(`Found ${urls.length} link(s) in content`);
    urls.forEach(u => {
      const urlResult = analyzeURL(u);
      if (urlResult.score > 40) {
        score += 30;
        reasons.push(`Suspicious link detected: ${u}`);
      }
    });
  } else {
    // If no links but many urgency phrases, still suspicious
    if (score > 30) {
      score += 10;
      reasons.push("Lacks context or sender info, high urgency");
    }
  }

  return finalizeResult(score, reasons);
};

export const analyzeImage = (imagePreview) => {
  // OCR behavior simulation
  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock different types of phishing screenshots
      const outcomes = [
        {
          text: "URGENT: Your Bank account has suspicious activity. Click verify-login-secure-now.com to avoid suspension.",
          desc: "Detected Fake Banking Portal signature"
        },
        {
          text: "You have won a $1000 Amazon Gift Card! Claim now at reward-center-claims.biz",
          desc: "Detected Lottery/Sweepstakes Scam signature"
        },
        {
          text: "Microsoft Security Alert: Your computer is infected. Call +1-800-SCAN-NOW for immediate help.",
          desc: "Detected Tech Support Scam signature"
        }
      ];

      const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
      const result = analyzeText(outcome.text);
      
      resolve({
        ...result,
        reasons: [...result.reasons, outcome.desc],
        extractedText: outcome.text
      });
    }, 2000);
  });
};

const finalizeResult = (score, reasons) => {
  const cappedScore = Math.min(100, score);
  let classification = 'Safe';
  
  if (cappedScore >= 70) classification = 'Phishing';
  else if (cappedScore >= 35) classification = 'Suspicious';

  return {
    score: cappedScore,
    classification,
    reasons: reasons.length > 0 ? reasons : ["No immediate threats detected"],
    timestamp: new Date().toISOString()
  };
};
