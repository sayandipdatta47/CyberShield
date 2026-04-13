import re
from urllib.parse import urlparse
import tldextract
import requests

def extract_features(url):
    """
    Detailed feature extraction matching the 30-feature UCI Phishing Dataset.
    Output values: -1 (Legit), 0 (Suspicious), 1 (Phishing)
    *Note: Some labels are inverted depending on the model's training.*
    """
    features = []
    
    # Pre-processing
    if not url.startswith('http'):
        url = 'http://' + url
    
    try:
        parsed = urlparse(url)
        domain = parsed.netloc
        path = parsed.path
    except:
        return [0]*30

    # 1. having_IP_Address
    ip_pattern = r"(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])"
    features.append(1 if re.search(ip_pattern, domain) else -1)

    # 2. URL_Length
    if len(url) < 54: features.append(-1)
    elif 54 <= len(url) <= 75: features.append(0)
    else: features.append(1)

    # 3. Shortining_Service
    short_pattern = r"bit\.ly|goo\.gl|shorte\.st|go2l\.ink|x\.co|ow\.ly|t\.co|tinyurl|tr\.im|is\.gd|cli\.gs"
    features.append(1 if re.search(short_pattern, domain) else -1)

    # 4. having_At_Symbol
    features.append(1 if "@" in url else -1)

    # 5. double_slash_redirecting
    features.append(1 if url.rfind("//") > 7 else -1)

    # 6. Prefix_Suffix (hyphen in domain)
    features.append(1 if "-" in domain else -1)

    # 7. having_Sub_Domain
    dot_count = domain.count('.')
    if dot_count == 1: features.append(-1)
    elif dot_count == 2: features.append(0)
    else: features.append(1)

    # 8. SSLfinal_State (HTTPS check)
    features.append(-1 if url.startswith('https') else 1)

    # 9. Domain_registeration_length (Simulated - usually needs WHOIS)
    features.append(0)

    # 10. Favicon (Simulated)
    features.append(-1)

    # 11. port (Check for non-standard ports)
    features.append(-1 if ":" not in domain else 1)

    # 12. HTTPS_token (HTTPS in domain part)
    features.append(1 if "https" in domain else -1)

    # 13. Request_URL (Simulated)
    features.append(0)

    # 14. URL_of_Anchor (Check anchor #)
    features.append(1 if "#" in url else -1)

    # 15. Links_in_tags (Simulated)
    features.append(0)

    # 16. SFH (Server Form Handler)
    features.append(0)

    # 17. Submitting_to_email
    features.append(1 if "mailto:" in url else -1)

    # 18. Abnormal_URL
    features.append(-1 if domain in url else 1)

    # 19. Redirect (Simulated)
    features.append(0)

    # 20. on_mouseover (Simulated)
    features.append(0)

    # 21. RightClick (Simulated)
    features.append(-1)

    # 22. popUpWidnow (Simulated)
    features.append(0)

    # 23. Iframe (Simulated)
    features.append(-1)

    # 24. age_of_domain (Simulated)
    features.append(0)

    # 25. DNSRecord (Simulated)
    features.append(-1)

    # 26. web_traffic (Simulated/Mocked)
    features.append(0)

    # 27. Page_Rank (Simulated)
    features.append(0)

    # 28. Google_Index
    features.append(-1)

    # 29. Links_pointing_to_page (Simulated)
    features.append(0)

    # 30. Statistical_report
    features.append(-1)

    return features
