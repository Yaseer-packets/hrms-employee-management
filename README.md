# HRMS Lite - Employee Management System

A modern, full-stack Human Resource Management System built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

## Features

- **Employee Management**: Complete CRUD operations for employee records
- **Search & Filter**: Powerful search functionality with department and status filters
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Real-time Updates**: Instant UI updates after data changes
- **Form Validation**: Comprehensive client-side validation with error messages
- **Employee Details**: Detailed view of employee information
- **Delete Confirmation**: Safe deletion with confirmation dialogs

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Deployment**: Vercel

## Database Schema

The application uses a single `employees` table with the following structure:

- `id`: UUID (Primary Key)
- `employee_id`: Unique employee identifier
- `first_name`: Employee's first name
- `last_name`: Employee's last name
- `email`: Email address (unique)
- `phone`: Phone number (optional)
- `department`: Department name
- `position`: Job title/position
- `date_of_joining`: Employment start date
- `salary`: Employee salary (optional)
- `status`: Employment status (active/inactive)
- `created_at`: Record creation timestamp
- `updated_at`: Last update timestamp

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (database is already configured)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. The Supabase environment variables are already configured in your `.env` file

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to link your project

4. Set environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Option 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click "Deploy"

## Application Structure

```
src/
├── components/
│   ├── EmployeeList.tsx      # Main list view with search/filters
│   ├── EmployeeForm.tsx       # Add/edit employee form
│   ├── EmployeeDetails.tsx    # Employee detail view
│   └── DeleteConfirmation.tsx # Delete confirmation modal
├── lib/
│   └── supabase.ts           # Supabase client configuration
├── services/
│   └── employeeService.ts    # API service layer
├── types/
│   ├── database.ts           # Database type definitions
│   └── employee.ts           # Employee type definitions
├── App.tsx                   # Main application component
├── main.tsx                  # Application entry point
└── index.css                 # Global styles

```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Features Walkthrough

### Employee List
- View all employees in a tabular format
- Search by name, email, or employee ID
- Filter by department and employment status
- Quick actions: View, Edit, Delete

### Add/Edit Employee
- Comprehensive form with validation
- Required fields marked with asterisks
- Real-time validation feedback
- Unique constraint validation for email and employee ID

### Employee Details
- Professional card-based layout
- All employee information displayed
- Quick edit access
- Status badge and department info

### Delete Employee
- Confirmation dialog with employee details
- Safe deletion with clear warnings
- Loading state during deletion

## Security

- Row Level Security (RLS) enabled on all tables
- Authenticated users only can perform CRUD operations
- Input validation on both client and database level
- Unique constraints on email and employee ID

## License

MIT

## Support

For issues and questions, please open an issue in the repository.
