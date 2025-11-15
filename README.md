# Andy's Business Management System

A comprehensive videography business management application built with React, TypeScript, and Material-UI.

## 🎯 Overview

Andy's Business Management System is a full-featured application designed specifically for videography businesses. It provides complete workflow management from project initiation to delivery, financial tracking, team coordination, and business analytics.

## 🚀 Features

### Core Business Modules

#### 1. **Daily Feed**
- Track day-to-day business activities
- Record date, agency, project name, amount, payment type
- Monitor balance, expenditure, and take-home amounts
- Add notes and link to specific projects
- Real-time financial summaries

#### 2. **Dashboard**
- Comprehensive business overview
- Key performance indicators (KPIs)
- Recent projects and upcoming deliverables
- Financial metrics and profit tracking
- Quick access to all modules

#### 3. **Project Management** *(Coming Soon)*
- Central project workflow management
- Client details and team assignments
- Deliverables tracking
- File management
- Project timelines and status updates

#### 4. **Execution Statements** *(Coming Soon)*
- Project-level financial breakdown
- Labour, equipment, transport, and editing costs
- Staff payout calculations
- Expense categorization
- Profitability analysis

#### 5. **Delivery Report** *(Coming Soon)*
- Track all deliverables per project
- Short videos, full videos, photos
- Editor assignments and status updates
- Delivery timelines and completion tracking

### General System Modules

#### 6. **Client Management (CRM)** *(Coming Soon)*
- Complete client information storage
- Project history and relationship tracking
- Credit management and payment history
- Lifetime value calculations
- Client notes and communications

#### 7. **Financial Management** *(Coming Soon)*
- Revenue and expense tracking
- Profit & loss statements
- Credit management
- Financial categories and reporting
- Payment method tracking

#### 8. **Staff Management** *(Coming Soon)*
- Team member profiles and skills
- Job participation tracking
- Payout calculations
- Availability management
- Performance metrics

#### 9. **Equipment Management** *(Coming Soon)*
- Equipment inventory and tracking
- Booking and availability system
- Maintenance schedules
- Assignment tracking
- Equipment value management

#### 10. **Reports & Analytics** *(Coming Soon)*
- Monthly revenue reports
- Profitability analysis
- Staff earnings reports
- Delivery performance metrics
- Credit aging reports

#### 11. **Settings** *(Coming Soon)*
- User roles and permissions
- Project type customization
- Financial category setup
- System preferences
- Branding customization

## 🔐 User Roles

- **Admin**: Full system access, user management, financial approvals
- **Manager**: Project creation/editing, expense management, delivery updates
- **Team Member**: Task updates, deliverable submissions, progress tracking
- **Accountant**: Financial access, reports, payment approvals

## 🛠 Tech Stack

- **Frontend**: React 18 with TypeScript
- **UI Framework**: Material-UI (MUI) v5
- **Routing**: React Router v6
- **Date Handling**: date-fns with MUI Date Pickers
- **State Management**: React Context API
- **Build Tool**: Create React App
- **Styling**: Emotion (CSS-in-JS)

## 📦 Installation

1. **Navigate to the project directory:**
   ```bash
   cd "e:\\SYSTEMS AND WEBSITES\\Andy's System\\Mockup\\andys-business-system"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🔑 Demo Login

The application includes a demo authentication system:

- **Email**: Any email address (e.g., `admin@andysbusiness.com`)
- **Password**: Any password
- **Role**: Select from Admin, Manager, Team Member, or Accountant

Each role provides different access levels to system features.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Auth/           # Authentication components
│   └── Navigation/     # Navigation and layout components
├── context/            # React Context providers
│   ├── AuthContext.tsx     # Authentication state management
│   └── BusinessDataContext.tsx # Business data management
├── pages/              # Page components
│   ├── Auth/           # Login and authentication pages
│   ├── Dashboard/      # Dashboard and overview
│   ├── DailyFeed/      # Daily feed management
│   ├── Projects/       # Project management
│   ├── Finance/        # Financial management
│   ├── Clients/        # Client relationship management
│   ├── Staff/          # Staff and team management
│   ├── Equipment/      # Equipment tracking
│   ├── Reports/        # Analytics and reporting
│   └── Settings/       # System configuration
├── types/              # TypeScript type definitions
└── utils/              # Utility functions and helpers
```

## 🎨 Design System

The application uses a consistent design system with:

- **Primary Color**: Blue (#1976d2)
- **Success Color**: Green (for revenue/profits)
- **Error Color**: Red (for expenses/losses)
- **Warning Color**: Orange (for pending items)
- **Typography**: Roboto font family
- **Layout**: Responsive design with Material-UI breakpoints
- **Navigation**: Dark sidebar with light content area

## 🔄 Data Flow

The system implements a centralized data flow pattern:

1. **Daily Feed → Finance**: Revenue and expense tracking
2. **Daily Feed → Projects**: Project-specific financial data
3. **Execution Statement → Staff**: Payout calculations
4. **Execution Statement → Finance**: Project expense breakdown
5. **Delivery Report → Projects**: Deliverable status updates
6. **Delivery Report → Dashboard**: Completion metrics

## 🚧 Development Status

### ✅ Completed Features
- Project structure and setup
- Authentication system with role-based access
- Navigation and routing
- Dashboard with key metrics
- Daily Feed module (fully functional)
- Responsive design and theming

### 🔨 In Development
- Project Management module
- Financial Management system
- Client CRM functionality

### 📋 Planned Features
- Execution Statements
- Delivery Report system
- Staff Management
- Equipment Tracking
- Reports & Analytics
- System Settings and Customization

## 🤝 Contributing

This is a business-specific application. For modifications or enhancements:

1. Follow the existing code structure and patterns
2. Maintain TypeScript strict typing
3. Use Material-UI components for consistency
4. Update this README for any significant changes

## 📄 License

This project is private and proprietary to Andy's Videography Business.

---

**Built with ❤️ for Andy's Videography Business**