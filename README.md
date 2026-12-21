# RailOne-AI
Machine Learning-based Train Delay Prediction Application
# 🚆 RAILONE-AI – Train Delay Prediction Application

## 📌 Project Overview

RAILONE-AI is a Machine Learning-based train delay prediction application developed as an individual project.

The application aims to predict train delays in minutes using historical railway data. It focuses on analyzing previous station delay patterns along with train-related and route-related information to estimate possible delays at the current station.

The project combines Machine Learning, backend API development, and a frontend interface to provide train delay prediction and station-wise analytics.

## 🎯 Project Objectives

- Predict train delays using historical railway data.
- Analyze previous station delay patterns.
- Provide station-wise delay analytics.
- Organize train route and station-related information.
- Expose prediction and analytics functionality through backend APIs.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Main programming language |
| Pandas | Data manipulation and preprocessing |
| NumPy | Numerical computations |
| Scikit-learn | Machine Learning |
| Random Forest Regression | Train delay prediction |
| Flask | Backend API development |
| Joblib | Model serialization |
| HTML, CSS, JavaScript | Frontend development |
| Postman | API testing |

## 🧠 Machine Learning Approach

RAILONE uses a Random Forest Regression model to estimate train delays.

### Model Development Workflow

1. Historical railway dataset collection.
2. Data cleaning and preprocessing.
3. Handling categorical variables through encoding.
4. Feature engineering.
5. Splitting data into training and testing sets.
6. Training the Random Forest Regression model.
7. Evaluating model performance using regression metrics.
8. Saving the trained model for backend integration.

### Prediction Concept

The application focuses on predicting the current station delay based on the previous station delay and other relevant train-related features.

For example, if a train experiences a delay of 13 minutes at its previous station, the model uses the available input features to estimate the likely delay at the current station.

**Note:** Predictions are estimates based on historical patterns and do not guarantee actual train arrival timings.

## ⚙️ Backend Architecture

The backend follows a modular structure that separates API routes from service logic.

- **Routes:** Handle incoming API requests.
- **Services:** Handle prediction, route processing, and station analytics.
- **Run:** Provides the backend application entry point.

### Backend Modules

| Module | Responsibility |
|---|---|
| `prediction.py` | Prediction API routes |
| `health.py` | API health checking |
| `analytics.py` | Analytics API routes |
| `route.py` | Route-related API routes |
| `prediction_service.py` | Prediction processing |
| `route_service.py` | Route-related processing |
| `station_analytics_service.py` | Station analytics processing |

## 📂 Project Structure

```text
RailOne-AI/
│
├── backend/
│   └── app/
│       ├── __init__.py
│       │
│       ├── routes/
│       │   ├── analytics.py
│       │   ├── health.py
│       │   ├── prediction.py
│       │   └── route.py
│       │
│       ├── services/
│       │   ├── prediction_service.py
│       │   ├── route_service.py
│       │   └── station_analytics_service.py
│       │
│       └── run.py
│
├── docs/
│
├── Frontend/
│
├── ml_model/
│
├── postman/
│
├── .gitignore
│
└── README.md
```

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone <https://github.com/Shriti-ops/RailOne-AI/tree/main>
```

### 2. Navigate to the Project Directory

```bash
cd RailOne-AI
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

**Windows:**

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Backend

Navigate to the backend directory and run the application using the appropriate entry point:

```bash
cd backend/app
python run.py
```

*Ensure that the model files and required dependencies are available before starting the application.*

## 🧪 API Testing

Postman is used to test the backend API endpoints.

The API modules cover:

- Train delay prediction.
- API health checking.
- Station analytics.
- Route-related information.

## 🔮 Future Enhancements

- Integration with real-time railway data APIs.
- Incorporation of weather and train congestion information.
- Improvement of prediction accuracy using larger historical datasets.
- Enhanced station-wise analytics.
- Further improvements to the user interface.

## 👩‍💻 Author

**Shriti Sharma**

B.Tech – Computer Science and Engineering (AI & ML)

College of Engineering & Management, Kolaghat

**Project:** RAILONE-AI – Train Delay Prediction Application
