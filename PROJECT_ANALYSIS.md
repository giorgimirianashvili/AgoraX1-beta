# Project Analysis: `agorax_v1` (NestJS Backend)

This document provides an overview and analysis of the `agorax_v1` NestJS backend project, based on its file structure and `package.json` dependencies.

## 1. Project Overview

`agorax_v1` appears to be a backend application built with the [NestJS framework](https://nestjs.com/), leveraging TypeScript for its codebase. It follows a modular architecture, with distinct modules for different features like authentication, blogging, comments, user management, and more. The project uses PostgreSQL as its database and Prisma as its Object-Relational Mapper (ORM) for database interactions. It also incorporates JWT-based authentication and custom encryption services.

## 2. Key Technologies

*   **Framework:** NestJS (TypeScript)
*   **Language:** TypeScript
*   **Database:** PostgreSQL (`pg` driver)
*   **ORM:** Prisma (`@prisma/client`, `@prisma/adapter-pg`)
*   **Authentication:** JWT (`@nestjs/jwt`, `passport-jwt`), Passport.js (`@nestjs/passport`, `passport`), Bcrypt (`bcrypt` for password hashing).
*   **Validation:** Class-validator (`class-validator`)
*   **HTTP Client:** Axios (`axios`)
*   **Cryptography/Encryption:** Node-Forge (`node-forge`) - used in custom services.
*   **Reactive Programming:** RxJS (`rxjs`)
*   **Testing:** Jest (`jest`, `ts-jest`, `@nestjs/testing`), Supertest (`supertest` for E2E tests).
*   **Linting/Formatting:** ESLint (`eslint`, `typescript-eslint`), Prettier (`prettier`).

## 3. Directory Structure

The project follows a conventional NestJS structure, with a clear separation of concerns:

*   `/` (Project Root)
    *   `src/`: Contains the main application logic, organized into feature modules.
        *   `main.ts`: The application's entry point.
        *   `app.module.ts`, `app.controller.ts`, `app.service.ts`: Core application setup.
        *   `auth/`, `blog/`, `comment/`, `del/`, `dislike/`, `jwtverifier/`, `like/`, `reg/`, `repost/`, `users/`: Each of these directories represents a NestJS feature module.
            *   Each module typically contains its own `*.controller.ts`, `*.service.ts`, `*.module.ts`, `dto/` (Data Transfer Objects), and `entities/` (Prisma models).
    *   `prisma/`: Dedicated directory for Prisma-related files.
        *   `schema.prisma`: Defines the database schema, models, and data source.
        *   `migrations/`: Stores database migration files managed by Prisma Migrate.
        *   `prisma.service.ts`: A NestJS service wrapper for the Prisma client, allowing its injection into other services.
    *   `services/`: A collection of custom, potentially application-wide utility services.
        *   `buffercombinator.service.ts`: Likely handles combining data buffers.
        *   `encryptor.service.ts`, `encryptor0.service.ts`, `universalEncryptor/`: Services related to encryption and key management, potentially using `node-forge`.
        *   `imageconvert.service.ts`: Suggests image processing or conversion functionality.
        *   `indexer.service.ts`: Could be for indexing data or search functionality.
        *   `keywriter.service.ts`: Related to writing or managing encryption keys.
        *   `nullchecker.service.ts`: A utility for checking null/undefined values.
        *   `requestExtractor.service.ts`: Likely for extracting specific data from incoming requests.
    *   `test/`: Contains end-to-end (E2E) test files and Jest configuration for them.
    *   `node_modules/`: Installed third-party packages.
    *   `package.json`, `package-lock.json`: Project metadata and dependency management.
    *   `tsconfig.json`: TypeScript compiler configuration.
    *   `.eslintrc.js`, `.prettierrc`: Linting and formatting configurations.

## 4. Scripts

The `package.json` defines several useful scripts for development, building, testing, and formatting:

*   `npm run build`: Compiles the TypeScript code into JavaScript.
*   `npm run format`: Formats code using Prettier.
*   `npm start`: Starts the application (likely a compiled version).
*   `npm run start:dev`: Starts the application in watch mode, automatically reloading on code changes. Ideal for development.
*   `npm run start:debug`: Starts the application in debug mode with watching.
*   `npm run start:prod`: Runs the production-ready compiled application.
*   `npm run lint`: Lints the codebase and fixes issues where possible.
*   `npm test`: Runs all unit tests.
*   `npm run test:watch`: Runs unit tests in watch mode.
*   `npm run test:cov`: Runs unit tests and generates a code coverage report.
*   `npm run test:debug`: Runs unit tests in debug mode.
*   `npm run test:e2e`: Runs end-to-end tests.

## 5. Main Modules (High-Level Responsibilities)

*   **`AuthModule`**: Handles user authentication (login, registration), JWT token generation, and potentially token validation. Uses `bcrypt` for password hashing and `passport-jwt` for JWT strategy.
*   **`BlogModule`**: Manages blog-related functionalities, e.g., creating, reading, updating, and deleting blog posts.
*   **`CommentModule`**: Manages comments on blog posts or other entities.
*   **`DelModule`**: The name `del` is quite generic; this module might be responsible for generic deletion operations or soft-deletes across various entities, or it could be specific to a certain "del" entity. Further inspection of its `*.controller.ts` and `*.service.ts` would clarify.
*   **`DislikeModule`**: Manages "dislike" actions on content (e.g., blog posts, comments).
*   **`JwtverifierModule`**: Likely a module dedicated to verifying JWT tokens, possibly as a global guard or a shared utility for other modules.
*   **`LikeModule`**: Manages "like" actions on content.
*   **`RegModule`**: Possibly handles user registration flows or other "registration"-related entities.
*   **`RepostModule`**: Manages "repost" or sharing functionalities for content.
*   **`UsersModule`**: Manages user-related operations, such as fetching user profiles, updating user information, etc.

## 6. Custom Services

The `services/` directory indicates a layer of reusable utilities:

*   **Encryption Services (`encryptor.service.ts`, `encryptor0.service.ts`, `universalEncryptor/universalEncryptor.service.ts`, `universalEncryptor/universalEncryptor1.service.ts`, `keywriter.service.ts`, `universalEncryptor/key.dto.ts`):** There are multiple files related to encryption. This suggests a robust, possibly multi-layered or evolving, approach to data encryption and secure key handling using `node-forge`. `key.dto.ts` in `universalEncryptor` indicates that key-related data is structured using DTOs.
*   **`BufferCombinatorService`**: Suggests handling and combining binary data, possibly related to file uploads or image processing.
*   **`ImageConvertService`**: Implies functionality for converting or manipulating images.
*   **`IndexerService`**: Could be for creating search indexes or facilitating data lookup.
*   **`NullCheckerService`**: A utility service to ensure data integrity by checking for null/undefined values, potentially used in validation pipelines.
*   **`RequestExtractorService`**: A generic service to extract specific parts or parameters from HTTP requests, promoting cleaner controller logic.

## 7. Database Setup (Prisma & PostgreSQL)

The project uses **Prisma** as its ORM, connected to a **PostgreSQL** database.

*   **`prisma/schema.prisma`**: This is the central file for defining your database schema. It will contain `model` definitions that map to database tables, `enum` types, and relationships between models. It also specifies the `datasource` (PostgreSQL) and the `generator` for the Prisma Client.
*   **`prisma/migrations/`**: This directory holds all generated migration files. Each subdirectory within `migrations` (e.g., `20251227185355_ksdkf`) contains an `migration.sql` file which outlines the SQL commands to apply schema changes. Prisma Migrate is used to manage these.
*   **`prisma/prisma.service.ts`**: This custom service likely instantiates the Prisma Client and makes it available as a provider across the NestJS application, ensuring proper lifecycle management (e.g., connecting on application bootstrap and disconnecting on shutdown).

To understand the database structure, reviewing `prisma/schema.prisma` is crucial.

## 8. Authentication and Authorization

The project utilizes `passport-jwt` for authentication, meaning:

*   Users likely authenticate by sending credentials (e.g., username/password) to an `/auth/login` endpoint.
*   Upon successful login, a JSON Web Token (JWT) is issued to the client.
*   This JWT must be included in subsequent requests (e.g., in the `Authorization: Bearer <token> `header) to access protected resources.
*   `JwtverifierModule` probably contains the logic for validating these incoming JWTs, ensuring they are valid, unexpired, and correctly signed.
*   `bcrypt` is used for securely hashing and comparing user passwords, preventing plaintext storage.

## Conclusion

This NestJS backend is a feature-rich application with a clear architecture, utilizing modern tools like NestJS, Prisma, and JWT for a robust and scalable solution. The presence of custom encryption and image processing services suggests specific domain requirements beyond standard CRUD operations.

To get started, you would typically:
1.  Ensure PostgreSQL is running.
2.  Configure your database connection string in an `.env` file (e.g., `DATABASE_URL="postgresql://user:password@host:port/database"`).
3.  Run `npm install` to install dependencies.
4.  Run `npx prisma migrate dev` to apply pending database migrations.
5.  Start the application with `npm run start:dev` for development.

I hope this detailed analysis helps you get back up to speed with your project! Let me know if you'd like me to dive deeper into any specific file or concept.

---

## 9. HTTP Headers Used

> Note: This project does **not** use HTTP cookies (`Set-Cookie` / `Cookie`). Authentication tokens are passed via **custom request/response headers** instead.

### Request Headers (incoming)

| Header Name    | Used In                                   | Description                                                                 |
|----------------|-------------------------------------------|-----------------------------------------------------------------------------|
| `access-token` | `POST /auth/authenticate` (AuthController) | JWT or access token sent by the client to authenticate a request.           |

### Response Headers (outgoing)

| Header Name                   | Used In                        | Description                                                                                           |
|-------------------------------|--------------------------------|-------------------------------------------------------------------------------------------------------|
| `identifier`                  | `POST /reg` (RegController)    | RSA-encrypted user identifier (hash) returned to the client after successful registration.            |
| `Access-Control-Expose-Headers` | `POST /reg` (RegController)  | Set to `"identifier"` so that browsers can read the custom `identifier` header in cross-origin requests. |

---

## 10. All DTOs

### Module DTOs (`src/`)

#### `src/auth/dto/`
- **`CreateAuthDto`**
  - `email: string` *(required, @IsString)*
  - `password: string` *(required, @IsString)*
  - `token: string` *(optional, @IsString)*
- **`UpdateAuthDto`** — extends `PartialType(CreateAuthDto)` (all fields optional)

#### `src/reg/dto/`
- **`CreateRegDto`**
  - `name: string` *(required, @IsString)*
  - `surname: string` *(required, @IsString)*
  - `dob: string` *(required, @IsString — date of birth)*
  - `email: string` *(required, @IsString)*
  - `password: string` *(required, @IsString)*
- **`UpdateRegDto`** — extends `PartialType(CreateRegDto)` (all fields optional)
- **`API0`** *(response shape)*
  - `message: API0ENUM`
  - `error: string | null`
  - `data: string | null`
- **`API0ENUM`** *(enum)*
  - `all_ok = 'ALL OK'`
  - `err = 'ERROR'`

#### `src/blog/dto/`
- **`CreateBlogDto`** — empty (not yet implemented)
- **`UpdateBlogDto`** — extends `PartialType(CreateBlogDto)`

#### `src/comment/dto/`
- **`CreateCommentDto`** — empty (not yet implemented)
- **`UpdateCommentDto`** — extends `PartialType(CreateCommentDto)`

#### `src/del/dto/`
- **`CreateDelDto`** — empty (not yet implemented)
- **`UpdateDelDto`** — extends `PartialType(CreateDelDto)`

#### `src/dislike/dto/`
- **`CreateDislikeDto`** — empty (not yet implemented)
- **`UpdateDislikeDto`** — extends `PartialType(CreateDislikeDto)`

#### `src/like/dto/`
- **`CreateLikeDto`** — empty (not yet implemented)
- **`UpdateLikeDto`** — extends `PartialType(CreateLikeDto)`

#### `src/repost/dto/`
- **`CreateRepostDto`** — empty (not yet implemented)
- **`UpdateRepostDto`** — extends `PartialType(CreateRepostDto)`

---

### Global DTO (`global-dto/`)

- **`API0`** *(shared response shape — mirrors `src/reg/dto/api0.dto.ts`)*
  - `message: API0ENUM`
  - `error: string | null`
  - `data: string | null`
- **`API0ENUM`** *(enum)*
  - `all_ok = 'ALL OK'`
  - `err = 'ERROR'`

---

### Service DTOs (`services/dtos/`)

- **`fetchUserDTO`** (`services/dtos/fetchUser.dto.ts`)
  - `username: string`
  - `email: string`
  - `name: string`

- **`KeysDTO`** (`services/dtos/keysdto.dto.ts`) — represents encryption key metadata
  - `id: string`
  - `hash: string`
  - `key: Buffer`
  - `iv: Buffer`
  - `authTag0: Buffer`
  - `authTag1–authTag10: Buffer | null`

- **`User0DTO`** (`services/dtos/user0.dto.ts`)
  - `id: string`
  - `username: string`
  - `name: string`
  - `surname: string`
  - `email: string`

---

### Universal Encryptor DTO (`services/universalEncryptor/`)

- **`Key`** *(interface)* (`services/universalEncryptor/key.dto.ts`)
  - `key: string`
  - `value: any`
