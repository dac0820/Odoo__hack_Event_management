# ApexExpense - Enterprise Expense Management System

A professional, high-performance frontend application built with ReactJS that implements the complex features defined for the ApexExpense system with an enterprise aesthetic inspired by Odoo.

## Features

### Global Design & Layout
- Clean, professional interface with Odoo-inspired aesthetic
- Fixed sidebar navigation with role-based access control
- Responsive top header with user information
- Main content area for role-specific dashboards and forms

### Admin View
- **Dynamic Workflow Editor**: Configure multi-level approval rules with conditional logic
- **User Management**: Create, edit, and manage users with role assignments
- **Policy Management**: Define and enforce automated expense policies

### Manager View
- **Approval Queue**: Review and process pending expense claims
- **Smart Analysis Dashboard**: Business intelligence with Recharts visualizations
  - Approval Cycle Time Heatmap
  - Expense Composition Donut Chart
  - Financial Trends Line Graph
  - Budget vs. Actuals Stacked Bar Chart

### Employee View
- **Expense Submission Form**: Multi-line item submissions with OCR integration
- **Real-time Currency Conversion**: Automatic conversion to company default currency
- **Policy Compliance Validation**: Immediate validation of expense policies
- **Expense History**: Comprehensive view of submitted claims
- **Dynamic Calendar**: Visual representation of expense submissions

## Technology Stack
- ReactJS with Vite for fast development
- React Router for navigation
- Recharts for data visualization
- React Calendar for calendar functionality
- CSS Modules for styling

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure
```
src/
├── components/
│   ├── admin/
│   ├── auth/
│   ├── dashboard/
│   ├── employee/
│   ├── layout/
│   └── manager/
├── App.jsx
└── main.jsx
```

## Available Routes
- `/login` - Authentication forms
- `/dashboard` - Role-specific dashboard
- `/workflow` - Admin workflow editor
- `/users` - Admin user management
- `/policies` - Admin policy management
- `/approvals` - Manager approval queue
- `/analytics` - Manager smart analysis dashboard
- `/submit` - Employee expense submission
- `/my-expenses` - Employee expense history
- `/calendar` - Employee dynamic calendar

## Design Principles
- Clean, functional color palette (navy/dark blue accents, subtle grey backgrounds)
- Efficient use of screen space
- Role-based access control
- Real-time validation and feedback
- Professional, enterprise-grade aesthetics