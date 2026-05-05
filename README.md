# 🚀 Prisma CRUD Application with PostgreSQL - Complete Setup Guide

A complete, production-ready CRUD (Create, Read, Update, Delete) application using **Prisma ORM** and **PostgreSQL**. This guide covers everything from initial setup to database operations.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Complete Step-by-Step Setup](#complete-step-by-step-setup)
3. [Project Structure](#project-structure)
4. [File-by-File Code Reference](#file-by-file-code-reference)
5. [Database Schema](#database-schema)
6. [All Available Commands](#all-available-commands)
7. [CRUD Operations Reference](#crud-operations-reference)
8. [Usage Examples](#usage-examples)
9. [Troubleshooting](#troubleshooting)
10. [Additional Resources](#additional-resources)

---

## 📦 Prerequisites

Before starting, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)
- **A terminal/command prompt**
- **A code editor** (VS Code recommended)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check PostgreSQL version
psql --version
```

---

## 🛠️ Complete Step-by-Step Setup

### Step 1: Install PostgreSQL Locally

#### **macOS (using Homebrew)**
```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install PostgreSQL
brew install postgresql@15

# Start PostgreSQL service
brew services start postgresql@15

# Verify installation
psql --version
```

#### **Linux (Ubuntu/Debian)**
```bash
# Update package manager
sudo apt-get update

# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql

# Verify installation
psql --version
```

#### **Windows**
1. Download installer from [postgresql.org](https://www.postgresql.org/download/windows/)
2. Run the installer
3. Remember your password for the postgres user
4. PostgreSQL will auto-start on system startup

---

### Step 2: Create PostgreSQL Database and User (Optional)

```bash
# Login to PostgreSQL as default user
psql -U postgres

# In the PostgreSQL prompt, run these commands:

# Create database
CREATE DATABASE prismacrud;

# Optionally, create a new user
CREATE USER prism_user WITH PASSWORD 'your_password';

# Grant privileges to the user
GRANT ALL PRIVILEGES ON DATABASE prismacrud TO prism_user;

# Exit PostgreSQL
\q
```

---

### Step 3: Project Setup

#### Create Project Directory (if not already created)
```bash
mkdir -p ~/Downloads/prismacrud
cd ~/Downloads/prismacrud
```

#### Initialize Node.js Project
```bash
npm init -y
```

---

### Step 4: Install Dependencies

```bash
# Install Prisma and TypeScript dependencies
npm install @prisma/client

npm install --save-dev \
  prisma \
  typescript \
  ts-node \
  @types/node
```

Or, use the provided package.json and run:
```bash
npm install
```

---

### Step 5: Initialize Prisma

```bash
# Initialize Prisma (creates prisma/ folder and .env file)
npx prisma init
```

---

### Step 6: Configure Database Connection

Edit the `.env` file:

```env
# PostgreSQL Connection String
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA
DATABASE_URL="postgresql://postgres:password@localhost:5432/prismacrud?schema=public"
```

**Update the following:**
- `postgres` - Your PostgreSQL username (default is `postgres`)
- `password` - Your PostgreSQL password
- `prismacrud` - Your database name

---

### Step 7: Create Prisma Schema

Create `prisma/schema.prisma` with the following content:

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id       Int       @id @default(autoincrement())
  email    String    @unique
  name     String?
  posts    Post[]
  comments Comment[]

  @@map("users")
}

model Post {
  id        Int     @id @default(autoincrement())
  title     String
  content   String?
  published Boolean @default(false)
  author    User    @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId  Int
  comments  Comment[]

  @@map("posts")
}

model Comment {
  id      Int     @id @default(autoincrement())
  text    String
  post    Post    @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId  Int
  author  User?   @relation(fields: [authorId], references: [id])
  authorId Int?

  @@map("comments")
}
```

---

### Step 8: Generate Prisma Client

```bash
npm run prisma:generate
```

or

```bash
npx prisma generate
```

**Output:** Creates Prisma Client in `node_modules/@prisma/client`

---

### Step 9: Run Database Migrations

```bash
npm run prisma:migrate
```

or

```bash
npx prisma migrate dev --name init
```

**This will:**
1. Create the migration file
2. Apply the schema to the database
3. Generate the Prisma Client

---

### Step 10: Seed the Database (Optional)

```bash
npm run seed
```

This populates the database with sample data:
- 3 Users
- 3 Posts
- 3 Comments

---

### Step 11: Run the Application

```bash
npm run dev
```

This executes a demo showing all CRUD operations.

---

## 📁 Project Structure

```
prismacrud/
├── prisma/
│   ├── schema.prisma           # Database schema definition
│   └── migrations/             # Migration history
│       └── [timestamp]_init/
├── src/
│   ├── crud.ts                 # All CRUD functions
│   ├── seed.ts                 # Database seeding script
│   └── index.ts                # Demo/main application
├── node_modules/               # Dependencies (created after npm install)
├── dist/                       # Compiled JavaScript (created after npm run build)
├── .env                        # Environment variables (⚠️ DO NOT COMMIT)
├── .env.example                # Example env file
├── .gitignore                  # Git ignore rules
├── package.json                # Project metadata and dependencies
├── package-lock.json           # Locked dependency versions
├── tsconfig.json               # TypeScript configuration
├── setup.sh                    # Setup script
└── README.md                   # This file
```

---

## 📄 File-by-File Code Reference

### 1. **package.json** - Project Configuration

```json
{
  "name": "prisma-crud",
  "version": "1.0.0",
  "description": "Prisma CRUD application with PostgreSQL",
  "main": "src/index.ts",
  "scripts": {
    "dev": "ts-node src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "prisma:migrate": "prisma migrate dev --name init",
    "prisma:generate": "prisma generate",
    "prisma:studio": "prisma studio",
    "seed": "ts-node src/seed.ts"
  },
  "keywords": ["prisma", "postgresql", "crud"],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "@prisma/client": "^5.8.0"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "prisma": "^5.8.0",
    "ts-node": "^10.9.2",
    "typescript": "^5.3.3"
  }
}
```

---

### 2. **tsconfig.json** - TypeScript Configuration

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

---

### 3. **.env** - Environment Variables

```env
# PostgreSQL Connection String
# Format: postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=SCHEMA
DATABASE_URL="postgresql://postgres:Mustakim@123@localhost:5432/prismacrud?schema=public"
```

⚠️ **Important:** Never commit this file to version control. It contains sensitive credentials.

---

### 4. **.env.example** - Template for Environment Variables

```env
# Copy this file to .env and update the values
DATABASE_URL="postgresql://postgres:password@localhost:5432/prismacrud?schema=public"
```

---

### 5. **prisma/schema.prisma** - Database Schema

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id       Int       @id @default(autoincrement())
  email    String    @unique
  name     String?
  posts    Post[]
  comments Comment[]

  @@map("users")
}

model Post {
  id        Int     @id @default(autoincrement())
  title     String
  content   String?
  published Boolean @default(false)
  author    User    @relation(fields: [authorId], references: [id], onDelete: Cascade)
  authorId  Int
  comments  Comment[]

  @@map("posts")
}

model Comment {
  id      Int     @id @default(autoincrement())
  text    String
  post    Post    @relation(fields: [postId], references: [id], onDelete: Cascade)
  postId  Int
  author  User?   @relation(fields: [authorId], references: [id])
  authorId Int?

  @@map("comments")
}
```

---

### 6. **src/crud.ts** - CRUD Operations

```typescript
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// ==================== USER CRUD ====================

// CREATE User
export async function createUser(email: string, name?: string) {
  try {
    const user = await prisma.user.create({
      data: {
        email,
        name,
      },
    });
    console.log("✓ User created:", user);
    return user;
  } catch (error) {
    console.error("✗ Error creating user:", error);
    throw error;
  }
}

// READ User by ID
export async function getUserById(id: number) {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { posts: true },
    });
    console.log("✓ User found:", user);
    return user;
  } catch (error) {
    console.error("✗ Error finding user:", error);
    throw error;
  }
}

// READ All Users
export async function getAllUsers() {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
    });
    console.log("✓ All users retrieved:", users);
    return users;
  } catch (error) {
    console.error("✗ Error retrieving users:", error);
    throw error;
  }
}

// UPDATE User
export async function updateUser(
  id: number,
  data: { email?: string; name?: string }
) {
  try {
    const user = await prisma.user.update({
      where: { id },
      data,
    });
    console.log("✓ User updated:", user);
    return user;
  } catch (error) {
    console.error("✗ Error updating user:", error);
    throw error;
  }
}

// DELETE User
export async function deleteUser(id: number) {
  try {
    const user = await prisma.user.delete({
      where: { id },
    });
    console.log("✓ User deleted:", user);
    return user;
  } catch (error) {
    console.error("✗ Error deleting user:", error);
    throw error;
  }
}

// ==================== POST CRUD ====================

// CREATE Post
export async function createPost(
  title: string,
  authorId: number,
  content?: string,
  published?: boolean
) {
  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published: published || false,
        author: {
          connect: { id: authorId },
        },
      },
      include: { author: true },
    });
    console.log("✓ Post created:", post);
    return post;
  } catch (error) {
    console.error("✗ Error creating post:", error);
    throw error;
  }
}

