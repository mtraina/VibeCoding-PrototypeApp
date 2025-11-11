# VibeCoding Shopping App - Development Instructions

This document contains the Product Requirements Document (PRD) and wireframe specifications for the VibeCoding Shopping App prototype.

## Product Requirements Document (PRD)

### 1. Purpose
Create a static, client-side web app prototype for online shoppers to browse, select, and order fruit products.

### 2. Target Audience
Online shoppers interested in purchasing fruit products via a simple, visually appealing web interface.

### 3. Features
- **Responsive UI:** Scales for desktop and mobile devices.
- **Left-Side Navigation Menu:** 
  - Navigation between Products, ProductDetails, ShoppingCart, and Checkout pages
  - Collapses to abbreviations on small screens (<600px)
  - Visual cart badge showing number of items
  - Fixed positioning for better accessibility
- **Products Page:** 
  - Displays a list of 10 fruit products (name, price/unit, emoji image)
  - Allows selection of quantity and adding items to cart
  - Toast notifications for cart updates
- **ProductDetails Page:** 
  - Shows detailed info for a selected product (name, description, price/unit, emoji)
  - Includes navigation back to Products page
  - Visual feedback for cart actions
- **ShoppingCart Page:** 
  - Lists products in cart (name, quantity, total price)
  - Allows updating quantity and removing products
  - Clear cart functionality with confirmation
- **Checkout Page:** 
  - Summarizes products being purchased (name, quantity, price)
  - Displays total price and a "Process Order" button
- **Order Confirmation Page:**
  - Displays order summary and thank you message
  - Animated confirmation icon
  - Option to continue shopping
- **Notification System:**
  - Toast notifications for user actions
  - Non-intrusive feedback messages
  - Automatic dismissal after 3 seconds

### 4. Use Cases
- User browses fruit products.
- User views details of a selected product.
- User adds products to the shopping cart.
- User updates/removes products in the cart.
- User reviews order and processes checkout.

### 5. Sample Dataset
10 fruit products, each with:
- Name
- Description
- Price per unit (e.g., per item, per pound)
- Emoji image

Example:
| Name      | Description           | Price/Unit | Emoji |
|-----------|----------------------|------------|-------|
| Apple     | Crisp and sweet      | $1.00/item | 🍎    |
| Banana    | Rich in potassium    | $0.50/item | 🍌    |
| Orange    | Juicy and tangy      | $0.80/item | 🍊    |
| Strawberry| Fresh and fragrant   | $2.00/lb   | 🍓    |
| Grape     | Seedless and sweet   | $1.50/lb   | 🍇    |
| Watermelon| Refreshing treat     | $3.00/lb   | 🍉    |
| Pineapple | Tropical flavor      | $2.50/item | 🍍    |
| Lemon     | Tart and zesty       | $0.60/item | 🍋    |
| Cherry    | Juicy and red        | $2.20/lb   | 🍒    |
| Peach     | Soft and sweet       | $1.80/item | 🍑    |

### 6. Technical Requirements
- **Technologies:** HTML, CSS, JavaScript (client-side only)
- **No backend:** No authentication, payment, or database integration.
- **Basic styling:** Visually appealing but not fully polished.
- **Navigation:** SPA logic or hash-based routing.

### 7. Non-Functional Requirements
- Fast load times
- Enhanced accessibility:
  - ARIA labels for interactive elements
  - Clear visual feedback
  - Screen reader support
  - High contrast text and buttons
- Responsive UI features:
  - Adaptive navigation bar
  - Touch-friendly buttons and inputs
  - Smooth animations and transitions
- User feedback:
  - Toast notifications for actions
  - Clear confirmation messages
  - Visual indicators for cart status

### 8. Out of Scope
- User authentication
- Payment processing
- Persistent data storage

## Wireframe Specifications

### Navigation Bar
```
Navigation Bar (Expanded)
-------------------------
[Products]
[Product Details]
[Shopping Cart]
[Checkout]

Navigation Bar (Collapsed, <600px width)
----------------------------------------
P   (Products)
PD  (Product Details)
SC  (Shopping Cart)
CO  (Checkout)
```

### Products Page
```
Products Page
============

+-----------------------------+
| Products                   |
+-----------------------------+
| 🍎 Apple   $1.00/item       |
| [Qty] [Add to Cart]         |
+-----------------------------+
| 🍌 Banana  $0.50/item       |
| [Qty] [Add to Cart]         |
+-----------------------------+
| ...                         |
+-----------------------------+
```

### Product Details Page
```
ProductDetails Page
==================

+-----------------------------+
| Product Details             |
+-----------------------------+
| 🍎 Apple                    |
| Crisp and sweet             |
| $1.00/item                  |
| [Qty] [Add to Cart]         |
| [Back to Products]          |
+-----------------------------+
```

### Shopping Cart Page
```
ShoppingCart Page
=================

+-----------------------------+
| Shopping Cart               |
+-----------------------------+
| 🍎 Apple   x2   $2.00       |
| [Update Qty] [Remove]       |
+-----------------------------+
| 🍌 Banana  x3   $1.50       |
| [Update Qty] [Remove]       |
+-----------------------------+
| [Go to Checkout]            |
+-----------------------------+
```

### Checkout Page
```
Checkout Page
=============

+-----------------------------+
| Checkout                    |
+-----------------------------+
| 🍎 Apple   x2   $2.00       |
| 🍌 Banana  x3   $1.50       |
+-----------------------------+
| Total: $3.50                |
| [Process Order]             |
+-----------------------------+
```