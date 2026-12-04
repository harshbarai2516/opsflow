# OpsFlow — Business Operations Platform

**A production-deployed full-stack operations system for small distributors and building-material businesses.**

OpsFlow brings customer management, product catalogues, inventory, sales orders, invoices, payments, and operational analytics into one workflow. It was built around a practical problem: in a small steel, cement, or hardware business, important operational information can end up scattered across spreadsheets, phone calls, paper records, and separate tools. When customer balances, available stock, orders, and collections are tracked separately, it becomes harder to answer simple but important questions: *What is in stock? What did we sell? Who still owes us? Which orders need attention?*

OpsFlow is my attempt to solve that workflow problem with a connected application rather than another isolated CRUD demo. The application is deployed, connects to a production PostgreSQL database, and uses authenticated API requests for its business operations.

> **Live application:** [OpsFlow](https://opsflow-nine-alpha.vercel.app)  
> **Backend health check:** [OpsFlow API](https://opsflow-n4z2.onrender.com/api/health)  
> **Source code:** [GitHub repository](https://github.com/harshbarai2516/opsflow)

---

## The problem I'm solving

Small distributors need to coordinate several related workflows every day:

- Maintain reliable customer and product records.
- Know current stock before confirming an order.
- Connect order line items to products and customers.
- Track invoices and payments instead of treating sales as a single number.
- Understand collections, outstanding amounts, order activity, and low-stock products without manually combining records.
- Give employees access to the operations they need without exposing every administrative action.

These workflows are connected. A product is not useful as an isolated record if the business cannot relate it to inventory movements and orders. An invoice is not useful if payments and outstanding balances are disconnected from it. OpsFlow models these relationships in one application and exposes them through a consistent API.

## What OpsFlow includes

| Area | Capabilities |
|---|---|
| **Authentication** | Registration and login, password hashing, JWT-based sessions using HTTP-only cookies, and logout/current-user flows |
| **Role-based access control** | Server-side authorization for roles such as `ADMIN`, `MANAGER`, `EMPLOYEE`, and `VIEWER` |
| **Employees** | Employee records and management endpoints with role-restricted access |
| **Customers** | Customer profiles including company name, phone, email, GSTIN, address, city, credit limit, and status |
| **Products** | Product catalogue with SKU, category, pricing, and stock-related fields |
| **Inventory** | Stock visibility and inventory transaction records |
| **Orders** | Customer orders, order items, totals, and status workflows |
| **Invoices** | Invoice records associated with customers and orders, including tax, totals, due dates, and payment status |
| **Payments** | Payment records linked to customers and invoices, including method, reference, and payment date |
| **Dashboard and analytics** | Sales and collection metrics, outstanding amount, order status breakdown, revenue trends, low-stock products, and recent payments |
| **User experience** | Responsive Next.js interface, reusable UI components, loading/error states, and toast notifications |

The application is designed as a connected business workflow. For example, orders reference customers and order items; invoices reference orders and customers; payments reference invoices and customers. These relationships are represented in PostgreSQL through Prisma models and foreign-key relations.

## Why this project demonstrates engineering value

I wanted to demonstrate more than the ability to make forms that create, edit, and delete records. The engineering work focused on connecting the parts that real operations depend on:

- **Workflow modelling:** represented customer, product, order, invoice, payment, and inventory concepts as related records instead of disconnected screens.
- **Authorization at the API layer:** protected routes using authentication middleware and role checks, so permissions are enforced by the backend rather than relying only on hiding buttons in the UI.
- **Data integrity:** used relational models and database constraints to connect orders, invoices, payments, and inventory records.
- **Operational visibility:** assembled business records into dashboard metrics and recent-activity views.
- **Production deployment:** deployed the frontend, backend, and PostgreSQL database separately and configured the application to communicate over HTTPS.
- **Production debugging:** worked through real deployment problems including build configuration, database migrations, CORS, environment variables, and cross-origin authentication cookies by using logs and request/response behaviour to isolate the causes.

The result is a working deployed MVP and a foundation that can be validated further with real users. I do not claim measured business savings or production adoption without data; the goal is to show the end-to-end engineering required to turn an operational problem into a usable system.

## Architecture

```text
┌─────────────────────────────┐
│ Browser                     │
│ Next.js + React + Tailwind  │
└──────────────┬──────────────┘
               │ HTTPS / REST API
               ▼
┌─────────────────────────────┐
│ Express + TypeScript        │
│ Auth • RBAC • Controllers   │
└──────────────┬──────────────┘
               │ Prisma ORM
               ▼
┌─────────────────────────────┐
│ PostgreSQL                  │
│ Relational business data    │
└─────────────────────────────┘
```

**Deployment**

- **Frontend:** Vercel
- **Backend API:** Render Web Service
- **Database:** Render PostgreSQL

## Tech stack

**Frontend**

- Next.js
- React
- TypeScript
- Tailwind CSS
- Fetch-based API client with cookie credentials

**Backend**

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT and `bcrypt` for authentication
- `cookie-parser`, `cors`, `helmet`, and `morgan`

**Deployment and tooling**

- Git and GitHub
- Vercel
- Render
- PostgreSQL migrations through Prisma

## Authorization model

OpsFlow uses backend role checks for sensitive actions. The intended permission boundaries include:

| Role | Typical access |
|---|---|
| `ADMIN` | Administrative operations and user/role management |
| `MANAGER` | Day-to-day business management, including customers, employees, orders, invoices, payments, and analytics where permitted |
| `EMPLOYEE` | Operational tasks such as working with customers, inventory, and orders where permitted |
| `VIEWER` | Read-only access to permitted records |

Exact access depends on the route-level authorization rules. The backend remains the enforcement point; frontend navigation is not treated as a security boundary.

## About the developer

I'm a full-stack developer interested in building software that solves concrete operational problems. OpsFlow represents my approach: understand a workflow, model its data and relationships, enforce permissions in the backend, expose the workflow through a usable interface, and deploy the complete system so it can be tested outside localhost.

**The goal isn't to collect technologies in a README. It's to show how those technologies work together to support a business process.**

## Feedback

OpsFlow is an evolving MVP. Feedback from distributors, small-business operators, and developers is welcome, especially around inventory accuracy, credit workflows, historical imports, and day-to-day usability.

---

*Built with Next.js, Express, Prisma, and PostgreSQL.*