// READ Post by ID
export async function getPostById(id: number) {
  try {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { author: true, comments: true },
    });
    console.log("✓ Post found:", post);
    return post;
  } catch (error) {
    console.error("✗ Error finding post:", error);
    throw error;
  }
}

// READ All Posts
export async function getAllPosts() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true, comments: true },
    });
    console.log("✓ All posts retrieved:", posts);
    return posts;
  } catch (error) {
    console.error("✗ Error retrieving posts:", error);
    throw error;
  }
}

// READ Posts by Author
export async function getPostsByAuthor(authorId: number) {
  try {
    const posts = await prisma.post.findMany({
      where: { authorId },
      include: { author: true, comments: true },
    });
    console.log("✓ Posts by author retrieved:", posts);
    return posts;
  } catch (error) {
    console.error("✗ Error retrieving posts:", error);
    throw error;
  }
}

// UPDATE Post
export async function updatePost(
  id: number,
  data: { title?: string; content?: string; published?: boolean }
) {
  try {
    const post = await prisma.post.update({
      where: { id },
      data,
      include: { author: true },
    });
    console.log("✓ Post updated:", post);
    return post;
  } catch (error) {
    console.error("✗ Error updating post:", error);
    throw error;
  }
}

// DELETE Post
export async function deletePost(id: number) {
  try {
    const post = await prisma.post.delete({
      where: { id },
    });
    console.log("✓ Post deleted:", post);
    return post;
  } catch (error) {
    console.error("✗ Error deleting post:", error);
    throw error;
  }
}

