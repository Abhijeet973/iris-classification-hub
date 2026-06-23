#!/usr/bin/env python3
"""
Iris Flower Classification - Data Preprocessing Script
Author: ML Engineer Portfolio Project
Description: Handles loading the raw Iris flower data, performing initial 
             data inspection, encoding species labels, splitting into training 
             and testing sets, and performing standard feature scaling.
"""

import os
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib

def load_and_preprocess_data(data_path="data/iris.csv", save_dir="models"):
    """
    Loads raw iris dataset, inspects distribution, performs label encoding,
    splits features and target into train/test sets, and standardizes features.
    
    Parameters:
    -----------
    data_path : str
        Path to the local CSV dataset.
    save_dir : str
        Directory where preprocessing assets (like scaler) will be saved.
        
    Returns:
    --------
    X_train_scaled, X_test_scaled, y_train, y_test, scaler, species_map
    """
    print(f"=== Step 1: Loading Dataset from '{data_path}' ===")
    if not os.path.exists(data_path):
        raise FileNotFoundError(f"Dataset path {data_path} does not exist.")
        
    df = pd.read_csv(data_path)
    print(f"Dataset loaded successfully with shape: {df.shape}")
    print("\n--- Initial Metadata Inspection ---")
    print(df.info())
    print("\n--- Descriptive Statistics ---")
    print(df.describe().T)
    
    # 1. Map labels/species to numbers
    # Class mapping: setosa -> 0, versicolor -> 1, virginica -> 2
    species_map = {
        'setosa': 0,
        'versicolor': 1,
        'virginica': 2
    }
    inverse_species_map = {v: k for k, v in species_map.items()}
    
    print("\n--- Target Species Distribution ---")
    print(df['species'].value_counts())
    
    df['target'] = df['species'].map(species_map)
    
    # 2. Extract Features (X) and Labels (y)
    feature_cols = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width']
    X = df[feature_cols].values
    y = df['target'].values
    
    # 3. Stratified Train-Test Split (80% training, 20% validation)
    # Stratification ensures equal distribution of iris sub-classes in split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    print(f"\n--- Data Split Completed ---")
    print(f"Training set row count: {X_train.shape[0]}")
    print(f"Validation set row count: {X_test.shape[0]}")
    
    # 4. Feature Standardization (Z-score scaling)
    # This prevents features with larger magnitudes (like sepal_length) from dominating the cost function
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Ensure save directory exists
    os.makedirs(save_dir, exist_ok=True)
    
    # Save the fitted scaler to standard joblib file for inference pipeline
    scaler_path = os.path.join(save_dir, "scaler.pkl")
    joblib.dump(scaler, scaler_path)
    print(f"StandardScaler successfully saved to: {scaler_path}")
    
    # Save a metadata config for mapping helper
    meta_config = {
        "species_mapping": species_map,
        "inverse_mapping": inverse_species_map,
        "features_list": feature_cols
    }
    joblib.dump(meta_config, os.path.join(save_dir, "metadata_config.pkl"))
    
    return X_train_scaled, X_test_scaled, y_train, y_test, scaler, species_map

if __name__ == "__main__":
    X_tr, X_te, y_tr, y_te, scl, smap = load_and_preprocess_data()
    print("\n[SUCCESS] Preprocessing pipeline executed model-ready data scales.")
