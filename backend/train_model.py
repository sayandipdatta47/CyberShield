import pandas as pd
import numpy as np
from sklearn.ensemble import GradientBoostingClassifier
import joblib
import os

def generate_mock_data(n=1000):
    # 30 features, values usually -1, 0, 1
    X = np.random.choice([-1, 0, 1], size=(n, 30))
    # Simple rule for labels: if feature 0 (IP) or 1 (Length) is 1, higher chance of phishing
    y = np.where((X[:, 0] == 1) | (X[:, 1] == 1) | (X[:, 6] == 1), 
                 np.random.choice([0, 1], p=[0.2, 0.8]), 
                 np.random.choice([0, 1], p=[0.9, 0.1]))
    return X, y

if __name__ == "__main__":
    print("Generating synthetic training data...")
    X, y = generate_mock_data()
    
    print("Training Gradient Boosting Classifier...")
    model = GradientBoostingClassifier(n_estimators=100, max_depth=5)
    model.fit(X, y)
    
    model_path = os.path.join("api", "model.pkl")
    print(f"Saving model to {model_path}...")
    joblib.dump(model, model_path)
    print("Success! AI brain is ready.")
