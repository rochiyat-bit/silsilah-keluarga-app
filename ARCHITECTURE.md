# Architecture Documentation

## System Architecture

This application follows a **Clean Architecture** pattern with clear separation of concerns.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT                               │
│                    (Next.js Frontend)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  Components  │  │   Hooks      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    MIDDLEWARE LAYER                          │
│            (Authentication & Authorization)                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER                               │
│                 (Next.js API Routes)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │     Auth     │  │   Members    │  │     Tree     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   VALIDATION LAYER                           │
│                    (Zod Schemas)                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   BUSINESS LOGIC                             │
│                   (Services Layer)                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ AuthService  │  │MemberService │  │ TreeService  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                         │
│                  (Sequelize Models)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │     User     │  │    Member    │  │ Relationship │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       DATABASE                               │
│                     (PostgreSQL)                             │
└─────────────────────────────────────────────────────────────┘
```

## Layer Responsibilities

### 1. Client Layer (Frontend)
**Location**: `src/app/`, `src/components/`

**Responsibilities**:
- User interface rendering
- User interactions
- Client-side state management
- Form handling
- API consumption

**Technologies**:
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- shadcn/ui
- Zustand (state management)

### 2. Middleware Layer
**Location**: `src/middleware.ts`

**Responsibilities**:
- Authentication verification
- Route protection
- JWT token validation
- Request header enrichment
- Redirect logic

### 3. API Layer
**Location**: `src/app/api/`

**Responsibilities**:
- HTTP request handling
- Response formatting
- Error handling
- Request routing
- Calling business logic

**Principles**:
- RESTful design
- Consistent response format
- HTTP status codes
- Error handling

### 4. Validation Layer
**Location**: `src/lib/validations/`

**Responsibilities**:
- Input validation
- Type checking
- Data sanitization
- Schema enforcement

**Technologies**:
- Zod

### 5. Business Logic Layer
**Location**: `src/lib/services/`

**Responsibilities**:
- Core business rules
- Complex operations
- Transaction management
- External service integration
- Logging

**Key Services**:
- `AuthService`: Authentication & authorization
- `MemberService`: Member management
- `RelationshipService`: Family relationships
- `InvitationService`: Family invitations

### 6. Data Access Layer
**Location**: `src/lib/db/models/`

**Responsibilities**:
- Database schema definition
- ORM configuration
- Model relationships
- Migrations
- Seeders

**Technologies**:
- Sequelize ORM
- PostgreSQL

### 7. Database Layer
**Technology**: PostgreSQL 14+

**Responsibilities**:
- Data persistence
- ACID transactions
- Data integrity
- Query optimization

## Data Flow

### Example: Create Member Flow

```
1. User fills form → Submit
                    ↓
2. Form validation (client-side)
                    ↓
3. POST /api/members
                    ↓
4. Middleware: Verify JWT, check permissions
                    ↓
5. API Route: Extract request data
                    ↓
6. Validation: Zod schema validation
                    ↓
7. Service: MemberService.createMember()
                    ↓
8. Model: Member.create()
                    ↓
9. Database: INSERT INTO Members
                    ↓
10. Response: Return created member
                    ↓
11. Client: Update UI, show success
```

## Security Architecture

### Authentication Flow

```
┌──────┐                                    ┌──────────┐
│ User │                                    │   API    │
└───┬──┘                                    └────┬─────┘
    │                                            │
    │  1. POST /api/auth/login                  │
    │  { email, password }                      │
    │────────────────────────────────────────► │
    │                                            │
    │                        2. Validate         │
    │                           credentials      │
    │                           (bcrypt)         │
    │                                            │
    │  3. Return tokens                          │
    │  { accessToken, refreshToken }             │
    │◄──────────────────────────────────────────│
    │                                            │
    │  4. Store in httpOnly cookies              │
    │                                            │
    │  5. Protected request                      │
    │  GET /api/members                          │
    │  Cookie: accessToken                       │
    │────────────────────────────────────────► │
    │                                            │
    │                        6. Verify JWT       │
    │                           (middleware)     │
    │                                            │
    │  7. Return data                            │
    │◄──────────────────────────────────────────│
    │                                            │
