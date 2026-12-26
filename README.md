# 🌱 Farm Fresh Direct 2.0

### Full-Stack Agricultural E-Commerce Platform

Farm Fresh Direct 2.0 is a web-based agricultural marketplace that connects farmers directly with customers. It provides a platform where farmers can manage and sell their products while customers can browse products, add items to their cart, and place orders.

The application includes role-based access for **Admin, Farmer, and Customer**, with separate dashboards and functionality.

---

## 🚀 Features

### 👤 Customer
- User registration and login.
- Browse available agricultural products.
- View product details, prices, and availability.
- Add products to cart.
- Update product quantities and remove cart items.
- Place orders.
- View personal order history.

### 🚜 Farmer
- Farmer registration and login.
- Farmer dashboard.
- Add new agricultural products.
- Upload product images.
- Manage listed products.
- View product inventory and stock information.
- Delete products.

### 🛡️ Admin
- Admin login.
- Admin dashboard.
- View product statistics.
- Monitor inventory information.
- Access administrative product management features.

### 🔐 Authentication
- User authentication.
- Role-based access control.
- Protected application routes.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Routing | React Router |
| File Upload | Multer |
| API Communication | Fetch API |
| Development Tools | VS Code, Git, GitHub |

---

## 📁 Project Structure

```text
Farm-Fresh-Direct-2.0/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AddProduct/
│   │   │   ├── AdminDashboard/
│   │   │   ├── Cart/
│   │   │   ├── FarmerDashboard/
│   │   │   ├── Header/
│   │   │   ├── Home/
│   │   │   ├── Login/
│   │   │   ├── Orders/
│   │   │   ├── ProductDetails/
│   │   │   ├── ProductItem/
│   │   │   ├── Products/
│   │   │   ├── ProtectedRoute/
│   │   │   └── Register/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/vasuparapathi/Farm-Fresh-Direct-2.0.git
```

### 2. Navigate to the Project

```bash
cd Farm-Fresh-Direct-2.0
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

Configure your backend environment variables using the names expected by your server configuration. Add your MongoDB connection string and authentication secret. Do not upload your `.env` file to GitHub.

### 4. Start the Backend

```bash
npm start
```

The backend runs on the configured server port (currently 5000 in the local development setup).

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🔗 API Routes

The backend provides the following API route groups:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | User login |
| GET | `/api/products` | Retrieve products |
| POST | `/api/products` | Add a product |
| DELETE | `/api/products/:id` | Delete a product |
| POST | `/api/orders` | Place an order |
| GET | `/api/orders/my-orders` | Retrieve customer orders |
| GET | `/api/orders` | Retrieve orders for admin |

Protected endpoints require appropriate authentication and authorization.

---

## 👥 User Roles

| Role | Main Responsibility |
|---|---|
| Admin | Manage and monitor the platform |
| Farmer | Add and manage agricultural products |
| Customer | Browse products and place orders |

---

## 📸 Screenshots

Screenshots of the application will be added here.

Suggested screenshots:

- Home Page
- Products Page
- Product Details
- Login and Registration
- Shopping Cart
- Farmer Dashboard
- Admin Dashboard
- Orders Page

---

## 🔮 Future Enhancements

- Online payment gateway integration.
- Product search and advanced filtering.
- Product reviews and ratings.
- Order tracking.
- Email notifications.
- Improved analytics and reporting.

---

## 👨‍💻 Author

**Vasu Parapathi**

GitHub: [@vasuparapathi](https://github.com/vasuparapathi)

---

## 📌 Repository

[Farm Fresh Direct 2.0 – GitHub](https://github.com/vasuparapathi/Farm-Fresh-Direct-2.0)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with ❤️ using the MERN Stack.**
