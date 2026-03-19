# Role-Based Workflow Management System

A full-stack product lifecycle management system where different roles collaborate across stages: Marketing -> Director -> Designer -> Manufacturer -> Customer.

## Tech Stack
- **Frontend**: Next.js (App Router), Tailwind CSS, Zustand, Axios, lucide-react
- **Backend**: Node.js, Express, MongoDB, Socket.io
- **Others**: Mongoose, Cloudinary (File Uploads), Nodemailer (Emails), JWT Authentication

## Roles & Access
1. **MARKETING**: Creates the product and registers customers.
2. **DIRECTOR**: Accepts/Rejects products and manages stages.
3. **DESIGNER**: Uploads design files and updates design progress.
4. **MANUFACTURER**: Updates manufacturing progress & dates.
5. **CUSTOMER**: Tracks product timeline, approves designs, and views manufacturing progress.

## Setup Instructions

### Backend
1. Navigate to the backend directory: `cd backend`
2. Ensure you have a `.env` file configured. A sample `.env` is created for you:
   - `PORT=5000`
   - `MONGODB_URI=mongodb://localhost:27017/workflow_db`
   - `JWT_SECRET`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `EMAIL_USER`, `EMAIL_PASS` (for Ethereal/SMTP)
3. Install dependencies: `npm install`
4. Start the server: `node server.js`

### Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the Next.js development server: `npm run dev`

Open `http://localhost:3000` in your browser to access the application. Use the `/register` page to create mock users with different roles for testing.
