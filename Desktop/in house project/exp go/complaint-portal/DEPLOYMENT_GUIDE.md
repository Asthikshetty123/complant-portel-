# Deployment Guide for Complaint Portal

This guide will help you deploy both the backend API server and the frontend mobile app.

## Prerequisites

1. Expo account (https://expo.dev/signup)
2. Hosting account for backend (e.g., Render, Heroku, etc.)
3. MongoDB Atlas account (or your own MongoDB instance)

## Backend Deployment

### 1. Prepare Environment Variables

Before deploying your backend, make sure you have these environment variables:
- `MONGO_URI` - Your MongoDB connection string
- `JWT_SECRET` - Your JWT secret key
- `PORT` - Port for your server (usually 3000 or provided by hosting service)
- `ADMIN_EMAIL` - Admin email for the application
- `ADMIN_PASSWORD` - Admin password for the application

### 2. Deploy to Render (Recommended)

1. Go to https://render.com and create an account
2. Create a new Web Service
3. Connect your GitHub repository or upload your code
4. Set the build command to: `npm install`
5. Set the start command to: `npm start` or `node server.js`
6. Add your environment variables in the dashboard
7. Deploy!

### 3. Update Mobile App Configuration

After deploying your backend, you need to update the mobile app to point to your deployed backend:

1. Open [services/MongoDBService.ts](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/services/MongoDBService.ts#L11-L11)
2. Update the `DEPLOYED_BACKEND_URL` constant to your deployed backend URL:
   ```typescript
   const DEPLOYED_BACKEND_URL = 'https://your-backend-app.onrender.com'; // Replace with your actual URL
   ```

## Frontend Deployment (Expo App)

### 1. Log in to Expo

```bash
npx eas login
```

Use your Expo credentials when prompted.

### 2. Configure the Project

```bash
npx eas build:configure
```

### 3. Build for Production

For Android:
```bash
npx eas build --platform android --profile production
```

For iOS:
```bash
npx eas build --platform ios --profile production
```

For both platforms:
```bash
npx eas build --platform all --profile production
```

### 4. Submit to App Stores (Optional)

After building, you can submit to app stores:
```bash
npx eas submit --platform android
```

## Important Notes

1. Make sure your MongoDB database is accessible from your deployed backend
2. Update CORS settings in your backend if needed
3. Test your deployed backend with tools like Postman before updating the mobile app
4. The mobile app will automatically use the deployed backend URL when built in production mode

## Troubleshooting

### Backend Issues
- Check environment variables are correctly set
- Verify MongoDB connection string
- Check server logs for errors

### Mobile App Issues
- Ensure `DEPLOYED_BACKEND_URL` is correctly set
- Check network connectivity on device
- Verify API endpoints are accessible