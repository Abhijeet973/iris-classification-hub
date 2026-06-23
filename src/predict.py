#!/usr/bin/env python3
"""
Iris Flower Classification - Model Inference / Prediction Utility
Author: ML Engineer Portfolio Project
Description: Loads the serialized best-performing model, standardizes new flower 
             measurements, and makes classifications with confidence score.
"""

import os
import sys
import argparse
import joblib
import numpy as np

def predict_iris(sepal_len, sepal_wid, petal_len, petal_wid, model_path="models/best_model.pkl"):
    """
    Loads pretrained pipeline and makes classification prediction on input measurements.
    
    Parameters:
    -----------
    sepal_len: float (Sepal length in cm)
    sepal_wid: float (Sepal width in cm)
    petal_len: float (Petal length in cm)
    petal_wid: float (Petal width in cm)
    
    Returns:
    --------
    dict containing predicted_class, confidence, probabilities, and model_name.
    """
    if not os.path.exists(model_path):
        raise FileNotFoundError(
            f"Trained model not found at {model_path}. Please run train_model.py first."
        )
        
    # Load packed model payload
    payload = joblib.load(model_path)
    model_name = payload["model_name"]
    estimator = payload["estimator"]
    scaler = payload["scaler"]
    species_mapping = payload["species_mapping"]
    
    # Simple mapping inverse
    inverse_mapping = {v: k for k, v in species_mapping.items()}
    
    # 1. Structure the input sample and perform standard scaling
    sample = np.array([[sepal_len, sepal_wid, petal_len, petal_wid]])
    sample_scaled = scaler.transform(sample)
    
    # 2. Get label prediction
    class_pred = estimator.predict(sample_scaled)[0]
    predicted_species = inverse_mapping[class_pred]
    
    # 3. Compute prediction probabilities/confidence (if model supports it)
    confidence = 100.0
    probabilities_dict = {}
    
    if hasattr(estimator, "predict_proba"):
        probs = estimator.predict_proba(sample_scaled)[0]
        confidence = float(np.max(probs)) * 100
        for idx, prob in enumerate(probs):
            lbl = inverse_mapping[idx]
            probabilities_dict[lbl] = float(prob) * 100
    else:
        # Default fallback for models with decision boundary scoring
        probabilities_dict = {inverse_mapping[class_pred]: 100.0}
        
    return {
        "predicted_species": predicted_species.capitalize(),
        "species_index": int(class_pred),
        "confidence_score": round(confidence, 2),
        "class_probabilities": {k: round(v, 2) for k, v in probabilities_dict.items()},
        "model_used": model_name
    }

def main():
    parser = argparse.ArgumentParser(description="Iris Flower Species Predictor (Inference CLI)")
    parser.add_argument("--sepal-length", type=float, required=True, help="Sepal length in cm")
    parser.add_argument("--sepal-width", type=float, required=True, help="Sepal width in cm")
    parser.add_argument("--petal-length", type=float, required=True, help="Petal length in cm")
    parser.add_argument("--petal-width", type=float, required=True, help="Petal width in cm")
    parser.add_argument("--model", type=str, default="models/best_model.pkl", help="Path to pkl file")
    
    args = parser.parse_args()
    
    try:
        results = predict_iris(
            args.sepal_length, 
            args.sepal_width, 
            args.petal_length, 
            args.petal_width,
            args.model
        )
        print("\n" + "="*45)
        print("          IRIS PREDICTION RESULTS            ")
        print("="*45)
        print(f"Input Features: Sepal: ({args.sepal_length}x{args.sepal_width}) cm, Petal: ({args.petal_length}x{args.petal_width}) cm")
        print(f"Classification Model: {results['model_used']}")
        print(f"Predicted Species   : **{results['predicted_species']}**")
        print(f"Confidence Score    : {results['confidence_score']}%")
        print("\nProbability Splitting:")
        for sp, pr in results['class_probabilities'].items():
            print(f"  - {sp.capitalize():12}: {pr:6.2f}%")
        print("="*45 + "\n")
        
    except Exception as e:
        print(f"[ERROR] Prediction failed: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    # If arguments are passed, run CLI, otherwise print sample invocation
    if len(sys.argv) > 1:
        main()
    else:
        print("Iris Prediction module imported. Run with parameters or supply measurement programmatically.")
        print("Demo prediction for [5.1, 3.5, 1.4, 0.2] (Typical Setosa):")
        try:
            res = predict_iris(5.1, 3.5, 1.4, 0.2)
            print(res)
        except Exception as e:
            print(f"Could not run demo (did you train the models first?): {e}")
