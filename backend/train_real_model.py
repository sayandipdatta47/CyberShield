import pandas as pd
import os
from sklearn.ensemble import GradientBoostingClassifier
import joblib

MODEL_PATH = os.path.join("api", "model.pkl")

def train():
    try:
        # Load the already downloaded data
        df = pd.read_csv("phishing_data.csv")
        
        # Features are everything except Index and class
        # Label is 'class'
        target_col = 'class'
        drop_cols = ['Index', target_col]
        
        X = df.drop(columns=drop_cols)
        y = df[target_col]
        
        print(f"🧠 Training on {len(df)} real-world samples with {X.shape[1]} features...")
        model = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3, random_state=42)
        model.fit(X, y)
        
        print(f"💾 Saving production model to {MODEL_PATH}...")
        joblib.dump(model, MODEL_PATH)
        print("🚀 DEPLOYMENT SUCCESSFUL: Real-world AI Engine is LIVE.")
        return True
        
    except Exception as e:
        print(f"⚠️ Error during training: {e}")
        return False

if __name__ == "__main__":
    train()
