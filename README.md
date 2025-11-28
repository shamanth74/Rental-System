# MERN Stack Rental Platform

A full-stack rental platform built with MongoDB, Express, React, and Node.js following MVC architecture.

## Features

- **User Authentication**: Register and login with JWT-based authentication
- **Role-Based Access**: Separate dashboards for buyers and sellers
- **Property Management**: Sellers can create, update, and delete properties
- **Property Search**: Buyers can search and filter properties
- **Image Upload**: Multer-based image upload for property listings
- **RESTful API**: Clean API structure with proper error handling

## Project Structure

```
ROOT/
├── backend/          # Express.js backend
│   ├── config/       # Database configuration
│   ├── controllers/  # Business logic
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   ├── middleware/   # Auth and role middleware
│   └── uploads/      # Uploaded images
├── frontend/         # React frontend (Vite)
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── services/    # API services
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/rental-platform
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000` and the backend at `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users
- `GET /api/users` - Get all users (Protected)
- `GET /api/users/:id` - Get user by ID (Protected)
- `PUT /api/users/:id` - Update user (Protected)
- `DELETE /api/users/:id` - Delete user (Protected)

### Properties
- `GET /api/properties` - Get all properties (with optional filters)
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties` - Create property (Protected - Seller only)
- `PUT /api/properties/:id` - Update property (Protected - Seller only)
- `DELETE /api/properties/:id` - Delete property (Protected - Seller only)
- `GET /api/properties/seller/my-properties` - Get seller's properties (Protected - Seller only)

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File uploads
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **React Icons** - Icons

## Usage

1. **Register**: Create a new account as either a buyer or seller
2. **Login**: Authenticate with your credentials
3. **Seller Dashboard**: 
   - Add new properties with images
   - Edit existing properties
   - Delete properties
   - View all your listings
4. **Buyer Dashboard**:
   - Browse all available properties
   - Filter by location, price, type, bedrooms, etc.
   - View property details and seller contact information

## Development

### Backend Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Variables

Make sure to set up the following environment variables in `backend/.env`:

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT expiration time
- `NODE_ENV` - Environment (development/production)

## Security Notes

- Change the `JWT_SECRET` in production
- Use strong passwords
- Implement rate limiting in production
- Add input sanitization
- Use HTTPS in production
- Store uploaded files securely

## License

ISC