```

### Authorization Model

**Role Hierarchy**:
1. **Admin**: Full access to all family data
2. **Editor**: Can create, read, update members
3. **Viewer**: Read-only access

**Permission Matrix**:

| Action | Admin | Editor | Viewer |
|--------|-------|--------|--------|
| View members | ✓ | ✓ | ✓ |
| Create member | ✓ | ✓ | ✗ |
| Update member | ✓ | ✓ | ✗ |
| Delete member | ✓ | ✗ | ✗ |
| Manage users | ✓ | ✗ | ✗ |
| Change settings | ✓ | ✗ | ✗ |

## Database Design

### Entity Relationship Diagram

```
┌─────────────┐         ┌─────────────┐
│   Users     │         │  Families   │
│─────────────│         │─────────────│
│ id (PK)     │◄────┐   │ id (PK)     │
│ email       │     │   │ name        │
│ password    │     └──◄│ createdBy   │
│ role        │         │ settings    │
│ familyId(FK)│────────►│             │
└─────────────┘         └─────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────┐         ┌─────────────┐
│  Members    │         │Relationships│
│─────────────│         │─────────────│
│ id (PK)     │◄───┐    │ id (PK)     │
│ familyId(FK)│◄┐  └───◄│ memberId(FK)│
│ firstName   │ │   ┌──►│ related..   │
│ lastName    │ │   │   │ relationType│
│ gender      │ └───┘   │ marriageDate│
│ birthDate   │         └─────────────┘
│ ...         │
└─────────────┘
      │
      │ 1:N
      ▼
┌─────────────┐         ┌─────────────┐
│   Photos    │         │  Documents  │
│─────────────│         │─────────────│
│ id (PK)     │         │ id (PK)     │
│ memberId(FK)│         │ memberId(FK)│
│ url         │         │ type        │
│ isPrimary   │         │ url         │
└─────────────┘         └─────────────┘
```

### Key Relationships

1. **Users ↔ Families**: Many-to-One
   - Each user belongs to one family
   - Each family has multiple users

2. **Families ↔ Members**: One-to-Many
   - Each family has multiple members
   - Each member belongs to one family

3. **Members ↔ Relationships**: Self-referencing Many-to-Many
   - Members can have multiple relationships
   - Relationships connect two members

4. **Members ↔ Photos/Documents**: One-to-Many
   - Each member can have multiple photos/documents
   - Each photo/document belongs to one member

## Scalability Considerations

### Current Implementation
- **Database**: Single PostgreSQL instance
- **Application**: Stateless Next.js application
- **File Storage**: UploadThing cloud service

### Future Scaling Options

1. **Database Scaling**
   - Read replicas for read-heavy operations
   - Connection pooling (already configured)
   - Query optimization with proper indexing

2. **Application Scaling**
   - Horizontal scaling with load balancer
   - Containerization with Docker
   - Kubernetes for orchestration

3. **Caching Strategy**
   - Redis for session storage
   - API response caching
   - Client-side caching with React Query

4. **CDN Integration**
   - Static asset delivery
   - Image optimization
   - Edge caching

## Error Handling Strategy

### Error Types

1. **Operational Errors** (expected):
   - Invalid user input
   - Database connection failures
   - External API failures

2. **Programmer Errors** (bugs):
   - Null reference errors
   - Type errors
   - Logic errors

### Error Flow

```
Error Occurs
    │
    ▼
Caught by try-catch
    │
    ▼
Logged (Winston)
    │
    ▼
Formatted Response
    │
    ▼
Returned to Client
```

### Response Format

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "details": { ... }
  }
}
```

## Testing Strategy

### Test Pyramid

```
       ┌─────────┐
      │   E2E    │  ← Few, critical user flows
     ┌───────────┐
    │Integration │  ← API endpoints, database
   ┌──────────────┐
  │     Unit      │  ← Business logic, utilities
 └────────────────┘
```

### Coverage Targets
- **Unit Tests**: 80%+ coverage
- **Integration Tests**: All API endpoints
- **E2E Tests**: Critical user journeys

## Performance Optimizations

1. **Database**
   - Indexes on foreign keys
   - Query optimization
   - Connection pooling

2. **Frontend**
   - Server-side rendering
   - Code splitting
   - Image optimization
   - Lazy loading

3. **API**
   - Response pagination
   - Selective field loading
   - Caching headers

## Security Measures

1. **Input Validation**: All inputs validated with Zod
2. **SQL Injection**: Prevented by Sequelize parameterization
3. **XSS**: Input sanitization
4. **CSRF**: Token-based protection
5. **Rate Limiting**: Endpoint throttling
6. **Authentication**: JWT with secure cookies
7. **Password Storage**: Bcrypt with 12 rounds

## Monitoring & Logging

### Logging Levels
- **Error**: Application errors
- **Warn**: Warning conditions
- **Info**: Important events
- **Debug**: Detailed debugging

### Log Storage
- **Development**: Console + files
- **Production**: Files + external service (planned)

### Monitoring (Planned)
- Application performance monitoring (APM)
- Error tracking (Sentry)
- Analytics (Plausible/PostHog)
