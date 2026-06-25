# Moonlight Cafe - QR Ordering System 🌙

A premium, mobile-first QR ordering web application designed for a modern restaurant experience. This project features a beautiful dark-mode customer menu with cart and dummy UPI checkout, and a sleek live-syncing POS admin dashboard.

## 🌟 Features
- **Customer Flow**: Scan QR → Browse Menu → Filter by Categories → Add to Cart → Mock UPI Checkout → Order Tracking Timeline.
- **Admin POS**: Live order synchronization using `localStorage` (cross-tab reactive), Table status management, and Sales Analytics.
- **Premium UI**: Crafted with vanilla CSS featuring frosted glassmorphism, stagger animations, fluid transitions, and Google Fonts (`Outfit` & `Playfair Display`).
- **No Backend**: Runs entirely on the client-side utilizing React component state and browser `localStorage`.

---

## 💻 Requirements
To run this project on any machine, you will need the following installed:
1. **Node.js**: (Version 18.0.0 or higher recommended) - [Download Node.js](https://nodejs.org/)
2. **Git**: To clone the repository - [Download Git](https://git-scm.com/)

---

## 🚀 How to Launch the Project

Follow these steps to get the project running locally:

### 1. Clone the repository
Open your terminal (or command prompt) and run:
```bash
git clone https://github.com/rajiv-rane/cafe_prototype.git
cd cafe_prototype
```

### 2. Install dependencies
Run the following command to install the required packages (React, React Router, Lucide Icons, Vite):
```bash
npm install
```

### 3. Start the Development Server
Launch the application locally:
```bash
npm run dev
```

### 4. Open in Browser
Once the server starts, open your browser and navigate to the provided local URL, typically:
```
http://localhost:5173
```

You can now test the application!
- **Tip**: Open `http://localhost:5173/menu` (Customer) in one tab and `http://localhost:5173/admin` (Admin) in another tab side-by-side. Place an order on the customer side and watch it appear instantly on the admin side!
