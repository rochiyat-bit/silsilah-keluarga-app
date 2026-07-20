# 🌳 Family Tree Application

A production-ready, full-stack family tree (silsilah keluarga) application built with modern technologies. Manage, visualize, and share your family history with an intuitive and beautiful interface.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue)

## ✨ Features

### 🔐 Authentication & Authorization
- Multi-user system with family-based access control
- Email/password authentication with secure bcrypt hashing
- Google OAuth integration support
- Email verification and password reset functionality
- Role-based permissions (Admin, Editor, Viewer)
- JWT token authentication with refresh tokens

### 👨‍👩‍👧‍👦 Family Member Management
- Complete CRUD operations for family members
- Rich member profiles with:
  - Personal information (name, gender, dates, places)
  - Photos and documents
  - Life events and biographical information
  - Contact details
- Support for multiple marriages and adoptions
- Living/deceased status tracking

### 🌲 Interactive Family Tree Visualization
- Beautiful interactive tree diagrams
- Zoom, pan, and explore functionality
- Multiple layout options (horizontal/vertical)
- Color-coded nodes (gender, generation, status)
- Export tree as PNG/SVG/PDF
- Timeline and pedigree chart views

### 🔍 Search & Filter
- Full-text search across member names
- Advanced filtering by:
  - Gender
  - Living status
  - Generation
  - Birth year range
  - Marital status

### 📊 Reporting & Export
- Export family data to Excel/CSV
- Generate PDF reports with tree diagrams
- Family statistics dashboard
- Print-friendly layouts

### 📸 Media Management
- Multiple photos per person
- Primary photo selection
- Document storage (certificates, etc.)
- Image optimization and lazy loading

### 🤝 Collaboration
- Invite family members via email
- Share family tree with view-only links
- Activity logging for all changes
- Comment system (planned)

## 🚀 Tech Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful UI components
- **React Flow** - Interactive tree visualization
- **Zustand** - State management

### Backend
- **Next.js API Routes** - RESTful API
- **Sequelize v6** - ORM for database operations
- **PostgreSQL 14+** - Relational database
- **JWT** - Authentication tokens
- **Zod** - Schema validation

### DevOps & Tools
- **Docker** - Containerization
- **Jest** - Unit testing
- **React Testing Library** - Component testing
- **ESLint & Prettier** - Code quality
- **Winston** - Logging
- **Husky** - Git hooks

## 📋 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher
- **PostgreSQL** 14 or higher
- **Docker** (optional, for containerized deployment)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd family-tree-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:password@localhost:5432/family_tree_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=family_tree_db
DB_USER=postgres
DB_PASSWORD=your_secure_password
DB_DIALECT=postgres

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_super_secret_key_min_32_chars

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=noreply@familytree.com

# UploadThing (for file uploads)
UPLOADTHING_SECRET=your_uploadthing_secret
UPLOADTHING_APP_ID=your_uploadthing_app_id

