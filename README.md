# 🚀 CreatorNest: Creator Monetization Platform

A full-stack creator monetization platform inspired by Patreon, built using modern web technologies. This project enables creators to set up profiles, receive payments, and manage their audience through a centralized dashboard.

---

## 📌 Features

### 🌐 Public Features
*   **Landing Page:** High-conversion entry point for visitors.
*   **Creator Public Profiles:** Accessible at `/[username]` for fan interaction.
*   **User Authentication:** Secure Login/Register flows.
*   **Responsive UI:** Optimized for mobile, tablet, and desktop viewing.

### 🔐 Protected Features
*   **Profile Setup:** Onboarding flow for new creators.
*   **Creator Dashboard:** Centralized hub with sidebar navigation.
*   **Settings Page:** Comprehensive profile and payment management.
*   **Authenticated Routes:** Secure middleware protection for sensitive data.

### 💳 Payments
*   **Razorpay Integration:** Seamless Indian payment gateway support.
*   **Order Management:** Automated order creation and verification.
*   **Webhook Support:** Real-time database updates for payment status.

---

## 🏗️ Project Structure

```text
/app
├── layout.js                 # Root layout
├── globals.css
├── (public)/                 # Public routes
│   ├── layout.js
│   ├── page.js
│   ├── login/page.js
│   ├── register/page.js
│   └── [username]/page.js
├── (protected)/              # Authenticated routes
│   ├── profile-setup/page.js
│   └── dashboard/
│       ├── layout.js
│       ├── page.js
│       └── settings/page.js
└── api/
    ├── auth/[...nextauth]/route.js
    ├── user/
    │   ├── create/route.js
    │   ├── update/route.js
    │   └── get/route.js
    └── payments/
        ├── create-order/route.js
        ├── verify/route.js
        └── webhook/route.js

/components
├── Navbar.jsx
├── DashboardNavbar.jsx
├── Sidebar.jsx
├── ProfileForm.jsx
├── SupportModal.jsx
├── CreatorCard.jsx
└── ui/                       # Atomic UI components
    ├── Button.jsx
    ├── Input.jsx
    ├── Card.jsx
    └── Modal.jsx

/lib
├── db.js                     # Database connection logic
├── auth.js                   # NextAuth configuration
├── razorpay.js               # Razorpay SDK initialization
└── helpers.js

/models                       # Mongoose Schemas
├── User.js
└── Payment.js

/actions                      # Server actions (optional)
├── userActions.js
└── paymentActions.js
```

---

## ⚙️ Tech Stack

*   **Frontend:** Next.js (App Router), HTML, CSS, JavaScript
*   **Backend:** Node.js (Next.js API Routes)
*   **Authentication:** NextAuth.js
*   **Database:** MongoDB (via Mongoose)
*   **Payments:** Razorpay

---

## 🧠 Architecture & Logic

### 🔑 Authentication Flow
The application utilizes **NextAuth.js** for handling OAuth providers and session management. Access control is enforced through **Route Groups**:
*   `(public)`: Routes accessible without a session.
*   `(protected)`: Routes wrapped in middleware/layout logic that require an active login.

### 💳 Payment Flow
1.  **Initiation:** User clicks "Support" on a creator's profile.
2.  **Order Creation:** Backend generates a unique Razorpay Order ID.
3.  **Checkout:** Frontend triggers the Razorpay UI for payment.
4.  **Verification:** Success signature is sent to the `/verify` API.
5.  **Persistence:** Webhooks ensure the database updates even if the user closes the browser.

### 🏗️ Key Design Decisions
*   **Dashboard Layout Isolation:** Using a nested `layout.js` inside the dashboard group ensures the Sidebar and Dashboard Navbar only render for logged-in creators.
*   **Modular API Design:** Logic is separated by domain (User vs. Payments) to maintain scalability.

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/creator-platform.git
cd creator-platform
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=your_mongodb_uri
NEXTAUTH_SECRET=your_secret
GOOGLE_CLIENT_ID=your_id
GOOGLE_CLIENT_SECRET=your_secret
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

### 4. Run the development server
```bash
npm run dev
```

---

## 📌 Future Improvements
*   **Subscription Tiers:** Allow creators to offer monthly memberships.
*   **Analytics Dashboard:** Visualizing earnings and fan growth.
*   **Notification System:** Real-time alerts for new payments.
*   **Global Payments:** Adding Stripe for international creators.

---

## 📄 License
This project is for educational purposes. Feel free to use it as a foundation for your own full-stack applications.