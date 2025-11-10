#!/usr/bin/env node

console.log('🚀 Hosting Your Complaint Portal Application');
console.log('=========================================');
console.log('');

console.log('Your application has two parts that need to be hosted separately:');
console.log('1. Backend API Server (Node.js)');
console.log('2. Frontend Mobile App (Expo/React Native)');
console.log('');

// Backend Hosting
console.log('🔧 STEP 1: HOST YOUR BACKEND ON RENDER');
console.log('-------------------------------------');
console.log('1. Go to https://render.com and create an account');
console.log('2. Click "New" and select "Web Service"');
console.log('3. Connect your GitHub repository (or upload your code)');
console.log('4. Set the following configuration:');
console.log('   - Build command: npm install');
console.log('   - Start command: npm run start:prod');
console.log('   - Environment variables (add in the dashboard):');
console.log('     * MONGO_URI=your_mongodb_connection_string');
console.log('     * JWT_SECRET=your_jwt_secret_key');
console.log('     * PORT=3000');
console.log('     * ADMIN_EMAIL=your_admin_email');
console.log('     * ADMIN_PASSWORD=your_admin_password');
console.log('5. Click "Create Web Service"');
console.log('6. Wait for deployment to complete (this may take a few minutes)');
console.log('7. Copy the deployed URL (it will look like https://your-app-name.onrender.com)');
console.log('');

// Update Frontend Configuration
console.log('📱 STEP 2: UPDATE YOUR MOBILE APP CONFIGURATION');
console.log('----------------------------------------------');
console.log('1. Open services/MongoDBService.ts in your code editor');
console.log('2. Find the line:');
console.log('   const DEPLOYED_BACKEND_URL = \'https://YOUR-DEPLOYED-BACKEND-URL-HERE.onrender.com\';');
console.log('3. Replace it with your actual deployed backend URL:');
console.log('   const DEPLOYED_BACKEND_URL = \'https://your-actual-app-name.onrender.com\';');
console.log('');

// Frontend Hosting
console.log('📲 STEP 3: HOST YOUR MOBILE APP ON EXPO');
console.log('---------------------------------------');
console.log('1. Make sure you have updated the DEPLOYED_BACKEND_URL in MongoDBService.ts');
console.log('2. Run the following command to build and deploy your app:');
console.log('   npx eas build --platform all --profile production');
console.log('3. Wait for the build to complete (this may take 10-20 minutes)');
console.log('4. Once complete, you\'ll get links to download your Android/iOS apps');
console.log('');

console.log('✅ HOSTING COMPLETE!');
console.log('-------------------');
console.log('Your application is now hosted:');
console.log('- Backend: https://your-app-name.onrender.com');
console.log('- Mobile App: Available through Expo Go app or as downloadable APK/IPA files');
console.log('');

console.log('⚠️  IMPORTANT NOTES:');
console.log('-------------------');
console.log('1. Make sure your MongoDB database is accessible from Render');
console.log('2. Test your backend by visiting: https://your-app-name.onrender.com/health');
console.log('3. After deploying, test your mobile app to ensure it connects to the backend');
console.log('4. If you encounter issues, check the logs on Render dashboard');