import os
import joblib
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view
from .features import extract_features

@api_view(['GET'])
def system_status(request):
    return Response({
        "status": "CyberShield AI Backend Active",
        "version": "1.2.0-Production",
        "engine": "Gradient Boosting (Trained on UCI Phishing Dataset)"
    })

# Load model
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
try:
    model = joblib.load(MODEL_PATH)
except:
    model = None

class ScanURLView(APIView):
    def post(self, request):
        url = request.data.get("url")
        if not url:
            return Response({"error": "URL is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        # 1. Extract features for ML
        features = extract_features(url)
        
        # 2. Get ML Score
        ml_score = 0
        if model:
            prob = model.predict_proba([features])[0][1]
            ml_score = int(prob * 100)
        
        # 3. Get Rule-based Score (re-implementing the core logic for the hybrid approach)
        rule_score = 0
        reasons = []
        
        if not url.startswith('https'):
            rule_score += 25
            reasons.append("Insecure connection (no HTTPS)")
        
        suspicious_keywords = ['login', 'verify', 'update', 'account', 'bank', 'secure']
        for word in suspicious_keywords:
            if word in url.lower():
                rule_score += 15
                reasons.append(f"Contains suspicious keyword: '{word}'")
        
        if url.count('.') > 3:
            rule_score += 20
            reasons.append("Unusual number of subdomains")
            
        # 4. Final Hybrid Score (70% ML + 30% Rules)
        final_score = int((0.7 * ml_score) + (0.3 * rule_score))
        final_score = min(100, final_score)
        
        classification = "Safe"
        if final_score >= 75: classification = "Phishing"
        elif final_score >= 40: classification = "Suspicious"
        
        return Response({
            "url": url,
            "score": final_score,
            "ml_score": ml_score,
            "rule_score": rule_score,
            "classification": classification,
            "reasons": reasons if reasons else ["No high-risk static patterns detected, processed by AI models"]
        })

class ScanTextView(APIView):
    def post(self, request):
        text = request.data.get("text")
        # Text analysis logic... (can be expanded later)
        return Response({"status": "coming_soon", "text": text[:50]})