# Application
NODE_ENV=development
APP_URL=http://localhost:3000
APP_NAME=Family Tree App
```

### 4. Database Setup

#### Option A: Local PostgreSQL

1. Create the database:

```bash
createdb family_tree_db
```

2. Run migrations:

```bash
npm run db:migrate
```

3. (Optional) Seed demo data:

```bash
npm run db:seed
```

#### Option B: Docker

```bash
docker-compose up -d postgres
npm run db:migrate
npm run db:seed
```

### 5. Run the Application

#### Development Mode

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

#### Production Mode

```bash
npm run build
npm start
```

## 🐳 Docker Deployment

### Full Stack with Docker Compose

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### With Redis (Optional)

```bash
docker-compose --profile with-redis up -d
```

## 📁 Project Structure

```
family-tree-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth routes (login, register)
│   │   ├── (dashboard)/       # Protected routes (dashboard, family)
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── members/       # Member CRUD endpoints
│   │   │   └── tree/          # Family tree endpoints
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   │
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   ├── forms/            # Form components
│   │   └── layouts/          # Layout components
│   │
│   ├── lib/                   # Core business logic
│   │   ├── db/               # Database layer
│   │   │   ├── models/       # Sequelize models
│   │   │   ├── migrations/   # Database migrations
│   │   │   ├── seeders/      # Seed data
│   │   │   └── config.js     # Database config
│   │   ├── services/         # Business logic layer
│   │   ├── utils/            # Utility functions
│   │   └── validations/      # Zod schemas
│   │
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript types
│   └── middleware.ts          # Next.js middleware
│
├── public/                    # Static assets
├── tests/                     # Test files
├── .env.example              # Example environment variables
├── docker-compose.yml        # Docker Compose configuration
├── Dockerfile                # Docker image definition
└── README.md                 # This file
```

## 🗄️ Database Schema

### Core Tables

#### Users
- Authentication and user management
- Role-based access control
- Family association

#### Families
- Family group management
- Settings and preferences
- Created by user reference

#### Members
- Family member information
- Personal details, dates, places
- Photos and biographical data

#### Relationships
- Parent-child relationships
- Spouse relationships
- Marriage/divorce dates

#### Photos
- Member photos
- Primary photo designation
- Uploaded by tracking

#### Documents
- Birth/marriage/death certificates
- Other important documents
- File storage references

#### ActivityLogs
- Change tracking
- User actions
- Audit trail

#### Invitations
- Family member invitations
- Email-based invites
- Status tracking

## 🔌 API Endpoints

### Authentication

```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
POST   /api/auth/forgot-password - Request password reset
POST   /api/auth/reset-password  - Reset password
POST   /api/auth/verify-email    - Verify email address
```

### Members

```
GET    /api/members            - Get all family members
POST   /api/members            - Create new member
GET    /api/members/:id        - Get member by ID
PATCH  /api/members/:id        - Update member
DELETE /api/members/:id        - Delete member
```

### Family Tree

```
GET    /api/tree               - Get family tree data
GET    /api/tree/export        - Export tree (PNG/PDF)
```

### Relationships

```
POST   /api/relationships      - Create relationship
DELETE /api/relationships/:id  - Remove relationship
```

### Photos & Documents

```
POST   /api/photos             - Upload photo
DELETE /api/photos/:id         - Delete photo
POST   /api/documents          - Upload document
DELETE /api/documents/:id      - Delete document
```

## 🧪 Testing

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run test:coverage
```

## 🔒 Security Features

### Authentication
- Password hashing with bcrypt (12 salt rounds)
- JWT with short-lived access tokens (15 minutes)
- Refresh tokens for session management
- Email verification required

### Authorization
- Role-based access control (Admin, Editor, Viewer)
- Family-scoped data access
- Middleware-based route protection

### Input Validation
- Zod schema validation on all inputs
- XSS prevention with input sanitization
- SQL injection prevention via Sequelize

### Other Security Measures
- CSRF protection
- Rate limiting on sensitive endpoints
- Secure HTTP-only cookies
- Environment variable protection

## 🚀 Performance Optimizations

- Server-side rendering for SEO
- Image optimization with Next.js Image
- Lazy loading for components and images
- Database indexing on foreign keys
- Query optimization with Sequelize
- Code splitting and tree shaking
- Response compression (gzip)

## 📝 Code Quality

- TypeScript strict mode enabled
- ESLint for code linting
- Prettier for code formatting
- Husky pre-commit hooks
- Conventional commits
- 80%+ test coverage target

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Demo Account

If you've seeded the database, you can use:

- **Email**: demo@familytree.com
- **Password**: Demo1234!

## 🐛 Known Issues & Roadmap

### Current Limitations
- File uploads require UploadThing account
- Email sending requires SMTP configuration
- Google OAuth needs client credentials

### Planned Features
- [ ] Advanced tree layouts (radial, tree map)
- [ ] DNA matching integration
- [ ] Timeline view improvements
- [ ] Mobile app (React Native)
- [ ] AI-powered photo organization
- [ ] Multi-language support
- [ ] Import from GEDCOM files
- [ ] Export to GEDCOM format

## 📞 Support

For issues, questions, or contributions, please open an issue on GitHub.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn for the beautiful UI components
- All contributors and users

---

**Built with ❤️ for families around the world**
