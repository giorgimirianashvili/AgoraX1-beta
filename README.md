# Backend Rebuild To-Do List

## 🎯 Project: Political Discussion Platform Backend

### Phase 1: Initial Setup ⚙️

- [ ] Create new NestJS project
- [ ] Install all required dependencies
  - [ ] Prisma & PostgreSQL adapter
  - [ ] Passport & JWT
  - [ ] bcrypt for password hashing
  - [ ] class-validator & class-transformer
  - [ ] @nestjs/config
- [ ] Set up `.env` file with DATABASE_URL and JWT_SECRET
- [ ] Configure `.gitignore` to exclude `.env` and `node_modules`

### Phase 2: Database Setup 🗄️

- [ ] Initialize Prisma (`npx prisma init`)
- [ ] Design database schema in `schema.prisma`
  - [ ] User model (id, email, password, name, surname, phone, description, image)
  - [ ] Post model (for political discussions)
  - [ ] Comment model
  - [ ] Like/Vote model
  - [ ] Relationships between models
- [ ] Run `npx prisma generate`
- [ ] Run `npx prisma db push` or migrations
- [ ] Test database connection

### Phase 3: Core Services 🔧

- [ ] Create PrismaService
  - [ ] Set up with @prisma/adapter-pg
  - [ ] Implement OnModuleInit and OnModuleDestroy
  - [ ] Add connection logging
- [ ] Create PrismaModule and export PrismaService
- [ ] Test PrismaService connection

### Phase 4: Authentication Module 🔐

- [ ] **Registration** ✅ (Already completed)
  - [ ] Create DTO for registration
  - [ ] Hash passwords with bcrypt
  - [ ] Validate unique email
  - [ ] Return JWT token
- [ ] **Login**
  - [ ] Create login DTO
  - [ ] Validate credentials
  - [ ] Return JWT token
- [ ] **JWT Strategy**
  - [ ] Configure passport-jwt
  - [ ] Create JWT strategy
  - [ ] Validate token and extract user
- [ ] **Auth Guard**
  - [ ] Create JWT auth guard
  - [ ] Test protected routes
- [ ] **Cookie Verification** ✅ (Already completed)
  - [ ] Verify JWT from cookies/headers
  - [ ] Return user data

### Phase 5: User Module 👤

- [ ] Get user profile (by ID)
- [ ] Update user profile
- [ ] Upload/update profile image
- [ ] Get current user info
- [ ] Search users (for @mentions)

### Phase 6: Posts Module 📝

- [ ] Create post
- [ ] Get all posts (feed)
- [ ] Get post by ID
- [ ] Update post (own posts only)
- [ ] Delete post (own posts only)
- [ ] Get posts by user
- [ ] Pagination for feed

### Phase 7: Comments Module 💬

- [ ] Add comment to post
- [ ] Get comments for post
- [ ] Update comment (own comments only)
- [ ] Delete comment (own comments only)
- [ ] Nested replies (optional)

### Phase 8: Engagement Features 👍

- [ ] Like/Unlike posts
- [ ] Vote system (upvote/downvote)
- [ ] Get like count
- [ ] Check if user liked post

### Phase 9: Main Configuration 🔩

- [ ] Configure CORS in `main.ts`
  - [ ] Allow frontend origin (localhost:3001)
  - [ ] Enable credentials
- [ ] Set up global validation pipe
- [ ] Configure global prefix (`/api`)
- [ ] Add request logging middleware
- [ ] Set up error handling

### Phase 10: File Upload 📤

- [ ] Set up multer or file upload library
- [ ] Create image upload endpoint
- [ ] Validate file types (images only)
- [ ] Resize/optimize images
- [ ] Store files (local or cloud storage)
- [ ] Return file URLs

### Phase 11: Testing & Debug 🧪

- [ ] Test registration endpoint
- [ ] Test login endpoint
- [ ] Test protected routes with JWT
- [ ] Test CRUD operations for posts
- [ ] Test CRUD operations for comments
- [ ] Test file upload
- [ ] Check all error handling

### Phase 12: Additional Features (Nice to Have) ⭐

- [ ] Password reset via email
- [ ] Email verification
- [ ] Rate limiting (prevent spam)
- [ ] Content moderation flags
- [ ] Report system
- [ ] Block/mute users
- [ ] Trending posts algorithm
- [ ] Search functionality
- [ ] Notifications system

### Phase 13: Deployment Prep 🚀

- [ ] Set up environment variables for production
- [ ] Configure database for production
- [ ] Set up logging service
- [ ] Add health check endpoint
- [ ] Configure HTTPS
- [ ] Set up monitoring/analytics
- [ ] Write API documentation

---

## 📋 Priority Order

**Must Have (Week 1):**

1. ✅ Registration
2. ✅ Cookie verification
3. Login
4. JWT Auth Guard
5. Create posts
6. Get feed

**Should Have (Week 2):** 7. Comments 8. Likes/Votes 9. User profiles 10. File upload

**Nice to Have (Week 3+):** 11. Search 12. Notifications 13. Moderation tools

---

## 🎯 Current Status

- ✅ Registration complete
- ✅ Cookie verification complete
- 🔄 Rebuilding from scratch
- 📁 Frontend mostly complete

---

## 📝 Notes

- Remember to test each endpoint with Postman/Insomnia as you build
- Keep database schema flexible for future features
- Focus on getting MVP working before adding advanced features
- Document any environment variables needed
