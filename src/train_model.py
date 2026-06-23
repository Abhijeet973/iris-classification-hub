#!/usr/bin/env python3
"""
Iris Flower Classification - Model Training Pipeline
Author: ML Engineer Portfolio Project
Description: Trains and compares 4 Machine Learning classifiers on the Iris dataset:
             1. Logistic Regression
             2. Decision Tree
             3. Random Forest
             4. K-Nearest Neighbors (KNN)
             Saves the best performing model for deployment.
"""

import os
import joblib
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, precision_recall_fscore_support

# Import our custom preprocessor helper
from data_preprocessing import load_and_preprocess_data

def train_and_eval_classifiers():
    """
    Trains multiple models, evaluates their performance,
    compares them, and serializes the best one.
    """
    # 1. Load scaled dataset splits
    X_train, X_test, y_train, y_test, scaler, species_map = load_and_preprocess_data()
    
    # 2. Define candidate model architectures
    models = {
        "Logistic Regression": LogisticRegression(max_iter=200, random_state=42),
        "Decision Tree": DecisionTreeClassifier(max_depth=4, random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=100, max_depth=4, random_state=42),
        "K-Nearest Neighbors": KNeighborsClassifier(n_neighbors=5)
    }
    
    results = {}
    trained_estimators = {}
    
    print("\n" + "="*50)
    print("=== Step 2: Training and Evaluating Models ===")
    print("="*50)
    
    for name, clf in models.items():
        print(f"\nTraining model: {name} ...")
        # Train
        clf.fit(X_train, y_train)
        
        # Predict on validation data
        y_pred = clf.predict(X_test)
        
        # Metrics
        acc = accuracy_score(y_test, y_pred)
        precision, recall, f1, _ = precision_recall_fscore_support(
            y_test, y_pred, average='weighted'
        )
        
        results[name] = {
            "Accuracy": acc,
            "Precision": precision,
            "Recall": recall,
            "F1_Score": f1
        }
        trained_estimators[name] = clf
        
        print(f"[{name}] Results:")
        print(f"  - Accuracy : {acc:.4f}")
        print(f"  - Precision: {precision:.4f}")
        print(f"  - Recall   : {recall:.4f}")
        print(f"  - F1-Score : {f1:.4f}")
        
    # 3. Create model comparison pandas DataFrame
    df_results = pd.DataFrame(results).T
    print("\n" + "="*50)
    print("=== Model Comparison Summary Table ===")
    print("="*50)
    print(df_results)
    
    # Save the evaluation comparison as a CSV for reporting
    os.makedirs("models", exist_ok=True)
    df_results.to_csv("models/model_comparison_results.csv", index_label="Model")
    print("\nSaved comparison results to: 'models/model_comparison_results.csv'")
    
    # 4. Identify best performing model based on F1-Score (balances precision and recall)
    best_model_name = df_results['F1_Score'].idxmax()
    best_model_score = df_results.loc[best_model_name, 'F1_Score']
    best_estimator = trained_estimators[best_model_name]
    
    print(f"\n>>> Best Performing Model: '{best_model_name}' with F1-Score: {best_model_score:.4f} <<<")
    
    # Save the best model using joblib
    best_model_path = "models/best_model.pkl"
    # Bundling the meta config and standard scaler with estimator for self-contained usage
    model_payload = {
        "model_name": best_model_name,
        "estimator": best_estimator,
        "scaler": scaler,
        "species_mapping": species_map,
        "metrics": results[best_model_name]
    }
    
    # Also save all trained estimators for any visual exploration
    for name, estimator in trained_estimators.items():
        sub_name = name.lower().replace(" ", "_")
        joblib.dump(estimator, f"models/model_{sub_name}.pkl")
        
    joblib.dump(model_payload, best_model_path)
    print(f"Best model payload successfully saved to: '{best_model_path}'")
    
    return best_model_name, best_model_score

if __name__ == "__main__":
    train_and_eval_classifiers()
