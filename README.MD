# 🛡️ Women Safety Alert System

A full-stack MERN application designed to enhance women's safety by providing real-time emergency assistance, live journey tracking, incident reporting, nearby emergency services, and an admin dashboard for monitoring and managing incidents.

---

## 🚀 Features

### 👤 User Features

- Secure User Registration & Login (JWT Authentication)
- Role-Based Access Control
- SOS Emergency Alert
- Real-Time Journey Tracking
- Live Location Sharing
- Trusted Contacts Management
- Incident Reporting with Image Upload
- Nearby Police Stations & Hospitals
- Interactive Maps using Leaflet
- User Profile Management
- Change Password
- Delete Account

---

### 🛡️ Admin Features

- Admin Dashboard with Analytics
- User Management
- Incident Management
- SOS Alert Monitoring
- Incident Heatmap
- Incident Status Update
- Real-Time SOS Notifications
- Google Maps Integration

---

## 🛠 Tech Stack

### Frontend

- React.js
- React Router DOM
- Axios
- Socket.IO Client
- React Leaflet
- Leaflet
- CSS3

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Socket.IO
- Multer
- Cloudinary
- Geoapify API
- Cookie Parser
- CORS

---

## 📂 Project Structure

```
Women-Safety-Alert-System/

│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── socket/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── utils/
│   │   ├── db/
│   │   └── app.js
│   │
│   └── package.json
│
└── README.md
```

---

# 🔐 Authentication

- JWT Authentication
- Access Token
- Refresh Token
- Protected Routes
- Role-Based Authorization

---

# 🚨 SOS Alert Workflow

1. User clicks the **SOS Button**
2. Current location is captured
3. SOS request is saved in MongoDB
4. Real-time notification is sent using Socket.IO
5. Admin receives:
   - Popup Notification
   - Emergency Sound
   - Live Location
6. Admin can mark the alert as **Resolved**

---

# 🚗 Journey Tracking Workflow

- User starts a journey
- Tracking ID is generated
- Live location is shared using Socket.IO
- Trusted contacts receive the tracking link
- Journey can be ended anytime
- Admin can monitor the journey

---

# 📄 Incident Reporting

Users can report incidents by providing:

- Category
- Description
- Current Location
- Image Upload

Supported Categories:

- Harassment
- Stalking
- Theft
- Assault
- Unsafe Area
- Others

---

# 🗺 Maps & Location Services

Integrated using:

- Leaflet.js
- OpenStreetMap
- Geoapify API

Features:

- Nearby Police Stations
- Nearby Hospitals
- Incident Locations
- Live Journey Tracking
- SOS Locations
- Incident Heatmap

---

# 🔥 Heatmap

Displays geographical hotspots based on reported incidents.

Risk Levels:

- 🔴 Red – Most Dangerous
- 🟠 Orange – High Risk
- 🟡 Yellow – Medium Risk
- 🟢 Green – Low Risk
- 🔵 Blue – Very Low Risk

---

# 📊 Admin Dashboard

Displays:

- Total Users
- Total Incidents
- Total SOS Alerts

Quick Actions:

- Manage Users
- Manage Incidents
- Manage SOS Alerts
- View Heatmap

---

# 📦 Backend Installation

```bash
cd backend

npm install
```

Create a `.env` file:

```env
PORT=8000

MONGODB_URI=

ACCESS_TOKEN_SECRET=

ACCESS_TOKEN_EXPIRY=

REFRESH_TOKEN_SECRET=

REFRESH_TOKEN_EXPIRY=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=

GEOAPIFY_API_KEY=

TWILIO_ACCOUNT_SID=

TWILIO_AUTH_TOKEN=

TWILIO_PHONE_NUMBER=
```

Run Backend

```bash
npm run dev
```

---

# 💻 Frontend Installation

```bash
cd frontend

npm install
```

Run Frontend

```bash
npm run dev
```

---

# 🌐 API Endpoints

## Authentication

```
POST    /api/v1/users/register
POST    /api/v1/users/login
POST    /api/v1/users/logout
POST    /api/v1/users/refresh-token
```

---

## User

```
GET     /api/v1/users/current-user
PATCH   /api/v1/users/update-account
PATCH   /api/v1/users/change-password
DELETE  /api/v1/users/delete-account
```

---

## Trusted Contacts

```
POST    /api/v1/users/trusted-contacts
GET     /api/v1/users/trusted-contacts
DELETE  /api/v1/users/trusted-contacts/:id
```

---

## SOS

```
POST    /api/v1/sos
GET     /api/v1/sos/my-alerts
PATCH   /api/v1/sos/:id/resolve
```

---

## Journey

```
POST    /api/v1/journey/start
PATCH   /api/v1/journey/end/:id
GET     /api/v1/journey/history
GET     /api/v1/journey/track/:trackingId
```

---

## Incidents

```
POST    /api/v1/incidents
GET     /api/v1/incidents/my-incidents
GET     /api/v1/incidents/:id
```

---

## Nearby Services

```
GET /api/v1/nearby/locations
```

---

## Admin

```
GET     /api/v1/admin/dashboard
GET     /api/v1/admin/users
GET     /api/v1/admin/incidents
PATCH   /api/v1/admin/incidents/:id
GET     /api/v1/admin/sos
PATCH   /api/v1/admin/sos/:id
GET     /api/v1/admin/heatmap
```

---

# 🔄 Real-Time Features

Implemented using Socket.IO

- Live SOS Alerts
- Live Journey Tracking
- Live Location Updates
- Instant Admin Notifications

---


# 👨‍💻 Author

**Sachin**

GitHub: https://github.com/Sachin06016268
