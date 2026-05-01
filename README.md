# Insighta Labs+ Web Portal (Stage 3)

A secure, web-based interface for the Insighta Labs+ Profile Intelligence System. This portal allows authorized analysts and admins to manage demographic data through a browser-based UI.

## 🚀 Features
- **Secure Authentication**: Integration with GitHub OAuth (PKCE flow).
- **Security-First Session Management**: Uses HTTP-Only cookies to store access tokens, mitigating XSS risks.
- **Role-Based Access Control (RBAC)**: Interface adapts based on user roles (Admin vs. Analyst).
- **Responsive Dashboard**: View and filter profile data fetched from the centralized backend.

## 🏗 System Architecture
The system follows a decoupled architecture where the **Web Portal** (this repo) and the **CLI** act as clients to a single **Centralized Backend API**. 
- **Frontend**: Node.js + Express + EJS Templates.
- **Styling**: Tailwind CSS.
- **Backend Communication**: RESTful API via Axios.

## 🔐 Authentication & Token Handling
The Web Portal implements a secure session strategy:
1. **Auth Flow**: Users authenticate via GitHub OAuth on the main backend.
2. **Token Handover**: Upon successful login, tokens are provided to the user.
3. **Storage**: When the user logs into the Web Portal, the `access_token` is stored in an **HTTP-Only Cookie**. This ensures that the token cannot be accessed by client-side JavaScript.
4. **Expiry**: Short-lived access tokens are enforced. If the backend returns a 403 (Forbidden/Expired), the Web Portal clears the cookie and redirects the user to the login page.

## 👮 Role Enforcement Logic
Roles are enforced at the Backend level. The Web Portal passes the Bearer token with every request.
- **Analyst**: Can view and search profiles.
- **Admin**: Can view, search, and access restricted write/export operations.
The Portal UI handles `403` responses gracefully, notifying the user if they lack the required permissions for specific actions.

## 🛠 Natural Language Parsing
The portal utilizes the backend's `/api/profiles/search?q=` endpoint. This allows users to search using natural phrases (e.g., "adults from Nigeria"), which the backend processes to return filtered results from the SQLite database.

## 📦 Installation & Setup
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Set your backend URL in `index.js`.
4. Run locally: `npm start`.