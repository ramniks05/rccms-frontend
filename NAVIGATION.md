# RCCMS Navigation Guide

## Accessing the Admin Panel

### After Login:

1. **Via Navigation Menu:**
   - Click the hamburger menu icon (☰) in the top-left corner
   - Click on "Super Admin" (only visible to super admin users)

2. **Via Dashboard:**
   - After logging in, you'll see the Dashboard
   - Click the "Admin Panel" button in the Quick Actions section

3. **Direct URL:**
   - Go to: `http://localhost:4200/super-admin`

## Available Admin Panel Features:

- **State Onboarding**: `/super-admin/state-onboarding`
- **RoR Builder**: `/super-admin/ror-builder`
- **Workflow Designer**: `/super-admin/workflow-designer`
- **Court Hierarchy**: `/super-admin/court-hierarchy`
- **Officer Management**: `/super-admin/officer-management`
- **Section Management**: `/super-admin/section-management`

## Navigation Structure by Role:

### Super Admin (superadmin/password):
- Dashboard
- Super Admin Panel (all sub-modules)
- Full system access

### Court Staff (ram.sharma/password):
- Dashboard
- Court Staff Module
  - Case Management
  - Hearing Management
  - Order Generation
  - Judgement Generation

### Citizen (citizen001/password):
- Dashboard
- Citizen Portal
  - Case Registration
  - Case Tracking
  - Payment

### Officer (various roles):
- Dashboard
- Officer Module
  - Assigned Cases
  - Reports

## Quick Tips:

1. **Role-Based Navigation**: Menu items automatically show/hide based on your user role
2. **Logout**: Click the menu icon and select "Logout" to log out
3. **User Info**: Your name and LGD code are displayed in the top toolbar
4. **Dashboard Links**: All dashboard quick action buttons are now clickable

