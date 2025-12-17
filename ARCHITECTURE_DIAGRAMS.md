# Architecture & Flow Diagrams

## System Architecture

```
╔══════════════════════════════════════════════════════════════════════════╗
║                            E-LEARNING PLATFORM                           ║
║                     OAuth2/OIDC Security Architecture                    ║
╚══════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────┐
│                              USER LAYER                                 │
├─────────────────────────────────────────────────────────────────────────┤
│     Admin User (admin1)                 Student User (user1)            │
│     - ROLE_ADMIN                         - ROLE_STUDENT                 │
│     - Full Access                        - Read-Only Access             │
└─────────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ Web Browser
                                  │
┌─────────────────────────────────▼───────────────────────────────────────┐
│                         FRONTEND LAYER                                  │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │          React SPA (Next.js) - Port 3000                          │ │
│  │  ┌─────────────────────────────────────────────────────────────┐ │ │
│  │  │  • Header Component          • CoursesList Component        │ │ │
│  │  │  • UserProfile Component     • CourseManagement (Admin)     │ │ │
│  │  └─────────────────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────────────────┐ │ │
│  │  │            AuthContext (keycloak-js)                        │ │ │
│  │  │  • Token Management    • User State                         │ │ │
│  │  │  • Auto Refresh        • Role Checking                      │ │ │
│  │  └─────────────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                    │                              │
        ┌───────────┘                              └───────────┐
        │ OIDC Auth                                            │ REST API
        │ (Redirect)                                           │ + JWT
        │                                                      │
┌───────▼──────────┐                                 ┌─────────▼──────────┐
│  IDENTITY LAYER  │                                 │   BACKEND LAYER    │
│ ┌──────────────┐ │                                 │ ┌────────────────┐ │
│ │  Keycloak    │ │                                 │ │  Spring Boot   │ │
│ │  Port 8180   │ │◄────────────────────────────────┤ │   Port 8080    │ │
│ │              │ │  JWT Validation (JWKS)          │ │                │ │
│ └──────────────┘ │                                 │ └────────────────┘ │
│                  │                                 │                    │
│ • Authenticate   │                                 │ • REST Controllers │
│ • Issue Tokens   │                                 │ • Security Config  │
│ • Manage Users   │                                 │ • Role Validation  │
│ • Manage Roles   │                                 │ • CORS Handler     │
└──────────────────┘                                 └────────────────────┘
```

## Authentication Flow (Login)

```
┌──────┐                ┌──────────┐              ┌──────────┐            ┌─────────┐
│ User │                │  React   │              │ Keycloak │            │ Backend │
└───┬──┘                └────┬─────┘              └────┬─────┘            └────┬────┘
    │                        │                         │                       │
    │  1. Access Website     │                         │                       │
    ├───────────────────────►│                         │                       │
    │                        │                         │                       │
    │                        │  2. Check Authentication│                       │
    │                        │    (Not authenticated)  │                       │
    │                        │                         │                       │
    │                        │  3. Redirect to Login   │                       │
    │                        ├────────────────────────►│                       │
    │                        │    with PKCE challenge  │                       │
    │                        │                         │                       │
    │  4. Show Login Form    │                         │                       │
    │◄───────────────────────┼─────────────────────────┤                       │
    │                        │                         │                       │
    │  5. Enter Credentials  │                         │                       │
    ├────────────────────────┼────────────────────────►│                       │
    │    (admin1/admin123)   │                         │                       │
    │                        │                         │                       │
    │                        │                         │  6. Validate User     │
    │                        │                         │     & Check Roles     │
    │                        │                         │                       │
    │                        │  7. Authorization Code  │                       │
    │                        │◄────────────────────────┤                       │
    │                        │                         │                       │
    │                        │  8. Exchange Code       │                       │
    │                        │    for Tokens           │                       │
    │                        ├────────────────────────►│                       │
    │                        │                         │                       │
    │                        │  9. JWT Tokens          │                       │
    │                        │◄────────────────────────┤                       │
    │                        │    (Access + Refresh)   │                       │
    │                        │                         │                       │
    │                        │  10. Store Tokens       │                       │
    │                        │      (In-Memory)        │                       │
    │                        │                         │                       │
    │  11. Show Dashboard    │                         │                       │
    │◄───────────────────────┤                         │                       │
    │                        │                         │                       │
    │                        │  12. GET /api/me        │                       │
    │                        │    + Bearer Token       │                       │
    │                        ├─────────────────────────┼──────────────────────►│
    │                        │                         │                       │
    │                        │                         │  13. Validate JWT     │
    │                        │                         │◄──────────────────────┤
    │                        │                         │                       │
    │                        │                         │  14. Extract Roles    │
    │                        │                         │      from Token       │
    │                        │                         │                       │
    │                        │  15. User Info + Roles  │                       │
    │                        │◄────────────────────────┼───────────────────────┤
    │                        │                         │                       │
    │  16. Display Profile   │                         │                       │
    │◄───────────────────────┤                         │                       │
    │    with Role Badge     │                         │                       │
    │                        │                         │                       │
```

## API Request Flow (Authorized)

