# GroceryFlow Pro

Build a complete modern Grocery Store Management System frontend website using React + Vite + Tailwind CSS. This is a frontend-only internship project. Do not implement any backend, database, authentication API, or server. Use mock data stored in local JSON files or React state to simulate a real application.

The website should feel like a premium commercial SaaS product used by grocery stores, supermarkets, and retail businesses.

====================================================

TECH STACK

====================================================

- React 19

- Vite

- Tailwind CSS

- React Router

- Shadcn UI

- Lucide React Icons

- Recharts

- Framer Motion

- React Hook Form

- Sonner Toast

- Responsive Design

- Local mock JSON data

- No backend

====================================================

DESIGN STYLE

====================================================

Modern SaaS Dashboard inspired by:

• Shopify Admin

• Stripe

• Vercel

• Notion

• Linear

Theme:

- White background

- Light gray surfaces

- Emerald Green (#10B981) accent

- Rounded corners (14-16px)

- Soft shadows

- Glassmorphism where appropriate

- Inter Font

- Excellent spacing using 8px grid

- Premium business appearance

- Smooth animations

- Clean typography

- Responsive for Desktop, Tablet and Mobile

====================================================

APPLICATION STRUCTURE

====================================================

Create a complete multi-page frontend website with routing.

Pages:

1. Login

2. Dashboard

3. Customers

4. Products

5. Billing

6. Settings

7. 404 Page

====================================================

LOGIN PAGE

====================================================

Modern split layout.

Left side:

- Grocery illustration

- Brand Logo

- Welcome text

Right side:

- Login card

Include:

- Email

- Password

- Remember Me

- Forgot Password

- Login Button

Show loading animation after clicking Login.

Redirect to Dashboard.

No backend authentication.

====================================================

GLOBAL LAYOUT

====================================================

Persistent Sidebar

Top Navbar

Main Content Area

Responsive sidebar

Collapsible sidebar

====================================================

SIDEBAR

====================================================

Logo

Navigation

• Dashboard

• Customers

• Products

• Billing

• Settings

Bottom

• Logout

Icons using Lucide.

Active menu highlighting.

Smooth collapse animation.

====================================================

TOP NAVBAR

====================================================

Search bar

Notifications

Dark Mode Toggle

User Avatar

Profile Dropdown

====================================================

DASHBOARD PAGE

====================================================

Statistics Cards

- Today's Sales

- Monthly Revenue

- Products

- Customers

Each card should include

- Icon

- Growth %

- Small trend indicator

Charts

Sales Overview

(Line Chart)

Revenue by Category

(Bar Chart)

Recent Orders

Modern Table

Columns

- Order ID

- Customer

- Date

- Amount

- Status

Low Stock Card

Quick Actions

Buttons

- Add Customer

- Add Product

- Create Invoice

====================================================

CUSTOMERS PAGE

====================================================

Top section

Search

Status Filter

Add Customer Button

Customer Table

Columns

Avatar

Customer Name

Phone

Email

Orders

Total Spent

Status

Actions

Actions

View

Edit

Delete

Clicking Add or Edit opens a modern modal.

Delete opens confirmation dialog.

Use mock data.

====================================================

PRODUCTS PAGE

====================================================

Search

Category Filter

Sort Dropdown

Grid/Table Toggle

Add Product Button

Display

Product Image

Name

Category

Price

MRP

Stock

Stock Badge

Actions

Edit

Delete

Hover animations

Modern product cards.

====================================================

ADD PRODUCT MODAL

====================================================

Fields

Image Upload (Preview only)

Product Name

Category

Price

MRP

Quantity

SKU

Description

Buttons

Save

Cancel

Validation using React Hook Form.

====================================================

BILLING PAGE

====================================================

Professional POS Interface

Top

Customer Dropdown

Search Products

Left

Products List

Each product card

Image

Name

Price

Add Button

Right

Invoice

Selected Items

Quantity Increase

Quantity Decrease

Remove Item

Bottom Summary

Subtotal

GST

Discount

Grand Total

Buttons

Generate Invoice

Print Invoice

Share WhatsApp

Invoice Preview Card

Beautiful invoice layout.

====================================================

SETTINGS PAGE

====================================================

Store Information

Store Logo Upload

Store Name

Owner Name

GST Number

Phone

Email

Address

Theme Toggle

Language Dropdown

Currency Dropdown

Save Button

====================================================

COMPONENTS

====================================================

Reusable Components

Sidebar

Navbar

Stat Card

Table

Button

Modal

Input

Badge

Search Bar

Dropdown

Chart Card

Product Card

Customer Card

Invoice Card

Loader

Empty State

Pagination

Toast Notifications

====================================================

INTERACTIONS

====================================================

Hover effects

Smooth transitions

Animated cards

Page transitions

Loading skeletons

Toast notifications

Dropdown animations

Modal animations

Button ripple effects

====================================================

RESPONSIVENESS

====================================================

Desktop

Laptop

Tablet

Mobile

Sidebar becomes Drawer on Mobile.

Tables become responsive.

Cards stack properly.

====================================================

MOCK DATA

====================================================

Create JSON data for

Customers

Products

Orders

Invoices

Dashboard Statistics

Sales Data

Revenue Data

Categories

====================================================

PLACEHOLDER FEATURES

====================================================

Since this is frontend only,

Simulate:

Adding customer

Editing customer

Deleting customer

Adding products

Editing products

Invoice generation

Search

Filters

Sorting

Pagination

Dark mode

Store everything using React state or local JSON.

No backend required.

====================================================

CODE QUALITY

====================================================

Create clean project structure.

Use reusable components.

Keep files modular.

Follow React best practices.

Avoid repeated code.

Use proper folder organization.

====================================================

FINAL GOAL

====================================================

The finished project should look like a real commercial Grocery Store Management System used by businesses.

It should be polished enough to showcase in a frontend internship portfolio, with realistic layouts, smooth interactions, professional UI/UX, reusable React components, responsive design, and mock functionality that makes the application feel fully functional despite having no backend.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
