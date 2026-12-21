 System Architecture – RAILONE-AI

 1. Overview

RAILONE-AI follows a modular application architecture consisting of a frontend, backend, and Machine Learning components.

Each component has a separate responsibility, making the application easier to maintain and extend.

 2. Architecture Components

 Frontend

The frontend provides the user interface through which users interact with the application.

Technologies:
- HTML
- CSS
- JavaScript

 Backend

The backend handles application requests and connects the frontend with the required services.

The backend is organized into routes and services.

Routes:
- `prediction.py` – Prediction-related API routes.
- `health.py` – Health monitoring.
- `analytics.py` – Analytics-related API routes.
- `route.py` – Route-related API routes.

Services:
- `prediction_service.py` – Prediction processing.
- `route_service.py` – Route-related processing.
- `station_analytics_service.py` – Station analytics processing.

 Machine Learning Component

The Machine Learning component uses a Random Forest Regression model to estimate train delays based on historical railway data and relevant input features.

 3. Application Architecture

The general application flow is:


        USER
          |
          v
       FRONTEND
          |
          v
      BACKEND API
          |
          v
      ROUTE LAYER
          |
          v
     SERVICE LAYER
          |
          v
   MACHINE LEARNING
        MODEL
          |
          v
   PREDICTION RESULT
          |
          v
       FRONTEND


4. Design Approach

The application uses modular separation of routes and services.

This approach helps:
- Improve code organization.
- Separate API handling from business logic.
- Simplify maintenance.
- Support future enhancements.