```
┌──────────┐                                      ┌─────────┐               ┌──────────┐
│  React   │                                      │ Backend │               │ Keycloak │
└────┬─────┘                                      └────┬────┘               └────┬─────┘
     │                                                 │                          │
     │  1. GET /api/courses                            │                          │
     │    Authorization: Bearer eyJhbGc...             │                          │
     ├────────────────────────────────────────────────►│                          │
     │                                                 │                          │
     │                                                 │  2. Extract JWT          │
     │                                                 │     from Header          │
     │                                                 │                          │
     │                                                 │  3. Get Public Keys      │
     │                                                 │     (JWKS - Cached)      │
     │                                                 ├─────────────────────────►│
     │                                                 │                          │
     │                                                 │  4. Public Keys          │
     │                                                 │◄─────────────────────────┤
     │                                                 │                          │
     │                                                 │  5. Verify JWT Signature │
     │                                                 │      Valid             │
     │                                                 │                          │
     │                                                 │  6. Check Token          │
     │                                                 │     Expiration           │
     │                                                 │      Not Expired       │
     │                                                 │                          │
     │                                                 │  7. Extract Roles        │
     │                                                 │     from realm_access    │
     │                                                 │                          │
     │                                                 │  8. Check @PreAuthorize  │
     │                                                 │     hasRole('STUDENT')   │
     │                                                 │      Authorized        │
     │                                                 │                          │
     │                                                 │  9. Execute Controller   │
     │                                                 │     Method               │
     │                                                 │                          │
     │  10. Course List (JSON)                         │                          │
     │◄────────────────────────────────────────────────┤                          │
     │                                                 │                          │
     │  11. Render Courses                             │                          │
     │      in UI                                      │                          │
     │                                                 │                          │
```

## Authorization Failure Flow (403 Forbidden)

```
┌──────────┐                                      ┌─────────┐
│  React   │                                      │ Backend │
│(Student) │                                      └────┬────┘
└────┬─────┘                                           │
     │  1. POST /api/courses                           │
     │    Authorization: Bearer <student_token>        │
     ├────────────────────────────────────────────────►│
     │    Body: {title:"...", description:"..."}       │
     │                                                 │
     │                                                 │  2. Validate JWT 
     │                                                 │                  
     │                                                 │  3. Extract Roles
     │                                                 │     [ROLE_STUDENT]
     │                                                 │
     │                                                 │  4. Check @PreAuthorize
     │                                                 │     hasRole('ADMIN')
     │                                                 │      NOT Authorized
     │                                                 │
     │  5. 403 Forbidden                               │
     │◄────────────────────────────────────────────────┤
     │    {                                            │
     │      "error": "Forbidden",                      │
     │      "message": "Access Denied"                 │
     │    }                                            │
     │                                                 │
     │  6. Display Error Message                       │
     │     "You do not have permission..."             │
     │                                                 │
```

## Token Refresh Flow

```
┌──────────┐                                      ┌──────────┐
│  React   │                                      │ Keycloak │
└────┬─────┘                                      └────┬─────┘
     │                                                 │
     │  Timer: Check every 60 seconds                  │
     │                                                 │
     │  1. Check Token Expiration                      │
     │     Token expires in 70 seconds                 │
     │                                                 │
     │  2. Request Token Refresh                       │
     │     refresh_token: <refresh_token>              │
     ├────────────────────────────────────────────────►│
     │                                                 │
     │                                                 │  3. Validate
     │                                                 │     Refresh Token
     │                                                 │      Valid
     │                                                 │
     │  4. New Access Token + Refresh Token            │
     │◄────────────────────────────────────────────────┤
     │                                                 │
     │  5. Update Stored Tokens                        │
     │     keycloak.token = new_access_token           │
     │                                                 │
     │  Continue making API calls with new token       │
     │                                                 │
```

## Role-Based Access Matrix

```
╔══════════════════════════════════════════════════════════════════════╗
║                     ENDPOINT ACCESS MATRIX                           ║
╠══════════════╦═══════════════╦═══════════════╦═══════════════════════╣
║   Endpoint   ║     Admin     ║    Student    ║    Unauthenticated    ║
╠══════════════╬═══════════════╬═══════════════╬═══════════════════════╣
║ GET          ║               ║               ║                       ║
║ /api/health  ║     200 OK    ║     200 OK    ║        200 OK         ║
╠══════════════╬═══════════════╬═══════════════╬═══════════════════════╣
║ GET          ║               ║               ║                       ║
║ /api/courses ║      200 OK   ║     200 OK    ║    401 Unauthorized   ║
╠══════════════╬═══════════════╬═══════════════╬═══════════════════════╣
║ POST         ║               ║               ║                       ║
║ /api/courses ║     200 OK    ║ 403 Forbidden ║   401 Unauthorized    ║
╠══════════════╬═══════════════╬═══════════════╬═══════════════════════╣
║ GET          ║               ║               ║                       ║
║ /api/me      ║      200 OK   ║     200 OK    ║    401 Unauthorized   ║
╚══════════════╩═══════════════╩═══════════════╩═══════════════════════╝
```