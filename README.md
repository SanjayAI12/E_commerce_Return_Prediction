# 🛒 E-Commerce Product Return Prediction

[![Python](https://img.shields.io/badge/Python-3.11+-blue?logo=python&logoColor=white)](https://www.python.org/)
[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-ML-orange?logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![XGBoost](https://img.shields.io/badge/XGBoost-Classifier-red)](https://xgboost.readthedocs.io/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js-Frontend-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> 🎓 **Capstone Project** — Machine Learning Course  
> An end-to-end ML system that predicts whether an e-commerce order will be **returned**, featuring a trained classification model, a REST API backend, and an interactive web dashboard.

---

## 📌 Problem Statement

Product returns are one of the **biggest operational costs** in e-commerce. Every returned order triggers:
- Reverse logistics & pickup
- Product inspection & repackaging
- Refund processing & customer support

By **predicting returns before an order ships**, businesses can proactively flag high-risk orders, adjust policies, and reduce losses.

**This project builds a binary classification model** on ~12,000 orders with a realistic ~30% return rate (class imbalance), and serves predictions through a live API + dashboard.

---

## 🏗️ Project Structure

```
📦 product-return-prediction
├── 📓 product_return_prediction.ipynb   # Full ML walkthrough (EDA → Model → Evaluation)
├── 📁 dataset/
│   ├── returns_dataset.csv              # Raw dataset (~12,000 orders)
│   └── cleaned_returns.csv             # Cleaned & preprocessed version
├── 📁 artifacts/
│   └── model_data.joblib               # Serialized model bundle (scaler + model + metadata)
├── 📁 backend/
│   ├── main.py                         # FastAPI app with /predict & /model-info endpoints
│   ├── model.py                        # Inference pipeline (feature engineering + prediction)
│   └── schemas.py                      # Pydantic request/response schemas
├── 📁 frontend/                        # Next.js interactive prediction dashboard
├── pyproject.toml                      # Project dependencies (uv)
└── README.md
```

---

## 🧠 ML Workflow (Notebook)

The notebook `product_return_prediction.ipynb` walks through the full pipeline:

| Step | Description |
|------|-------------|
| 📊 **EDA** | Exploratory Data Analysis — distributions, correlations, class imbalance |
| 🧹 **Data Cleaning** | Handling nulls, outliers, and inconsistent categories |
| ⚙️ **Feature Engineering** | Log transforms, interaction features (`total_support_contacts`, `log_price`) |
| 🔢 **Preprocessing** | Encoding categoricals, scaling numerics, imputing with training medians |
| 🤖 **Model Training** | Comparing Logistic Regression, Random Forest, and XGBoost |
| 📈 **Evaluation** | Classification report, confusion matrix, and threshold tuning |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| ML & Analysis | Python, Pandas, NumPy, Scikit-learn, XGBoost, Matplotlib, Seaborn |
| Model Serving | FastAPI, Uvicorn, Pydantic |
| Serialization | Joblib |
| Frontend | Next.js (TypeScript) |
| Package Manager | uv |

---

## 🚀 Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+ (for the frontend)
- `uv` package manager → `pip install uv`

---

### 1️⃣ Run the Jupyter Notebook

```bash
# Install dependencies
pip install numpy pandas matplotlib seaborn scikit-learn xgboost jupyter

# Launch the notebook
jupyter notebook product_return_prediction.ipynb
```

> ⚠️ Run the notebook **from inside this folder** — it reads the dataset via a relative path (`dataset/...`).

Run all cells top to bottom. The final cell exports `model_data.joblib` to `artifacts/`.

---

### 2️⃣ Start the Backend API

```bash
# Install dependencies with uv
uv sync

# Start the FastAPI server
uv run uvicorn backend.main:app --reload --port 8000
```

API will be available at: **http://localhost:8000**  
Interactive docs (Swagger UI): **http://localhost:8000/docs**

**Key Endpoints:**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check |
| `GET` | `/model-info` | Model metrics & feature importances |
| `POST` | `/predict` | Predict return risk for a single order |

---

### 3️⃣ Start the Frontend Dashboard

```bash
cd frontend
npm install
npm run dev
```

Dashboard will be available at: **http://localhost:3000**

---

## 🔍 Model Highlights

- **Target Variable:** `returned` (binary: 0 = kept, 1 = returned)
- **Class Imbalance:** ~30% return rate handled via class weighting / threshold tuning
- **Key Engineered Features:**
  - `total_support_contacts` = `customer_support_calls` + `chat_interactions`
  - `log_price` = log1p(`product_price`) — reduces right skew
- **Risk Levels:** Low (< 0.3), Medium (0.3–0.6), High (> 0.6)

---

## 📚 Skills Demonstrated

- ✅ Exploratory Data Analysis (EDA)
- ✅ Data cleaning, encoding & feature scaling
- ✅ Handling **class imbalance** in real-world datasets
- ✅ Training and comparing multiple ML classifiers
- ✅ Model evaluation beyond accuracy — **F1, Precision, Recall, Confusion Matrix**
- ✅ Building a **REST API** to serve ML predictions
- ✅ Connecting a **frontend UI** to an ML backend

---

## 📄 License

This project is for **educational purposes**. Dataset is synthetically generated to simulate realistic e-commerce return patterns.
