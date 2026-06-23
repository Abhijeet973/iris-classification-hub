#!/usr/bin/env python3
"""
Iris Flower Classification - Flask backend API
Author: ML Engineer Portfolio Project
Description: A simple REST API endpoints developed in Python with Flask 
             to predict Iris flower species in real time. Meets recruiter portfolio standards.
"""

import os
from flask import Flask, request, jsonify
from flask_cors import CORS

# Import local ML Predict script helper
from src.predict import predict_iris

app = Flask(__name__)
# Enable Cross-Origin Resource Sharing (CORS) for local frontend testing
CORS(app)

@app.route("/", methods=["GET"])
def index():
    """Welcome index status check."""
    return jsonify({
        "status": "online",
        "project": "Iris Flower Classification API",
        "description": "Flask microservice running standard scikit-learn models.",
        "endpoints": {
            "predict": "POST /predict"
        }
    })

@app.route("/predict", methods=["POST"])
def predict():
    """
    POST API receiver for iris flowers.
    Expects JSON payload with shape:
    {
        "sepal_length": float,
        "sepal_width": float,
        "petal_length": float,
        "petal_width": float
    }
    """
    try:
        data = request.get_json(force=True)
    except Exception:
        return jsonify({"error": "Invalid request payload. Content-Type must be 'application/json'"}), 400
        
    # Check for required inputs
    required_fields = ["sepal_length", "sepal_width", "petal_length", "petal_width"]
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing required numerical parameter: '{field}'"}), 400
            
    try:
        # Cast values explicitly to float coordinates
        sepal_len = float(data["sepal_length"])
        sepal_wid = float(data["sepal_width"])
        petal_len = float(data["petal_length"])
        petal_wid = float(data["petal_width"])
        
        # Verify physical boundaries (safety guards)
        if any(v <= 0 for v in [sepal_len, sepal_wid, petal_len, petal_wid]):
            return jsonify({"error": "Measurements must be positive, non-zero values."}), 422
            
        # Invoke predictor using standard models directory
        model_filepath = "models/best_model.pkl"
        
        # If running inside app.py root folder, check relative paths
        if not os.path.exists(model_filepath):
            # Try absolute relative pathing path
            model_filepath = os.path.join(os.path.dirname(__file__), "models", "best_model.pkl")
            
        prediction_result = predict_iris(
            sepal_len, 
            sepal_wid, 
            petal_len, 
            petal_wid, 
            model_path=model_filepath
        )
        
        # Insert raw echo input variables
        prediction_result["inputs"] = {
            "sepal_length": sepal_len,
            "sepal_width": sepal_wid,
            "petal_length": petal_len,
            "petal_width": petal_wid
        }
        
        return jsonify(prediction_result), 200
        
    except FileNotFoundError as fnf:
        return jsonify({
            "error": "Trained classification model file (best_model.pkl) was not found on the server. Please run 'train_model.py' to fit the models first."
        }), 503
    except ValueError as val_err:
        return jsonify({"error": f"Invalid measurement data types: {str(val_err)}"}), 400
    except Exception as e:
        return jsonify({"error": f"An internal server error occurred: {str(e)}"}), 500

if __name__ == "__main__":
    # Host on 0.0.0.0 and port 5000 for standard Python dev deployments
    print("Starting Flask microservice running model predictions...")
    app.run(host="0.0.0.0", port=5000, debug=True)
