
# Expense Management System

This is a comprehensive expense management system built with FastAPI and PostgreSQL.

## Features

- **User and Role Management:** Admin can create users and assign roles (Admin, Finance Manager, Manager, Employee).
- **Expense Management:** Employees can submit expenses, and view their own expenses. Managers and Finance Managers can view pending expenses and approve or reject them.
- **Salary Management:** Finance Managers can manage salaries for all employee types. Managers can manage salaries for interns.
- **Financial Analytics:** Finance Managers can view financial records and filter them by date.
- **Multi-level Approval Workflow:** A basic sequential approval workflow is in place.

## How to Run

### Backend

1. **Install dependencies:**

   ```
   pip install -r requirements.txt
   ```

2. **Run the application:**

   ```
   uvicorn app.main:app --reload
   ```

3. **Access the API documentation:**

   Open your browser and go to `http://127.0.0.1:8000/docs`.

### Frontend

1. **Navigate to the frontend directory:**

   ```
   cd "Frontend"
   ```

2. **Install dependencies:**

   ```
   npm install
   ```

3. **Run the application:**

   ```
   npm run dev
   ```

4. **Access the application:**

   Open your browser and go to the URL provided by the `npm run dev` command (usually `http://localhost:5173`).
