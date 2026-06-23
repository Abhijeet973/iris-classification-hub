#!/usr/bin/env python3
"""
Iris Flower Classification - Model Evaluation and EDA Visualization Generator
Author: ML Engineer Portfolio Project
Description: Computes statistical figures, classification reports, 
             confusion matrices, and exports premium analytical plots 
             (heatmaps, histograms, boxplots, accuracy charts) into `/visualizations`.
"""

import os
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import confusion_matrix, classification_report
import joblib

# Import preprocessing
from data_preprocessing import load_and_preprocess_data

def evaluate_and_generate_plots(data_path="data/iris.csv", vis_dir="visualizations"):
    """
    Evaluates saved models, creates model comparison charts, and performs
    exploratory data analysis plotting, saving everything to 'vis_dir'.
    """
    os.makedirs(vis_dir, exist_ok=True)
    print(f"=== Step 3: Performing Exploratory Data Analysis & Plotting into '{vis_dir}' ===")
    
    # Load raw dataset for EDA plotting
    df = pd.read_csv(data_path)
    
    # Set beautiful style
    sns.set_theme(style="whitegrid", palette="muted")
    plt.rcParams["figure.figsize"] = (8, 6)
    plt.rcParams["font.family"] = "sans-serif"
    
    # ------------------ Plot 1: Target Class Distribution ------------------
    print("Generating targeting class distribution distribution chart...")
    plt.figure()
    sns.countplot(x='species', data=df, hue='species', legend=False)
    plt.title("Iris Class Species Distribution (Dataset Balance)", fontsize=14, weight='bold', pad=15)
    plt.xlabel("Iris Species Type", fontsize=11)
    plt.ylabel("Sample Count", fontsize=11)
    plt.tight_layout()
    plt.savefig(os.path.join(vis_dir, "species_distribution.png"), dpi=200)
    plt.close()
    
    # ------------------ Plot 2: Correlation Heatmap ------------------
    print("Generating correlation heatmap for features...")
    plt.figure(figsize=(7, 6))
    features = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width']
    correlation_matrix = df[features].corr()
    sns.heatmap(
        correlation_matrix, 
        annot=True, 
        cmap='Blues', 
        fmt=".3f", 
        linewidths=.5, 
        square=True,
        cbar_kws={"shrink": .8}
    )
    plt.title("Feature Correlation Heatmap (Multicollinearity)", fontsize=14, weight='bold', pad=15)
    plt.tight_layout()
    plt.savefig(os.path.join(vis_dir, "correlation_heatmap.png"), dpi=200)
    plt.close()
    
    # ------------------ Plot 3: Feature Distribution Histograms ------------------
    print("Generating feature distribution density plots...")
    fig, axes = plt.subplots(2, 2, figsize=(11, 8))
    axes = axes.ravel()
    
    for i, col in enumerate(features):
        sns.kdeplot(data=df, x=col, hue='species', fill=True, alpha=0.3, ax=axes[i])
        axes[i].set_title(f"Distribution of {col.replace('_', ' ').title()}", fontsize=11)
        axes[i].set_xlabel("Measurement (cm)", fontsize=9)
        axes[i].set_ylabel("Density", fontsize=9)
        
    plt.suptitle("Feature Distributions Segregated by Iris Species", fontsize=15, weight='bold', y=0.98)
    plt.tight_layout()
    plt.savefig(os.path.join(vis_dir, "feature_distribution_kde.png"), dpi=200)
    plt.close()
    
    # ------------------ Plot 4: Box Plots (Outlier & Range Analysis) ------------------
    print("Generating box plots for outlier check...")
    fig, axes = plt.subplots(2, 2, figsize=(11, 8))
    axes = axes.ravel()
    
    for i, col in enumerate(features):
        sns.boxplot(x='species', y=col, data=df, hue='species', legend=False, ax=axes[i])
        axes[i].set_title(f"{col.replace('_', ' ').title()} by Species", fontsize=11)
        axes[i].set_xlabel("", fontsize=9)
        axes[i].set_ylabel("Measurement (cm)", fontsize=9)
        
    plt.suptitle("Box Plots: Statistical Range & Outlier Inspection", fontsize=15, weight='bold', y=0.98)
    plt.tight_layout()
    plt.savefig(os.path.join(vis_dir, "feature_outliers_boxplot.png"), dpi=200)
    plt.close()
    
    # ------------------ Plot 5: Scatter Relationship ------------------
    print("Generating sepal vs petal scatter relationships...")
    plt.figure(figsize=(9, 6))
    sns.scatterplot(
        data=df, 
        x='petal_length', 
        y='petal_width', 
        hue='species', 
        style='species',
        s=80, 
        alpha=0.85
    )
    plt.title("Petal Length vs Petal Width Segment Splitting (Perfect Separator)", fontsize=13, weight='bold', pad=15)
    plt.xlabel("Petal Length (cm)", fontsize=11)
    plt.ylabel("Petal Width (cm)", fontsize=11)
    plt.legend(title="Iris Species", frameon=True)
    plt.tight_layout()
    plt.savefig(os.path.join(vis_dir, "petal_dimensions_scatter.png"), dpi=200)
    plt.close()

    # ------------------ Plot 6: Model Comparisons ------------------
    comparison_file = "models/model_comparison_results.csv"
    if os.path.exists(comparison_file):
        print("Generating classifier comparison performance bars...")
        df_comp = pd.read_csv(comparison_file, index_col=0)
        
        plt.figure(figsize=(9, 6))
        df_comp_melted = df_comp.reset_index().melt(id_vars="index", var_name="Metric", value_name="Score")
        df_comp_melted.rename(columns={"index": "Classifier"}, inplace=True)
        
        sns.barplot(
            data=df_comp_melted, 
            x='Classifier', 
            y='Score', 
            hue='Metric',
            palette="PuBu"
        )
        plt.title("Machine Learning Classifier Comparison Metrics", fontsize=13, weight='bold', pad=15)
        plt.xlabel("Model Profile", fontsize=11)
        plt.ylabel("Value (Decimal Percent)", fontsize=11)
        plt.ylim(0.8, 1.02)
        plt.legend(title="Metric Profile", frameon=True, bbox_to_anchor=(1.01, 1), loc='upper left')
        plt.tight_layout()
        plt.savefig(os.path.join(vis_dir, "model_comparison_scores.png"), dpi=200)
        plt.close()
        
    # ------------------ Plot 7: Confusion Matrix (For Best Model) ------------------
    best_model_path = "models/best_model.pkl"
    if os.path.exists(best_model_path):
        print("Exporting Confusion Matrix of the selected Best Classifier...")
        raw_test_split = load_and_preprocess_data()
        X_train_s, X_test_s, y_train, y_test, _, species_map = raw_test_split
        
        payload = joblib.load(best_model_path)
        estimator = payload["estimator"]
        name = payload["model_name"]
        
        y_pred = estimator.predict(X_test_s)
        cm = confusion_matrix(y_test, y_pred)
        
        plt.figure(figsize=(6, 5))
        sns.heatmap(
            cm, 
            annot=True, 
            fmt='d', 
            cmap='Blues', 
            xticklabels=list(species_map.keys()),
            yticklabels=list(species_map.keys()),
            cbar=False
        )
        plt.title(f"Confusion Matrix: {name} (Validation Split)", fontsize=12, weight='bold', pad=15)
        plt.xlabel("Predicted Species Classification", fontsize=11, labelpad=10)
        plt.ylabel("Ground Truth Species", fontsize=11, labelpad=10)
        plt.tight_layout()
        plt.savefig(os.path.join(vis_dir, "best_model_confusion_matrix.png"), dpi=200)
        plt.close()
        
        # Save a feature importance chart if the best estimator supports it
        if hasattr(estimator, "feature_importances_"):
            print("Generating Feature Importance graph...")
            importance = estimator.feature_importances_
            feature_cols = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width']
            
            plt.figure(figsize=(7, 5))
            sns.barplot(x=importance, y=[c.replace('_', ' ').title() for c in feature_cols], palette="Blues_r")
            plt.title(f"{name} Feature Importance Profile", fontsize=12, weight='bold', pad=15)
            plt.xlabel("Attribute Gini Importance", fontsize=11)
            plt.ylabel("Features", fontsize=11)
            plt.tight_layout()
            plt.savefig(os.path.join(vis_dir, "feature_importance.png"), dpi=200)
            plt.close()

    print("\n[SUCCESS] Statistical and visual plots successfully generated inside /visualizations.")

if __name__ == "__main__":
    evaluate_and_generate_plots()
