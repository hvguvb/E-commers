# E-commers

A full-stack e-commerce project with a React and TypeScript frontend and an Express and TypeScript backend. It includes product browsing, user registration and login, a shopping cart, checkout, and order history.

## Features

- Browse products
- Register and log in
- Add, update, and remove cart items
- Check out with a delivery address
- View your orders

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Material UI
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB with Mongoose
- **Authentication:** JSON Web Tokens (JWT)

## Requirements

- Node.js and npm
- MongoDB

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/hvguvb/E-commers.git
cd E-commers
```
2. Configure the backend
Create a .env file in the project root using .env.example as a starting point:
```
JWT_SECRET=your_secret_key
DATABASE_URL=your_mongodb_connection_string
```
Install dependencies and start the backend:
```
npm install
npm run dev
```
The backend runs at http://localhost:3001.
3. Start the frontend
Open a second terminal:
```
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite in your terminal.
API Routes
- GET /product — List products
- POST /user/register — Register an account
- POST /user/login — Log in
- GET /user/my-orders — Get the logged-in user’s orders
- /cart — View and manage the cart
- POST /cart/checkout — Submit an order
Cart and order routes require authentication.
License
This project is currently not published with a license.

On GitHub, choose **Add file → Create new file**, name it `README.md` at the repository root, paste the text, then commit the file.




