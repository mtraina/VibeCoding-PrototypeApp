# Product Requirements Document (PRD)

## 1. Purpose
Create a static, client-side web app prototype for online shoppers to browse, select, and order fruit products.

## 2. Target Audience
Online shoppers interested in purchasing fruit products via a simple, visually appealing web interface.

## 3. Features
- **Responsive UI:** Scales for desktop and mobile devices.
- **Left-Side Navigation Menu:** Allows navigation between Products, ProductDetails, ShoppingCart, and Checkout pages. Collapses to abbreviations on small screens (<300px).
- **Products Page:** 
  - Displays a list of 10 fruit products (name, price/unit, emoji image).
  - Allows selection of quantity and adding items to cart.
- **ProductDetails Page:** 
  - Shows detailed info for a selected product (name, description, price/unit, emoji).
  - Includes navigation back to Products page.
- **ShoppingCart Page:** 
  - Lists products in cart (name, quantity, total price).
  - Allows updating quantity and removing products.
- **Checkout Page:** 
  - Summarizes products being purchased (name, quantity, price).
  - Displays total price and a "Process Order" button.

## 4. Use Cases
- User browses fruit products.
- User views details of a selected product.
- User adds products to the shopping cart.
- User updates/removes products in the cart.
- User reviews order and processes checkout.

## 5. Sample Dataset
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

## 6. Technical Requirements
- **Technologies:** HTML, CSS, JavaScript (client-side only)
- **No backend:** No authentication, payment, or database integration.
- **Basic styling:** Visually appealing but not fully polished.
- **Navigation:** SPA logic or hash-based routing.

## 7. Non-Functional Requirements
- Fast load times.
- Basic accessibility (readable text, clear navigation).
- UI adapts to screen size (collapsible nav bar).

## 8. Out of Scope
- User authentication
- Payment processing
- Persistent data storage
