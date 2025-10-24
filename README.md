# RCCMS Frontend - Multi-tenant Revenue Court Case Management System

## Overview

This is a comprehensive multi-tenant Angular frontend application for the Revenue Court Case Management System (RCCMS). The system is designed to support multiple states, each with their own database and configurable workflows, court hierarchies, and officer roles.

## Key Features

### 🏛️ Multi-tenant Architecture
- **LGD Code-based Tenant Identification**: Each state is identified by its Local Government Directory (LGD) code
- **Separate Database per State**: Complete data isolation with tenant-specific databases
- **Dynamic Tenant Switching**: Support for switching between different state configurations
- **Tenant-specific Configuration**: Each state can customize their workflows, court hierarchy, and features

### 🔐 Authentication & Authorization
- **Role-based Access Control**: Different user roles (Super Admin, Tehsildar, Citizen, etc.)
- **Permission-based UI**: Interface elements shown based on user permissions
- **JWT Token Management**: Secure authentication with token-based sessions
- **Multi-tenant User Management**: Users are scoped to specific tenants

### 📋 Case Management
- **Dynamic Case Registration**: Forms generated from JSON configuration
- **Workflow Engine**: Configurable case lifecycle management
- **Multi-level Court Hierarchy**: Support for Tehsil, District, Division, and High Court levels
- **Section-based Case Classification**: Different case types with specific workflows

### 🏛️ Court Management
- **Hierarchical Court Structure**: Configurable court levels and jurisdictions
- **Officer Management**: Role-based officer assignment and permissions
- **Hearing Management**: Schedule and manage court hearings
- **Document Management**: Upload, view, and manage case documents

### 📊 Reporting & Analytics
- **Configurable Reports**: State-specific report generation
- **Dashboard Analytics**: Real-time case statistics and insights
- **Audit Trail**: Complete action history tracking

## Technology Stack

- **Frontend**: Angular 17+ with standalone components
- **UI Framework**: Angular Material
- **State Management**: RxJS with BehaviorSubjects
- **Styling**: SCSS with Material Design
- **Mock Data**: JSON files for development and testing

## Project Structure

```
src/
├── app/
│   ├── core/                    # Core functionality
│   │   ├── services/           # Core services (Auth, Tenant, etc.)
│   │   ├── interceptors/       # HTTP interceptors
│   │   ├── guards/             # Route guards
│   │   └── models/             # TypeScript interfaces
│   ├── shared/                 # Shared components and utilities
│   │   ├── components/         # Reusable UI components
│   │   ├── directives/         # Custom directives
│   │   └── pipes/              # Custom pipes
│   ├── features/               # Feature modules
│   │   ├── super-admin/        # Super admin functionality
│   │   ├── citizen/            # Citizen portal
│   │   ├── court-staff/        # Court staff interface
│   │   ├── officer/            # Officer dashboard
│   │   ├── appeal/             # Appeal management
│   │   └── common/             # Common features
│   └── mock-data/              # Mock JSON data for development
├── assets/                     # Static assets
└── styles.scss                 # Global styles
```

## Mock Data Structure

The application uses comprehensive mock JSON data to simulate real API responses:

- **tenants.json**: Tenant configurations with LGD codes and features
- **ror-structures.json**: Record of Rights (RoR) field definitions per state
- **workflows.json**: Configurable workflow definitions
- **court-hierarchies.json**: Court structure and jurisdiction data
- **sections.json**: Case section definitions
- **officers.json**: Officer and role management data
- **cases.json**: Sample case data
- **hearings.json**: Hearing schedules and management
- **orders.json**: Order sheet data
- **judgements.json**: Judgement data
- **appeals.json**: Appeal case data
- **users.json**: User authentication data

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```

4. Navigate to `http://localhost:4200`

### Demo Credentials

The application includes demo credentials for testing:

**Super Admin:**
- Username: `superadmin`
- Password: `password`
- LGD Code: `LGD23` (Madhya Pradesh)

**Tehsildar:**
- Username: `ram.sharma`
- Password: `password`
- LGD Code: `LGD23`

**Citizen:**
- Username: `citizen001`
- Password: `password`
- LGD Code: `LGD23`

**UP Tehsildar:**
- Username: `ravi.kumar`
- Password: `password`
- LGD Code: `LGD09` (Uttar Pradesh)

## Core Features Implemented

### ✅ Phase 1: Project Setup & Core Infrastructure
- [x] Angular 17+ project initialization
- [x] Multi-module architecture setup
- [x] Comprehensive mock data structure
- [x] Tenant detection service (LGD code extraction)
- [x] Authentication service with mock JWT tokens
- [x] HTTP interceptors for tenant context and authentication
- [x] Basic dashboard and login components

### 🔄 Next Phases (To Be Implemented)
- [ ] Dynamic form builder component
- [ ] Workflow designer and execution engine
- [ ] Super admin module for state configuration
- [ ] Citizen portal for case registration
- [ ] Court staff case management interface
- [ ] Officer dashboard and workflow actions
- [ ] Appeal management system
- [ ] Reporting and analytics
- [ ] Document management system
- [ ] DSC integration
- [ ] Payment gateway integration
- [ ] Notification system

## Multi-tenant Configuration

### Tenant Identification Methods

1. **Subdomain**: `lgd23.rccms.gov.in`
2. **URL Path**: `/lgd23/login`
3. **HTTP Header**: `X-LGD-Code: LGD23`

### Tenant Features

Each tenant can configure:
- DSC (Digital Signature Certificate) integration
- Payment gateway integration
- SMS and email notifications
- Auto-assignment of officers
- Case number prefixes
- Required signatures

## Development Approach

This project follows a **frontend-first development approach**:

1. **Mock Data Design**: All JSON data structures are defined upfront
2. **Service Layer**: Services use mock data with clean separation for backend integration
3. **API Contracts**: Clear interfaces defined for future backend implementation
4. **Progressive Enhancement**: Features built incrementally with mock data

## API Integration

When the backend is ready, the mock services can be easily replaced with real API calls. The service interfaces are designed to match expected API contracts.

## Contributing

1. Follow Angular style guide
2. Use TypeScript strict mode
3. Implement proper error handling
4. Add comprehensive comments for complex logic
5. Maintain consistent code formatting

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.

---

**Note**: This is a frontend-first implementation with mock data. The backend implementation will follow the same data structures and API contracts defined in this frontend application.
