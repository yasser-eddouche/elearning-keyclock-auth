# E-Learning Platform - Secured with OAuth2/OIDC (Keycloak)

## Description
This is a secure e-learning platform implementing OAuth2/OpenID Connect authentication with Keycloak, Spring Boot backend, and React (Next.js) frontend.

## Architecture
```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   React     │◄────────┤   Keycloak   │────────►│ Spring Boot │
│  (Next.js)  │  OIDC   │   Auth Server │   JWT   │   Backend   │
│  Frontend   │         │              │         │   API       │
└─────────────┘         └──────────────┘         └─────────────┘
      │                                                  │
      └──────────────────────────────────────────────────┘
                    REST API + JWT Bearer Token
```

## Features
- OAuth2/OpenID Connect authentication with Keycloak
- Role-based access control (STUDENT, ADMIN)
- JWT token validation on the backend
- Automatic token refresh
- Secure API communication
- Course listing (accessible to STUDENT and ADMIN)
- Course management (ADMIN only)
- User profile display with roles

## Technologies
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, keycloak-js
- **Backend**: Spring Boot 4.0, Spring Security, OAuth2 Resource Server
- **Authentication**: Keycloak (OAuth2/OIDC)

## Prerequisites
- Java 25+ (for backend)
- Node.js 20+ (for frontend)
- Keycloak server running on http://localhost:8180
- Maven (for backend build)

## Keycloak Configuration

### Realm: `elearning-realm`

### Client: `react-client`
- Client Type: **Public**
- Valid Redirect URIs: `http://localhost:3000/*`
- Web Origins: `http://localhost:3000`
- Standard Flow: **Enabled**
- Direct Access Grants: **Enabled**

### Roles:
- `ROLE_ADMIN`
- `ROLE_STUDENT`

### Users:
1. **admin1**
   - Email: admin1@elearning.com
   - Password: admin123
   - Role: ROLE_ADMIN

2. **user1**
   - Email: user1@elearning.com
   - Password: user123
   - Role: ROLE_STUDENT


## API Endpoints

### Backend REST API

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/health` | Public | Health check |
| GET | `/api/courses` | STUDENT, ADMIN | List all courses |
| POST | `/api/courses` | ADMIN only | Add new course |
| GET | `/api/me` | Authenticated | Get current user info and roles |

## Security Features

### Backend Security Configuration
- JWT validation via Keycloak issuer URI
- Role extraction from `realm_access` and `resource_access` claims
- CORS configuration for frontend communication
- Stateless session management
- Method-level security with `@PreAuthorize`

### Frontend Security Implementation
- Automatic authentication on app load
- JWT token stored in Keycloak.js (in-memory)
- Bearer token sent with every API request
- Automatic token refresh every 60 seconds
- Protected routes based on authentication status
- Role-based UI component visibility

## Error Handling

| Status Code | Meaning | Frontend Action |
|-------------|---------|-----------------|
| 401 Unauthorized | Invalid or expired token | Attempt token refresh or redirect to login |
| 403 Forbidden | Insufficient permissions | Show error message |
| 500 Server Error | Backend error | Show error message |

## Screenshots

### Login Page
using Keycloak for authentication.
![Login Page](screens/login.png)

### User profile
Displaying user information and roles.
![User Profile](screens/profile.png)

### Course List
Accessible to both STUDENT and ADMIN roles.
![Course List](screens/courses.png)

### Admin Profile
with role administration.
![Admin Profile](screens/admin_profile.png)

### Course Management
Accessible only to ADMIN role.
![Course Management](screens/course_management.png)
