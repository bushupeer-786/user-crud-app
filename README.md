# User Management CRUD Application

A modern, extensible React application for managing user data with full CRUD (Create, Read, Update, Delete) functionality. Built with TypeScript, TailwindCSS, and a schema-driven architecture for easy extensibility.

## ⚠️ IMPORTANT: Deployment & Testing

**🌐 Deployed Version**: The live deployment on Netlify showcases the **UI/UX and frontend code quality**.

**🔧 Full CRUD Functionality**: To test the complete CRUD operations (Create, Read, Update, Delete), please run the application **locally** following the installation instructions below.

**Why?** The application uses JSON Server as a mock API running on `localhost:3001`, which works perfectly for local development but cannot be accessed from the deployed version. This is the standard approach for test tasks using mock APIs.

**For Evaluators**: 
- **Deployed Link**: View the responsive UI, design, and component structure
- **Local Setup**: Clone the repo and run locally to test full CRUD functionality with the mock API

---

## 🚀 Features

- ✅ **Full CRUD Operations**: Create, Read, Update, and Delete users
- ✅ **Form Validation**: Real-time validation with clear error messages
- ✅ **Responsive Design**: Card grid layout that adapts to all screen sizes
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Schema-Driven Architecture**: Add new fields with minimal code changes
- ✅ **Loading States**: Visual feedback during API operations
- ✅ **Error Handling**: Comprehensive error messages and user notifications
- ✅ **Clean UI**: Modern interface using TailwindCSS

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn

## 🛠️ Installation & Running Locally

**To experience the full CRUD functionality, follow these steps:**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-crud-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the JSON Server (Mock API)** - Terminal 1
   ```bash
   npm run server
   ```
   ✅ The API will be available at `http://localhost:3001`

4. **Start the development server** - Terminal 2 (new terminal)
   ```bash
   npm run dev
   ```
   ✅ The app will be available at `http://localhost:5173`

5. **Open your browser** and navigate to `http://localhost:5173`

Now you can test all CRUD operations with the mock API!

## 📁 Project Structure

```
src/
├── components/
│   ├── common/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Modal.tsx
│   │   └── LoadingSpinner.tsx
│   ├── UserCard.tsx         # Individual user card display
│   ├── UserForm.tsx         # Dynamic form for create/edit
│   └── DeleteConfirmation.tsx
├── hooks/
│   └── useUsers.ts          # Custom hook for CRUD operations
├── schemas/
│   └── userSchema.ts        # Data schema & validation (SINGLE SOURCE OF TRUTH)
├── services/
│   ├── api.ts               # Axios configuration
│   └── userService.ts       # API service layer
└── App.tsx                  # Main application component
```

## 🎯 How to Add New Fields

The application uses a **schema-driven architecture** that makes adding new fields incredibly simple. All field definitions are centralized in one file.

### Step-by-Step Guide

1. **Open `src/schemas/userSchema.ts`**

2. **Add your field to the schema**:
   ```typescript
   export const userSchema = z.object({
     firstName: z.string().min(1, 'First name is required'),
     lastName: z.string().min(1, 'Last name is required'),
     phoneNumber: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
     email: z.string().email('Please enter a valid email address'),
     
     // ADD NEW FIELD HERE:
     dateOfBirth: z.string().optional(), // Optional field
     // OR
     address: z.string().min(1, 'Address is required'), // Required field
   });
   ```

3. **Add field configuration for UI rendering**:
   ```typescript
   export const userFields = [
     // ... existing fields ...
     {
       name: 'dateOfBirth' as const,
       label: 'Date of Birth',
       type: 'date',
       placeholder: 'Select date',
     },
   ] as const;
   ```

4. **That's it!** The new field will automatically:
   - ✅ Appear in the form
   - ✅ Be validated according to your schema
   - ✅ Be saved to the API
   - ✅ Display in user cards (if you customize the UserCard component)

### Example: Adding "Date of Birth" Field

