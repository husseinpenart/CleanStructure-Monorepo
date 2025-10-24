# CleanStructure Monorepo

A lightweight Monorepo structure for managing multiple independent Next.js projects with shared code and process flows, without using NX or any other heavy monorepo tools.

## 📌 What is CleanStructure?

CleanStructure is a scalable project architecture for:

- Multiple independent Next.js projects in the same repository
- Shared UI components, libraries, and utilities
- Centralized process flows like authentication or order management
- Independent builds for each project
- Optional integration and reusable code without duplicating

This setup is ideal for teams working on multiple products that share functionality but need separate deployment pipelines.

## 📁 Folder Structure

```
cleanstructure/
├── node_modules/
├── packages/
│   ├── shared/           # Reusable components, helpers, API clients
│   │   ├── ui/
│   │   ├── lib/
│   │   ├── api/
│   │   ├── config/
│   │   ├── index.ts     # Entry point
│   │   └── package.json
│   └── processes/       # Centralized process flows (Auth, Order, etc.)
│       ├── auth/
│       ├── order/
│       ├── index.ts
│       └── package.json
├── projects/
│   ├── Ecommerce/       # E-commerce application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── globals.css
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── entities/
│   │   │   │   ├── blog/
│   │   │   │   ├── products/
│   │   │   │   ├── user/
│   │   │   │   ├── add-to-cart/
│   │   │   │   ├── auth/
│   │   │   │   ├── pages-compositions/
│   │   │   │   │   ├── CardPage.tsx
│   │   │   │   │   ├── HomePage.tsx
│   │   │   │   │   ├── ProductPage.tsx
│   │   │   │   │   ├── processes/
│   │   │   │   │   ├── auth/
│   │   │   │   │   ├── order/
│   │   │   │   │   ├── index.ts
│   │   │   │   │   └── next.config.ts
│   │   │   └── shared/
│   │   │       ├── widgets/
│   │   │       └── next.config.ts
│   │   ├── public/
│   │   │   ├── favicon.ico
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── package.json
│   │   └── next.config.js
│   ├── Health/          # Healthcare application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── globals.css
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── entities/
│   │   │   │   ├── blog/
│   │   │   │   ├── products/
│   │   │   │   ├── user/
│   │   │   │   ├── add-to-cart/
│   │   │   │   ├── auth/
│   │   │   │   ├── pages-compositions/
│   │   │   │   │   ├── CardPage.tsx
│   │   │   │   │   ├── HomePage.tsx
│   │   │   │   │   ├── ProductPage.tsx
│   │   │   │   │   ├── processes/
│   │   │   │   │   ├── auth/
│   │   │   │   │   ├── order/
│   │   │   │   │   ├── index.ts
│   │   │   │   │   └── next.config.ts
│   │   │   └── shared/
│   │   │       ├── widgets/
│   │   │       └── next.config.ts
│   │   ├── public/
│   │   │   ├── favicon.ico
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── package.json
│   │   └── next.config.js
│   └── Blog/            # Blog application
│       ├── src/
│       │   ├── app/
│       │   │   ├── globals.css
│       │   │   ├── layout.tsx
│       │   │   ├── page.tsx
│       │   │   ├── entities/
│       │   │   ├── blog/
│       │   │   ├── products/
│       │   │   ├── user/
│       │   │   ├── add-to-cart/
│       │   │   ├── auth/
│       │   │   ├── pages-compositions/
│       │   │   │   ├── CardPage.tsx
│       │   │   │   ├── HomePage.tsx
│       │   │   │   ├── ProductPage.tsx
│       │   │   │   ├── processes/
│       │   │   │   ├── auth/
│       │   │   │   ├── order/
│       │   │   │   ├── index.ts
│       │   │   │   └── next.config.ts
│       │   └── shared/
│       │       ├── widgets/
│       │       └── next.config.ts
│       ├── public/
│       │   ├── favicon.ico
│       │   ├── globals.css
│       │   ├── layout.tsx
│       │   └── page.tsx
│       ├── package.json
│       └── next.config.js
└── package.json         # Root scripts for multi-project management
```

## ⚡ How It Works

### 1. Independent Projects

Each project (Ecommerce, Health, Blog) is a fully independent Next.js application:

- Own `package.json`, `node_modules`, `next.config.js`
- Separate dev and build pipelines
- Runs on different ports for development

### 2. Shared Packages

The `packages/shared` folder contains reusable code:

- UI components (Button, Modal, etc.)
- Helper libraries
- API clients
- Configuration constants

**Example usage:**

```javascript
import { Button } from '@cleanstructure/shared/ui';
import { apiClient } from '@cleanstructure/shared/api';
```

### 3. Processes Packages

The `packages/processes` folder contains centralized processes:

- Authentication flows
- Order flows
- Any other reusable business logic

**Example usage:**

```javascript
import { authFlow } from '@cleanstructure/processes/auth';
```

### 4. Root Scripts

Root `package.json` contains scripts to manage all projects:

```json
{
  "scripts": {
    "dev:ecommerce": "cd projects/Ecommerce && npm run dev",
    "dev:health": "cd projects/Health && npm run dev",
    "dev:blog": "cd projects/Blog && npm run dev",
    "dev:all": "concurrently \"npm run dev:ecommerce\" \"npm run dev:health\" \"npm run dev:blog\"",
    "build:all": "npm run build:ecommerce && npm run build:health && npm run build:blog"
  }
}
```

- `npm run dev:all` → run all projects concurrently
- `npm run build:all` → build all projects independently

## 🛠 Installation & Setup

Install dependencies for shared packages:

```bash
cd packages/shared
npm install

cd packages/processes
npm install
```

Install shared packages in each project:

```bash
cd projects/Ecommerce
npm install ../../packages/shared
npm install ../../packages/processes
```

Do the same for Health and Blog.

### Run Projects

#### Run one project

```bash
cd projects/Ecommerce
npm run dev
```

#### Run all projects at once

```bash
cd cleanstructure
npm run dev:all
```

## 📌 Optional: TypeScript Path Aliases

To avoid long relative paths, you can define aliases in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@shared/*": ["../../packages/shared/*"],
      "@processes/*": ["../../packages/processes/*"]
    }
  }
}
```

Then import like this:

```javascript
import { Button } from '@shared/ui';
import { authFlow } from '@processes/auth';
```

## ✅ Key Benefits

- Monorepo structure without NX or heavy tools
- Independent projects with isolated builds
- Shared code reusable across multiple applications
- Centralized process management
- Scalable for multiple teams and products
- Easy dev experience with root scripts 


Author and Structurer  : Hussein Asadi  