# Mini Social Media App

A full-stack social media application built with React, Vite, Tailwind CSS on the frontend and Express, MongoDB, Cloudinary on the backend.

## Project structure

- `backend/` - Express API server
- `frontend/` - React client built with Vite

## Features

- User registration and login
- JWT-based authentication
- Create, view, like, and delete posts
- Add comments to posts
- User profiles with follow/unfollow
- Profile editing with avatar and cover image support
- Explore feed and user suggestions
- Dark mode support in the frontend

## Tech stack

### Backend

- Node.js
- Express
- MongoDB / Mongoose
- JSON Web Tokens
- bcryptjs
- Cloudinary image upload support
- CORS

### Frontend

- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Hot Toast
- Framer Motion
- Lucide React

## Prerequisites

- Node.js 18+ installed
- MongoDB instance or MongoDB Atlas cluster
- Cloudinary account for image upload support

## Setup

### Backend

1. Open a terminal in `backend/`
2. Install dependencies:

```bash
cd backend
npm install
```

3. Create a `.env` file with the following values:

```env
MONGO_URI=your-mongo-connection-string
JWT_SECRET=your-jwt-secret
PORT=5001
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

> Note: The frontend defaults to `VITE_API_BASE_URL=http://127.0.0.1:5001/api`, so either set `PORT=5001` in the backend or update the frontend env accordingly.

4. Start the backend:

```bash
npm run dev
```

### Frontend

1. Open a terminal in `frontend/`
2. Install dependencies:

```bash
cd frontend
npm install
```

3. (Optional) Create a `.env` file in `frontend/` to override the API base URL:

```env
VITE_API_BASE_URL=http://127.0.0.1:5001/api
```

4. Start the frontend:

```bash
npm run dev
```

## Running the app

- Backend API: `http://127.0.0.1:5001` (or your configured `PORT`)
- Frontend app: the Vite dev server URL shown in the terminal, typically `http://localhost:5173`

## Important endpoints

- `POST /api/auth/register` - register new user
- `POST /api/auth/login` - login
- `GET /api/auth/me` - get current user
- `GET /api/posts` - fetch latest posts
- `POST /api/posts` - create a post
- `PUT /api/posts/like/:id` - like/unlike a post
- `POST /api/comments/:postId` - add a comment
- `GET /api/comments/:postId` - get comments for a post
- `PUT /api/users/profile` - update profile
- `PUT /api/users/follow/:id` - follow/unfollow a user

## Notes

- The frontend stores the auth token in `localStorage` and automatically attaches it to API requests.
- The backend uses Cloudinary for image uploads and requires valid Cloudinary credentials.
- If the app is not connecting, verify that the backend port and `VITE_API_BASE_URL` match.

## License

This project is provided as-is for learning and development.
