# Hosting Checklist

Follow this checklist to host your Complaint Portal application.

## Prerequisites
- [ ] Expo account (https://expo.dev/signup)
- [ ] Render.com account (https://render.com)
- [ ] MongoDB Atlas account or your own MongoDB instance
- [ ] EAS CLI installed (`npm install -g eas-cli`)

## Backend Hosting (Render.com)

### 1. Prepare Environment Variables
- [ ] `MONGO_URI` - Your MongoDB connection string
- [ ] `JWT_SECRET` - Your JWT secret key (generated with `npm run generate:jwt`)
- [ ] `PORT` - 3000
- [ ] `ADMIN_EMAIL` - Admin email for the application
- [ ] `ADMIN_PASSWORD` - Admin password for the application

### 2. Deploy to Render
- [ ] Go to https://render.com and log in
- [ ] Click "New" and select "Web Service"
- [ ] Connect your GitHub repository (or upload your code)
- [ ] Set configuration:
  - Build command: `npm install`
  - Start command: `npm run start:prod`
- [ ] Add environment variables from step 1
- [ ] Click "Create Web Service"
- [ ] Wait for deployment to complete
- [ ] Copy the deployed URL (e.g., https://your-app-name.onrender.com)

## Mobile App Configuration

### 3. Update Backend URL
- [ ] Open [services/MongoDBService.ts](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/services/MongoDBService.ts#L11-L11)
- [ ] Find the line with `const DEPLOYED_BACKEND_URL = 'https://YOUR-DEPLOYED-BACKEND-URL-HERE.onrender.com';`
- [ ] Replace with your actual deployed backend URL:
  ```typescript
  const DEPLOYED_BACKEND_URL = 'https://your-actual-app-name.onrender.com'; // Your Render URL
  ```

## Frontend Hosting (Expo)

### 4. Build Mobile App
- [ ] Make sure you've updated the DEPLOYED_BACKEND_URL
- [ ] Run: `npx eas build --platform all --profile production`
- [ ] Wait for builds to complete
- [ ] Download and test the built applications

## Testing

### 5. Verify Deployment
- [ ] Test backend health endpoint: `https://your-app-name.onrender.com/health`
- [ ] Install mobile app using Expo Go and test login
- [ ] Verify all user roles work correctly
- [ ] Test complaint creation and management

## Helpful Commands

- `npm run host` - Show hosting instructions
- `npm run prepare:deploy` - Generate environment variables
- `npm run verify` - Verify deployment
- `npm run generate:jwt` - Generate secure JWT secret

## Troubleshooting

### Common Issues
- **Backend not accessible**: Check environment variables and Render logs
- **Mobile app can't connect**: Verify DEPLOYED_BACKEND_URL is correct
- **Login issues**: Check that admin user was created successfully
- **Slow responses**: Check MongoDB connection and queries

### Need Help?
- Run `npm run host` for deployment guidance
- Run `npm run verify` for testing guidance