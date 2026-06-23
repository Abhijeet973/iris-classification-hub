/**
 * Iris Flower Classification - Repository Documentation & Explorer Tab
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import React, { useState } from 'react';
import { 
  Info, Cpu, Terminal, FileCode, CheckCircle2, 
  FolderGit2, ChevronRight, Copy, Check 
} from 'lucide-react';

interface FileDetails {
  name: string;
  path: string;
  description: string;
  code: string;
}

export default function AboutTab() {
  const [activeFileKey, setActiveFileKey] = useState<string>('train_model');
  const [copied, setCopied] = useState<boolean>(false);

  const pythonFiles: { [key: string]: FileDetails } = {
    preprocessing: {
      name: 'data_preprocessing.py',
      path: 'src/data_preprocessing.py',
      description: 'Handles dataset loading, stratified splitting (80/20), and standard scaling transformations.',
      code: `#!/usr/bin/env python3
import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib

def load_and_preprocess_data(data_path="data/iris.csv", save_dir="models"):
    df = pd.read_csv(data_path)
    species_map = {'setosa': 0, 'versicolor': 1, 'virginica': 2}
    df['target'] = df['species'].map(species_map)
    
    X = df[['sepal_length', 'sepal_width', 'petal_length', 'petal_width']].values
    y = df['target'].values
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    os.makedirs(save_dir, exist_ok=True)
    joblib.dump(scaler, os.path.join(save_dir, "scaler.pkl"))
    
    return X_train_scaled, X_test_scaled, y_train, y_test`
    },
    train_model: {
      name: 'train_model.py',
      path: 'src/train_model.py',
      description: 'Fits Logistic Regression, Decision Tree, Random Forest, and KNN. Saves the champion classifier.',
      code: `#!/usr/bin/env python3
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score
import joblib
import pandas as pd
from data_preprocessing import load_and_preprocess_data

def train_and_eval_classifiers():
    X_train, X_test, y_train, y_test = load_and_preprocess_data()
    
    models = {
        "Logistic Regression": LogisticRegression(max_iter=200, random_state=42),
        "Decision Tree": DecisionTreeClassifier(max_depth=4, random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=100, max_depth=4, random_state=42),
        "K-Nearest Neighbors": KNeighborsClassifier(n_neighbors=5)
    }
    
    results = {}
    for name, clf in models.items():
        clf.fit(X_train, y_train)
        y_pred = clf.predict(X_test)
        results[name] = accuracy_score(y_test, y_pred)
        
    print("Scores comparison matrix:\\n", pd.DataFrame(results, index=["Accuracy"]))
    joblib.dump(models["Random Forest"], "models/best_model.pkl")`
    },
    predict: {
      name: 'predict.py',
      path: 'src/predict.py',
      description: 'Loads the serialized best model and performs prediction inference on custom vectors.',
      code: `#!/usr/bin/env python3
import joblib
import numpy as np

def predict_iris(sepal_len, sepal_wid, petal_len, petal_wid):
    # Load standardized pipeline payload
    payload = joblib.load("models/best_model.pkl")
    estimator = payload["estimator"]
    scaler = payload["scaler"]
    
    sample = np.array([[sepal_len, sepal_wid, petal_len, petal_wid]])
    sample_scaled = scaler.transform(sample)
    
    pred_class = estimator.predict(sample_scaled)[0]
    probs = estimator.predict_proba(sample_scaled)[0]
    
    return {
        "predicted_species": pred_class,
        "confidence_score": float(np.max(probs)) * 100
    }`
    },
    app: {
      name: 'app.py',
      path: 'app.py',
      description: 'Flask Python API backend serving POST predictions under raw operational parameters.',
      code: `#!/usr/bin/env python3
from flask import Flask, request, jsonify
from flask_cors import CORS
from src.predict import predict_iris

app = Flask(__name__)
CORS(app)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json(force=True)
    try:
        res = predict_iris(
            float(data["sepal_length"]),
            float(data["sepal_width"]),
            float(data["petal_length"]),
            float(data["petal_width"])
        )
        return jsonify(res)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)`
    },
    requirements: {
      name: 'requirements.txt',
      path: 'requirements.txt',
      description: 'Python package index environment declarations.',
      code: `numpy>=1.22.0
pandas>=1.4.0
scikit-learn>=1.0.0
matplotlib>=3.5.0
seaborn>=0.11.0
joblib>=1.1.0
flask>=2.0.0
flask-cors>=3.0.0`
    }
  };

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(pythonFiles[activeFileKey].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      
      {/* Tab Header Header */}
      <div>
        <h3 className="text-xl font-bold flex items-center space-x-2">
          <Info className="w-5 h-5 text-blue-500" />
          <span>Project Specifications & Repository Documentation</span>
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Review technologies stacks, mathematical backgrounds of used classifiers, and inspect Python files code.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column - details cards */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.015)] space-y-4">
            <h4 className="text-xs font-bold tracking-tight text-slate-400 dark:text-slate-400 uppercase font-mono">Machine Learning Tech Summary</h4>
            <div className="space-y-4">
              {[
                { title: 'Models Engine', desc: 'Python, scikit-learn (LogisticRegression, DecisionTreeClassifier, RandomForestClassifier, KNeighborsClassifier)' },
                { title: 'Analysis', desc: 'Pandas, NumPy, Matplotlib, Seaborn for Joint Distributing & Outlier boxplots' },
                { title: 'Services API', desc: 'Flask Python REST backplane and Express.js on Port 3000' },
                { title: 'Frontend UI', desc: 'React 19+, Vite, Tailwind CSS, Lucide icons, Recharts interactive plots' },
              ].map((tech, idx) => (
                <div key={idx} className="text-xs border-b border-slate-100 dark:border-slate-800/60 pb-3 last:border-0 last:pb-0">
                  <span className="font-bold text-slate-800 dark:text-slate-200 font-mono block mb-1">{tech.title}</span>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] space-y-4">
            <h4 className="text-xs font-bold tracking-tight text-slate-400 dark:text-slate-400 uppercase font-mono">Algorithms Under the Hood</h4>
            <div className="space-y-4 text-xs text-slate-650 dark:text-slate-300">
              <div className="space-y-1">
                <span className="font-bold text-slate-800 dark:text-slate-100">Multinomial Logistic Regression:</span>
                <p className="leading-relaxed">Maps features linearly to log-odds scoring, normalizing coordinates into probabilities using Softmax exponent splits.</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-slate-800 dark:text-slate-100">Random Forest Classifiers:</span>
                <p className="leading-relaxed">Aggregates an ensemble of bootstrapped decision tree splits. Voting averages predictions decrease variance and prevent overfitting.</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-slate-800 dark:text-slate-100">K-Nearest Neighbors (KNN, k=5):</span>
                <p className="leading-relaxed">Calculates Euclidean distances in a 4-dimensional continuous vector space. Predicts majority vote among nearest data records.</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] space-y-4">
            <h4 className="text-xs font-bold tracking-tight text-slate-400 dark:text-slate-400 uppercase font-mono">Planned Upgrades</h4>
            <ul className="text-xs text-slate-550 dark:text-slate-350 space-y-3">
              <li className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Add support for support vector machines (SVM).</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Implement K-Means clustering for self-label check.</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Train shallow neural network via PyTorch.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Right column - Repository explorer */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col h-[540px]">
          
          {/* File explorer title bar toolbar */}
          <div className="bg-slate-50 dark:bg-slate-950 px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <FolderGit2 className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">Interactive Repository File Viewer</span>
            </div>
            <button
              id="btn-copy-code"
              onClick={copyCodeToClipboard}
              className="text-[10px] font-semibold bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850 border border-slate-200 dark:border-slate-850 px-3 py-1.5 rounded-xl inline-flex items-center space-x-1.5 transition-colors cursor-pointer text-slate-700 dark:text-slate-300 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-green-500 font-bold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Source Code</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 flex-1 overflow-hidden">
            
            {/* Sidebar list files */}
            <div className="sm:col-span-4 bg-slate-50/50 dark:bg-slate-950/20 border-r border-slate-205 dark:border-slate-800 p-3 space-y-1.5 overflow-y-auto h-full">
              <span className="text-[9px] font-mono font-bold text-slate-400 block px-2 uppercase tracking-widest mb-1.5">
                REPOSITORY FILES TREE
              </span>
              {Object.entries(pythonFiles).map(([key, details]) => {
                const isActive = key === activeFileKey;
                return (
                  <button
                    id={`explorer-file-${key}`}
                    key={key}
                    onClick={() => setActiveFileKey(key)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-400 font-bold border-l-2 border-blue-600'
                        : 'text-slate-550 hover:bg-slate-100/70 dark:text-slate-400 dark:hover:bg-slate-850/60'
                    }`}
                  >
                    <div className="flex items-center space-x-2 truncate">
                      <FileCode className="w-4 h-4 flex-none" />
                      <span className="text-[11px] truncate font-mono">{details.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Code view wrapper body */}
            <div className="sm:col-span-8 flex flex-col overflow-hidden bg-slate-950 text-slate-300 h-full">
              
              {/* Info summary */}
              <div className="bg-slate-900 border-b border-slate-800 px-5 py-3.5">
                <span className="text-[9px] font-mono text-slate-500 block uppercase font-bold">FILE PATH</span>
                <span className="text-[10px] font-mono text-blue-400 font-bold block truncate mt-0.5">
                  {pythonFiles[activeFileKey].path}
                </span>
                <p className="text-[11px] leading-relaxed mt-1.5 text-slate-400">
                  {pythonFiles[activeFileKey].description}
                </p>
              </div>

              {/* Code output container */}
              <pre className="flex-1 overflow-auto p-4 text-[10.5px] font-mono leading-relaxed bg-slate-950 text-emerald-400/90 whitespace-pre scrollbar-thin scrollbar-thumb-slate-800">
                <code>
                  {pythonFiles[activeFileKey].code}
                </code>
              </pre>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
