Machinery Listing Application

- A simple full-stack machinery rental listing platform built as part of the Aruya Tech internship final round task.

- This project demonstrates a minimal end-to-end implementation using:

-- Node.js + Express (Backend)
-- React (Vite) (Frontend)
-- JSON-based dataset storage

1) Features Implemented
    - REST API endpoint: GET /api/machines
    - Fetching data from backend
    - Displaying machine listings in card format
    - Working filters:
        - Category
        - Location
        - Availability
        - Price Range (Min–Max)
    - Conditional UI (Available / Not Available)
    - Clean responsive layout

2) Tech Stack
    - Frontend
        - React(Vite)
        - CSS
    - Backend
        - Node.js
        - Express

3) How to run the project
    1) Clone the repo 
        - git clone <repo-link>
        - cd Machinery
    2) Start backend
        - cd backend
        - npm install
        - node server.js
        - It will run on http://localhost:5000
        - Test API on http://localhost:5000/api/machines
    3) Start Frontend
        - Open a new terminal
        - If in backend folder, cd ..
        - cd frontend
        - npm install
        - npm run dev
        - It will run on http://localhost:5173

4) Project Flow
    - React frontend loads.
    - useEffect triggers API call to backend.
    - Express server returns machinery dataset.
    - Data stored in React state.
    - UI renders machine cards.
    - Filters dynamically update displayed list.

5) Assumptions Made
    - No database required (JSON file used for simplicity).
    - Filtering implemented client-side due to small dataset.
    - No authentication required.

6) Future Improvements
    - Move filtering logic to backend with query parameters.
    - Integrate a real database (MongoDB / MySQL).
    - Add machine detail page.
    - Add booking functionality (POST endpoint).
    - Add loading spinner & error handling improvements.