// ==================== COMMENT CRUD ====================

// CREATE Comment
export async function createComment(
  text: string,
  postId: number,
  authorId?: number
) {
  try {
    const comment = await prisma.comment.create({
      data: {
        text,
        post: {
          connect: { id: postId },
        },
        ...(authorId && {
          author: {
            connect: { id: authorId },
          },
        }),
      },
      include: { author: true, post: true },
    });
    console.log("✓ Comment created:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error creating comment:", error);
    throw error;
  }
}

// READ Comment by ID
export async function getCommentById(id: number) {
  try {
    const comment = await prisma.comment.findUnique({
      where: { id },
      include: { author: true, post: true },
    });
    console.log("✓ Comment found:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error finding comment:", error);
    throw error;
  }
}

// READ All Comments
export async function getAllComments() {
  try {
    const comments = await prisma.comment.findMany({
      include: { author: true, post: true },
    });
    console.log("✓ All comments retrieved:", comments);
    return comments;
  } catch (error) {
    console.error("✗ Error retrieving comments:", error);
    throw error;
  }
}

// READ Comments by Post
export async function getCommentsByPost(postId: number) {
  try {
    const comments = await prisma.comment.findMany({
      where: { postId },
      include: { author: true },
    });
    console.log("✓ Comments by post retrieved:", comments);
    return comments;
  } catch (error) {
    console.error("✗ Error retrieving comments:", error);
    throw error;
  }
}

// UPDATE Comment
export async function updateComment(id: number, text: string) {
  try {
    const comment = await prisma.comment.update({
      where: { id },
      data: { text },
      include: { author: true, post: true },
    });
    console.log("✓ Comment updated:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error updating comment:", error);
    throw error;
  }
}

