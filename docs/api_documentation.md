 API Documentation – RAILONE-AI

 1. Introduction

This document describes the backend API endpoints of the RAILONE-AI application.

The backend provides APIs for train delay prediction, station analytics, route information, and health monitoring.
 2. Base URL

text

http://127.0.0.1:5000/docs

 3. API Endpoints

3.1 Health Check API

- Endpoint:/health
- Method: GET
- Purpose:Checks whether the backend service is running.

 3.2 Train Delay Prediction API

- Endpoint:/predict
- Method: POST
- Purpose: Predicts train delay in minutes using the required train-related input features.

Request Body:

Add the actual JSON input fields accepted by your prediction API.

Expected Response:

Document the actual prediction response returned by your API.

 3.3 Station Analytics API

- Purpose: Provides station-wise historical delay analytics.

- Endpoint: Add the actual route.
- Method: Add the actual HTTP method.

 3.4 Route API

- Purpose: Provides train route and station-related information.

- Endpoint: Add the actual route.
- Method: Add the actual HTTP method.

4. HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 400 | Invalid request |
| 404 | Resource not found |
| 500 | Internal server error |

5. API Testing

APIs are tested using Postman by sending HTTP requests and checking the returned responses.