```typescript
// In userSchema.ts
export const userSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits'),
  email: z.string().email('Please enter a valid email address'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'), // NEW FIELD
});

export const userFields = [
  {
    name: 'firstName' as const,
    label: 'First Name',
    type: 'text',
    placeholder: 'Enter first name',
  },
  {
    name: 'lastName' as const,
    label: 'Last Name',
    type: 'text',
    placeholder: 'Enter last name',
  },
  {
    name: 'phoneNumber' as const,
    label: 'Phone Number',
    type: 'tel',
    placeholder: '1234567890',
  },
  {
    name: 'email' as const,
    label: 'Email Address',
    type: 'email',
    placeholder: 'example@email.com',
  },
  {
    name: 'dateOfBirth' as const, // NEW FIELD CONFIGURATION
    label: 'Date of Birth',
    type: 'date',
    placeholder: '',
  },
] as const;
```

## 🔧 API Configuration

The application uses JSON Server as a mock backend. The API runs on `http://localhost:3001`.

### Available Endpoints

- `GET /users` - Get all users
- `GET /users/:id` - Get a specific user
- `POST /users` - Create a new user
- `PUT /users/:id` - Update a user
- `DELETE /users/:id` - Delete a user

### Mock Data

Initial data is stored in `db.json`. You can modify this file to change the initial users.

## 🏗️ Architecture & Design Decisions

### 1. Schema-Driven Design
**Why?** Centralizes data structure definition, making it easy to add/modify fields without touching multiple files.

### 2. TypeScript Throughout
**Why?** Provides type safety, better IDE support, and catches errors at compile time.

### 3. React Hook Form + Zod
**Why?** Efficient form handling with minimal re-renders and powerful validation.

### 4. Custom Hooks
**Why?** Encapsulates business logic, making components cleaner and logic reusable.

### 5. TailwindCSS
**Why?** Utility-first approach provides rapid development without managing separate CSS files.

### 6. Component-Based Architecture
**Why?** Promotes reusability, maintainability, and separation of concerns.

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🚀 Deployment

### Deployed on Netlify

- **Build command**: `npm run build`
- **Publish directory**: `dist`

### Other Options

**Vercel**:
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

**GitHub Pages**:
1. Update `vite.config.ts` with base URL
2. Build: `npm run build`
3. Deploy `dist` folder to gh-pages branch

**Note**: The deployed version connects to `localhost:3001` for the API, which only works when running locally. For a production deployment with a real backend, you would need to:
- Deploy the backend API to a service like Render, Railway, or Heroku
- Update `src/services/api.ts` with the production API URL
- Or implement serverless functions (e.g., Netlify Functions)

## 🧪 Testing the Application

### Local Testing (Full CRUD)

1. **Start both servers**:
   - Terminal 1: `npm run server` (JSON Server on port 3001)
   - Terminal 2: `npm run dev` (Vite Dev Server on port 5173)

2. **Test CRUD Operations**:
   - ✅ **Create**: Click "Add User" → Fill form → Save
   - ✅ **Read**: View all users in the card grid
   - ✅ **Update**: Click "Edit" on any card → Modify → Save
   - ✅ **Delete**: Click "Delete" → Confirm deletion
   - ✅ **Validation**: Try entering invalid data (empty fields, wrong email format, etc.)

### Deployed Version Testing (UI/UX)

The deployed version demonstrates:
- ✅ Responsive design across devices
- ✅ Component structure and UI/UX
- ✅ Form layouts and validation messages
- ✅ Loading states and modals
- ✅ Overall code quality and architecture

## 📝 Key Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client
- **JSON Server** - Mock API

## 🎨 UI/UX Features

- Responsive card grid (3 columns → 2 → 1 based on screen size)
- Loading spinners during API calls
- Success/error notifications
- Modal dialogs for forms and confirmations
- Hover effects and smooth transitions
- Form validation with real-time feedback
- Clean, modern interface

## 🔍 Code Quality

- Clean, modular code structure
- TypeScript for type safety
- Consistent naming conventions
- Comprehensive comments
- Separation of concerns
- DRY (Don't Repeat Yourself) principles
- Proper error handling
- Custom hooks for reusability

## 📧 Submission Details

This application was created as a test task to demonstrate:
- ✅ React development skills
- ✅ TypeScript proficiency
- ✅ API integration (with mock backend)
- ✅ Form validation and error handling
- ✅ Responsive UI/UX design
- ✅ Code organization and architecture
- ✅ Extensibility (schema-driven design)

---

**Developed as a test task for [Company Name]**  
**Contact**: dsvreact@gmail.com
