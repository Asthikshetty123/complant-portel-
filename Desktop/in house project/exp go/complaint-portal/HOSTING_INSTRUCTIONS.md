# Hosting Instructions for Complaint Portal

## Overview

Your Complaint Portal application consists of two separate components that need to be hosted independently:

1. **Backend API Server** - Node.js + Express.js + MongoDB
2. **Frontend Mobile App** - Expo React Native

## Step-by-Step Hosting Process

### Step 1: Deploy the Backend Server

1. **Choose a hosting platform**:
   - Render.com (recommended for beginners)
   - Heroku
   - DigitalOcean
   - AWS

2. **Prepare your environment variables**:
   - `MONGO_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Your JWT secret key
   - `PORT` - Usually 3000 or as specified by your hosting provider
   - `ADMIN_EMAIL` - Admin email for the application
   - `ADMIN_PASSWORD` - Admin password for the application

3. **Deploy to Render.com (Recommended)**:
   - Go to https://render.com and create an account
   - Create a new Web Service
   - Connect your GitHub repository or upload your code
   - Set the build command to: `npm install`
   - Set the start command to: `npm run start:prod`
   - Add your environment variables in the dashboard

### Step 2: Update Mobile App Configuration

Before building your mobile app, you need to update the backend URL:

1. Open [services/MongoDBService.ts](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/services/MongoDBService.ts#L11-L11)
2. Find the line with `const DEPLOYED_BACKEND_URL = 'http://localhost:3003';`
3. Update it to your deployed backend URL:
   ```typescript
   const DEPLOYED_BACKEND_URL = 'https://your-backend-app.onrender.com'; // Replace with your actual URL
   ```

### Step 3: Deploy the Mobile App to Expo

1. **Install EAS CLI** (if not already installed):
   ```bash
   npm install -g eas-cli
   ```

2. **Log in to Expo**:
   ```bash
   npx eas login
   ```

3. **Configure your project**:
   ```bash
   npx eas build:configure
   ```

4. **Build for production**:
   ```bash
   # For Android
   npx eas build --platform android --profile production
   
   # For iOS
   npx eas build --platform ios --profile production
   
   # For both platforms
   npx eas build --platform all --profile production
   ```

## Helpful Scripts

We've included helper scripts to guide you through the process:

1. **Backend deployment helper**:
   ```bash
   npm run deploy:backend
   ```

2. **Expo deployment helper**:
   ```bash
   npm run deploy:expo
   ```

## Important Notes

1. **MongoDB Connection**: Make sure your MongoDB database is accessible from your deployed backend server.

2. **CORS Configuration**: Your backend server already has CORS enabled, but you may need to adjust settings based on your hosting environment.

3. **Environment Variables**: Never commit sensitive information like passwords or API keys to your repository.

4. **Testing**: Test your deployed backend with tools like Postman before updating the mobile app.

## Troubleshooting

### Backend Issues
- Check environment variables are correctly set
- Verify MongoDB connection string
- Check server logs for errors

### Mobile App Issues
- Ensure `DEPLOYED_BACKEND_URL` is correctly set
- Check network connectivity on device
- Verify API endpoints are accessible

## Next Steps

1. Deploy your backend server
2. Update the `DEPLOYED_BACKEND_URL` in [services/MongoDBService.ts](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/services/MongoDBService.ts#L11-L11)
3. Build and deploy your mobile app to Expo
4. Test the complete application

For detailed instructions, refer to [DEPLOYMENT_GUIDE.md](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/DEPLOYMENT_GUIDE.md) and [HOW_TO_RUN.md](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/HOW_TO_RUN.md).