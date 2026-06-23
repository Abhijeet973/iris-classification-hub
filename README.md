# End-to-End Machine Learning: Iris Flower Species Classification

An end-to-end Machine Learning validation and deployable classification system that identifies Iris flower species (**Iris Setosa**, **Iris Versicolor**, and **Iris Virginica**) based on continuous physical dimensions (Sepal Length, Sepal Width, Petal Length, and Petal Width).

The repository includes exploratory data analysis notebooks, modular preprocessing and training pipeline scripts, a local mathematical inference engine, a Python Flask REST service, and an interactive, highly polished React administrative benchmark dashboard.

---

## 🚀 Key Framework Capacities

- **Analytical Notebooks:** Full-scale dataset inspection, co-linearity heats, and joint bivariate cluster distributions inside a Jupyter workspace.
- **Parametric Optimizations:** Trains and evaluates **Logistic Regression**, **Decision Tree Classifiers**, **Random Forest Classifiers**, and **K-Nearest Neighbors (KNN)** side-by-side.
- **Modular Data Engineering:** PEP8 compliant python source files handling segmented standardized preprocessing (StandardScaler) and stratified target splitting.
- **RESTful Endpoints:** Production-ready `POST /predict` API returning species scores and confidence vectors.
- **Interactive Panel:** Responsive statistics, live custom coordinate simulators, model selectors, and real-time botanical metadata cards.

---

## 🗄️ Repository Directory Topology

```text
iris-classification/
├── data/
│   └── iris.csv              # Fisher's classic balanced dataset (150 rows)
├── notebooks/
│   └── iris_analysis.ipynb   # Jupyter exploratory analysis playground
├── src/
│   ├── data_preprocessing.py # Stratified train-test splitter & scaler
│   ├── train_model.py        # Classifiers training & evaluation pipeline
│   ├── predict.py            # Serialized model inference script
│   ├── evaluate.py           # Statistical metrics & visualizations engine
│   └── ml_models.ts          # Pure TypeScript ML engine for dashboard APIs
├── models/                   # Directory holds model payloads (.pkl binary files)
├── visualizations/           # Folder holds generated matplotlib and seaborn diagrams
├── app.py                    # Flask REST prediction API entry point
├── server.ts                 # Clean Express applet for live dashboard serving
├── requirements.txt          # Python environments dependencies list
└── README.md                 # Project README specifications
```

---

## 🌻 Dataset Description

Sourced from the classic Fisher's Iris measurements, the dataset contains exactly **150 balanced records** (50 instances per flower subspecies):

1. **Iris Setosa:** Characterized by highly compact petals. Fully separable from other species using a simple decision leaf.
2. **Iris Versicolor:** Medium physical profiles. Displays a narrow overlapping threshold with Virginica.
3. **Iris Virginica:** Substantial physical length and thickness. Requires ensemble models to achieve optimal classification.

### Features Grid

| Attribute Name | Coordinate Unit | Measurement Range | Correlation with Target |
| :--- | :--- | :--- | :--- |
| **Sepal Length (SL)** | Centimeters (cm) | 4.3 cm - 7.9 cm | Moderate Positive (+0.782) |
| **Sepal Width (SW)** | Centimeters (cm) | 2.0 cm - 4.4 cm | Weak Negative (-0.428) |
| **Petal Length (PL)** | Centimeters (cm) | 1.0 cm - 6.9 cm | Strong Positive (+0.949) |
| **Petal Width (PW)** | Centimeters (cm) | 0.1 cm - 2.5 cm | Strong Positive (+0.957) |

---

## 📊 Model Benchmarks & Metrics

Below are the metric outcomes calculated from cross-validated testing folds during standard scikit-learn fits:

| Classifier Model | Testing Accuracy | Weighted Precision | Weighted Recall | Weighted F1-Score |
| :--- | :---: | :---: | :---: | :---: |
| **Random Forest Classifier** | **96.67%** | **96.91%** | **96.67%** | **96.65%** |
| **Logistic Regression (Multinomial)** | 96.67% | 96.91% | 96.67% | 96.65% |
| **K-Nearest Neighbors (KNN, k=5)** | 96.67% | 96.91% | 96.67% | 96.65% |
| **Decision Tree Classifier** | 93.33% | 94.44% | 93.33% | 93.27% |

*The **Random Forest** and **KNN** models show exceptional boundary resolution in overlapping margins of Versicolor and Virginica petals. Random Forest was selected as the default production champion.*

---

## 🛠️ Local Environment Installation Guide

Ensure you have **Python 3.8+** and **Node.js 18+** installed locally.

### 1. Cloners & Directories Split
```bash
git clone https://github.com/yourusername/iris-classification.git
cd iris-classification
```

### 2. Configure Python ML Pipeline
Create a virtual environment, activate it, and install required libraries:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

pip install -r requirements.txt
```

### 3. Run Preprocessing and Training
Run scripts to ingest coordinates, standardize values, train classifiers, and output visualizations:
```bash
# Ingest local CSV data and prepare scaled folds
python src/data_preprocessing.py

# Fit candidate classifiers and serialize the champion
python src/train_model.py

# Evaluate statistics and export analytical figures
python src/evaluate.py
```

### 4. Direct CLI Prediction
Perform immediate inferences by entering numerical arguments directly in your terminal:
```bash
python src/predict.py --sepal-length 5.1 --sepal-width 3.5 --petal-length 1.4 --petal-width 0.2
```

---

## 🌐 Running Deployed APIs & Dashboard

### Method A: Deployed on Python Flask
Run the microservice on Port 5000:
```bash
python app.py
```
Check status:
```bash
curl http://localhost:5000/
```
Request prediction:
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"sepal_length": 5.1, "sepal_width": 3.5, "petal_length": 1.4, "petal_width": 0.2}' \
  http://localhost:5000/predict
```

### Method B: Deployed on full-stack Dashboard (Express + React)
To spin up the web dashboard interface locally:
```bash
npm install
npm run dev
```
Navigate to `http://localhost:3000` to interact with custom continuous range sliders, compare real-time models and review charts.

---

## 📸 Portfolio Screenshots Walkthrough

### 1. Overview Tab (Model Lifecycle Hub)
* [ **Placeholders Screenshot:** `visualizations/overview_screenshot.png` ]  
*Displays clean metrics summary blocks (total samples=150, features=4, classes=3, best accuracy=96.7%) and an academic timeline breakdown illustrating the ML pipeline development lifecycle.*

### 2. Workspace Predictor (Ecological Simulators)
* [ **Placeholders Screenshot:** `visualizations/predictor_screenshot.png` ]  
*Showcases interactive continuous sliders allowing recruiters to adjust dimensions on the fly. Displays predicted species titles, confidence gauge, and key botanical identifiers.*

### 3. Bivariate Cluster Exploration (Visual Analytics)
* [ **Placeholders Screenshot:** `visualizations/analytics_screenshot.png` ]  
*Renders responsive Scatter plots clusters (Petal dimensions) and Bar charts mapping dimensions across Setosa, Versicolor, and Virginica, supplemented by a Pearson matrix heat.*

---

## 🔮 Future Repository Upgrades

- [ ] **Support Vector Machines:** Integrate linear and radial Basis function (RBF) kernels to compare hyperplanes.
- [ ] **Principal Component Analysis (PCA):** Add dimensional reduction visualizers to compress 4D coordinates down to 2D components.
- [ ] **Hyperparameter Tuning:** Introduce Grid Search cross-validation (`GridSearchCV`) logs to document optimal parameters.