// DELETE Comment
export async function deleteComment(id: number) {
  try {
    const comment = await prisma.comment.delete({
      where: { id },
    });
    console.log("✓ Comment deleted:", comment);
    return comment;
  } catch (error) {
    console.error("✗ Error deleting comment:", error);
    throw error;
  }
}
```

---

### 7. **src/seed.ts** - Database Seeding Script

```typescript
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const user1 = await prisma.user.create({
    data: {
      email: "alice@example.com",
      name: "Alice Johnson",
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "bob@example.com",
      name: "Bob Smith",
    },
  });

  const user3 = await prisma.user.create({
    data: {
      email: "charlie@example.com",
      name: "Charlie Brown",
    },
  });

  console.log("✓ Users created");

  // Create posts
  const post1 = await prisma.post.create({
    data: {
      title: "Getting Started with Prisma",
      content:
        "Prisma is an ORM that makes database access easy and type-safe.",
      published: true,
      author: {
        connect: { id: user1.id },
      },
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "PostgreSQL Best Practices",
      content: "Learn how to optimize your PostgreSQL databases for performance.",
      published: true,
      author: {
        connect: { id: user2.id },
      },
    },
  });

  const post3 = await prisma.post.create({
    data: {
      title: "TypeScript Tips",
      content: "Improve your TypeScript skills with these helpful tips.",
      published: false,
      author: {
        connect: { id: user1.id },
      },
    },
  });

  console.log("✓ Posts created");

  // Create comments
  await prisma.comment.create({
    data: {
      text: "Great article! Very helpful.",
      post: {
        connect: { id: post1.id },
      },
      author: {
        connect: { id: user2.id },
      },
    },
  });

  await prisma.comment.create({
    data: {
      text: "I learned a lot from this post.",
      post: {
        connect: { id: post1.id },
      },
      author: {
        connect: { id: user3.id },
      },
    },
  });

  await prisma.comment.create({
    data: {
      text: "Thanks for sharing your knowledge!",
      post: {
        connect: { id: post2.id },
      },
      author: {
        connect: { id: user1.id },
      },
    },
  });

  console.log("✓ Comments created");
  console.log("✅ Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

---

### 8. **src/index.ts** - Main Demo Application

```typescript
import {
  createUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
  createPost,
  getPostById,
  getAllPosts,
  getPostsByAuthor,
  updatePost,
  deletePost,
  createComment,
  getCommentById,
  getAllComments,
  getCommentsByPost,
  updateComment,
  deleteComment,
} from "./crud";

async function main() {
  console.log("🚀 Prisma CRUD Application Demo\n");

  try {
    // ==================== USER OPERATIONS ====================
    console.log("\n📝 USER OPERATIONS\n");

    // Create a user
    const newUser = await createUser("john@example.com", "John Doe");

    // Get user by ID
    await getUserById(newUser.id);

    // Get all users
    await getAllUsers();

    // Update user
    await updateUser(newUser.id, { name: "John Smith" });

    // ==================== POST OPERATIONS ====================
    console.log("\n📝 POST OPERATIONS\n");

    // Create a post
    const newPost = await createPost(
      "My First Post",
      newUser.id,
      "This is my first post using Prisma!",
      true
    );

    // Get post by ID
    await getPostById(newPost.id);

    // Get all posts
    await getAllPosts();

    // Get posts by author
    await getPostsByAuthor(newUser.id);

    // Update post
    await updatePost(newPost.id, {
      content: "This is my updated post!",
    });

    // ==================== COMMENT OPERATIONS ====================
    console.log("\n📝 COMMENT OPERATIONS\n");

    // Create a comment
    const newComment = await createComment(
      "Great post!",
      newPost.id,
      newUser.id
    );

    // Get comment by ID
    await getCommentById(newComment.id);

    // Get all comments
    await getAllComments();

    // Get comments by post
    await getCommentsByPost(newPost.id);

    // Update comment
    await updateComment(newComment.id, "Excellent post!");

    // ==================== CLEANUP ====================
    console.log("\n🧹 CLEANUP\n");

    // Delete comment
    await deleteComment(newComment.id);

    // Delete post
    await deletePost(newPost.id);

    // Delete user
    await deleteUser(newUser.id);

    console.log("\n✅ Demo completed successfully!");
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

main();
```

---

### 9. **.gitignore** - Git Ignore Rules

```
node_modules
dist
.env
.env.local
.env.*.local
*.log
.DS_Store
.idea
.vscode
*.swp
*.swo
prisma/dev.db
```

---

## 💾 Database Schema

### Entity Relationship Diagram

```
┌─────────────────┐
│      User       │
├─────────────────┤
│ id (PK)         │
│ email (UNIQUE)  │
│ name (nullable) │
└─────────────────┘
       │
       │ (1 to Many)
       │
    ┌──────────────────┐
    │      Post        │
    ├──────────────────┤
    │ id (PK)          │
    │ title            │
    │ content          │
    │ published        │
    │ authorId (FK)────┼────→ User
    └──────────────────┘
            │
            │ (1 to Many)
            │
       ┌─────────────────┐
       │     Comment     │
       ├─────────────────┤
       │ id (PK)         │
       │ text            │
       │ postId (FK)─────┼──→ Post
       │ authorId (FK, nullable)
       └─────────────────┘
```

### Models Detailed Description

#### **User Model**
- **id** - Auto-incrementing primary key
- **email** - Unique email address
- **name** - Optional user name
- **posts** - One-to-many relation to Post
- **comments** - One-to-many relation to Comment

#### **Post Model**
- **id** - Auto-incrementing primary key
- **title** - Post title (required)
- **content** - Post content (optional)
- **published** - Boolean flag (default: false)
- **authorId** - Foreign key to User
- **author** - Relation to User (cascade on delete)
- **comments** - One-to-many relation to Comment

#### **Comment Model**
- **id** - Auto-incrementing primary key
- **text** - Comment text (required)
- **postId** - Foreign key to Post
- **post** - Relation to Post (cascade on delete)
- **authorId** - Optional foreign key to User
- **author** - Optional relation to User

---

## 🔧 All Available Commands

### Installation & Setup
```bash
# Install all dependencies
npm install

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed database with sample data
npm run seed
```

### Development
```bash
# Run the application in development mode
npm run dev

# Run with TypeScript directly
npx ts-node src/index.ts

# Watch mode (requires nodemon)
npx nodemon --exec ts-node src/index.ts
```

### Database Management
```bash
# Open Prisma Studio (GUI for database)
npm run prisma:studio

# Reset database (delete all data)
npx prisma migrate reset

# View migration status
npx prisma migrate status

# Create a new migration without running it
npx prisma migrate dev --name migration_name --create-only
```

### Production
```bash
# Build TypeScript to JavaScript
npm run build

# Run compiled JavaScript
npm start

# Run production with node
node dist/index.js
```

### Utilities
```bash
# Format Prisma schema
npx prisma format

# Validate Prisma schema
npx prisma validate

# Generate and show the DMMF (Prisma schema information)
npx prisma introspect
```

---

## 📚 CRUD Operations Reference

### User Operations

#### Create User
```typescript
const user = await createUser("email@example.com", "John Doe");
```

#### Read User
```typescript
// Get by ID
const user = await getUserById(1);

// Get all users
const users = await getAllUsers();
```

#### Update User
```typescript
const updated = await updateUser(1, {
  name: "Jane Doe",
  email: "jane@example.com"
});
```

#### Delete User
```typescript
const deleted = await deleteUser(1);
```

---

### Post Operations

#### Create Post
```typescript
const post = await createPost(
  "Post Title",
  1, // authorId
  "Post content here",
  true // published
);
```

#### Read Posts
```typescript
// Get by ID
const post = await getPostById(1);

// Get all posts
const posts = await getAllPosts();

// Get by author
const userPosts = await getPostsByAuthor(1);
```

#### Update Post
```typescript
const updated = await updatePost(1, {
  title: "New Title",
  content: "New content",
  published: true
});
```

#### Delete Post
```typescript
const deleted = await deletePost(1);
```

---

### Comment Operations

#### Create Comment
```typescript
const comment = await createComment(
  "Great post!",
  1, // postId
  2 // authorId (optional)
);
```

#### Read Comments
```typescript
// Get by ID
const comment = await getCommentById(1);

// Get all comments
const comments = await getAllComments();

// Get by post
const postComments = await getCommentsByPost(1);
```

#### Update Comment
```typescript
const updated = await updateComment(1, "Updated comment text");
```

#### Delete Comment
```typescript
const deleted = await deleteComment(1);
```

---

## 💡 Usage Examples

### Example 1: Create a Complete Blog Post with Comments

```typescript
import {
  createUser,
  createPost,
  createComment,
} from "./crud";

async function createBlogPost() {
  // Create author
  const author = await createUser("author@blog.com", "John Writer");

  // Create post
  const post = await createPost(
    "10 Tips for Better Coding",
    author.id,
    "Here are my top 10 tips...",
    true
  );

  // Add comments
  const comment1 = await createComment(
    "Great tips, very helpful!",
    post.id,
    author.id
  );

  const comment2 = await createComment(
    "I'll try these methods today.",
    post.id
  );

  console.log("Blog post created successfully!");
}

createBlogPost();
```

---

### Example 2: Get All Posts by a User

```typescript
import { getPostsByAuthor, getCommentsByPost } from "./crud";

async function getUserPosts(userId: number) {
  const posts = await getPostsByAuthor(userId);

  for (const post of posts) {
    console.log(`📝 ${post.title}`);
    const comments = await getCommentsByPost(post.id);
    console.log(`   Comments: ${comments.length}`);
  }
}

getUserPosts(1);
```

---

### Example 3: Update User and Their Posts

```typescript
import { updateUser, getPostsByAuthor, updatePost } from "./crud";

async function migrateUserData(userId: number) {
  // Update user
  await updateUser(userId, {
    name: "New Name",
    email: "newemail@example.com"
  });

  // Mark all their posts as published
  const posts = await getPostsByAuthor(userId);
  for (const post of posts) {
    await updatePost(post.id, { published: true });
  }
}

migrateUserData(1);
```

---

## 🐛 Troubleshooting

### Issue 1: Connection Refused Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Cause:** PostgreSQL is not running

**Solution:**
```bash
# macOS
brew services start postgresql@15

# Linux
sudo systemctl start postgresql

# Check status
brew services list  # macOS
sudo systemctl status postgresql  # Linux
```

---

### Issue 2: Password Authentication Failed
```
Error: password authentication failed for user "postgres"
```

**Cause:** Wrong password in DATABASE_URL

**Solution:**
1. Check your PostgreSQL password
2. Update `.env` file with correct password
3. Or reset PostgreSQL password:

```bash
# macOS
brew services stop postgresql@15
brew services start postgresql@15 --reset

# Linux
sudo -u postgres psql
ALTER USER postgres WITH PASSWORD 'newpassword';
\q
```

---

### Issue 3: Database Does Not Exist
```
Error: database "prismacrud" does not exist
```

**Cause:** Database wasn't created

**Solution:**
```bash
psql -U postgres -c "CREATE DATABASE prismacrud;"
```

---

### Issue 4: Port Already in Use
```
Error: EADDRINUSE: address already in use :::5432
```

**Cause:** Another PostgreSQL instance is running

**Solution:**
```bash
# Find and kill the process
lsof -i :5432
kill -9 <PID>

# Or restart PostgreSQL
brew services restart postgresql@15
```

---

### Issue 5: Prisma Client Not Generated
```
Error: Cannot find module '@prisma/client'
```

**Solution:**
```bash
npm install
npm run prisma:generate
```

---

### Issue 6: Migration Conflicts
```
Error: The migration "xxx" was not applied cleanly
```

**Solution:**
```bash
# Reset migrations (WARNING: deletes all data)
npx prisma migrate reset

# Or resolve manually
npx prisma migrate resolve --rolled-back <migration_name>
```

---

## 📖 Additional Resources

### Official Documentation
- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

### Prisma Guides
- [Prisma Schema Guide](https://www.prisma.io/docs/concepts/components/prisma-schema)
- [Prisma Client Guide](https://www.prisma.io/docs/concepts/components/prisma-client)
- [Prisma Migrate Guide](https://www.prisma.io/docs/concepts/components/prisma-migrate)

### Learning Resources
- [PostgreSQL Tutorials](https://www.postgresqltutorial.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Node.js Documentation](https://nodejs.org/en/docs/)

### Community
- [Prisma Discord](https://discord.com/invite/prisma)
- [Stack Overflow - Prisma](https://stackoverflow.com/questions/tagged/prisma)
- [GitHub Issues](https://github.com/prisma/prisma/issues)

---

## ✅ Checklist

Before deploying to production, ensure:

- [ ] All environment variables are set correctly
- [ ] PostgreSQL is installed and running
- [ ] Database migrations are up-to-date
- [ ] All CRUD operations tested
- [ ] Error handling implemented
- [ ] `.env` file is in `.gitignore`
- [ ] Dependencies are updated
- [ ] Application is built successfully
- [ ] Logs are configured
- [ ] Backup strategy is in place

---

## 📝 License

ISC

---

## 🤝 Support

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review [PostgreSQL logs](#additional-resources)
3. Check Prisma documentation
4. Open an issue on GitHub

---

**Happy Coding! 🎉**
# prisma_dummy
