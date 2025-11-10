#!/usr/bin/env node

const { execSync } = require('child_process');

console.log('🚀 Complaint Portal - Deployment and Hosting Script');
console.log('==================================================\n');

console.log('This script will guide you through deploying both the backend and frontend of your application.\n');

// Step 1: Deploy Backend to Render
console.log('🔧 STEP 1: DEPLOY YOUR BACKEND TO RENDER');
console.log('----------------------------------------');
console.log('1. Go to https://render.com and log in or create an account');
console.log('2. Click "New" and select "Web Service"');
console.log('3. Connect your GitHub repository (or upload your code)');
console.log('4. Set the following configuration:');
console.log('   - Build command: npm install');
console.log('   - Start command: npm run start:prod');
console.log('   - Environment variables (add these in the dashboard):');
console.log('     * MONGO_URI=your_mongodb_connection_string');
console.log('     * JWT_SECRET=your_jwt_secret_key');
console.log('     * PORT=3000');
console.log('     * ADMIN_EMAIL=your_admin_email');
console.log('     * ADMIN_PASSWORD=your_admin_password');
console.log('5. Click "Create Web Service" and wait for deployment to complete\n');

// Step 2: Get Deployed Backend URL
console.log('🔗 STEP 2: GET YOUR DEPLOYED BACKEND URL');
console.log('----------------------------------------');
console.log('1. After deployment completes on Render, copy the URL (it will look like https://your-app-name.onrender.com)');
console.log('2. Open services/MongoDBService.ts in your code editor');
console.log('3. Find the line: const DEPLOYED_BACKEND_URL = \'https://YOUR-DEPLOYED-BACKEND-URL-HERE.onrender.com\';');
console.log('4. Replace the placeholder with your actual deployed backend URL\n');

// Step 3: Deploy Frontend to Expo
console.log('📱 STEP 3: DEPLOY YOUR FRONTEND TO EXPO');
console.log('----------------------------------------');
console.log('1. Make sure you have updated the DEPLOYED_BACKEND_URL in services/MongoDBService.ts');
console.log('2. Run the following commands in your terminal:\n');

console.log('   # Build for production (Android and iOS)');
console.log('   npx eas build --platform all --profile production\n');

console.log('   # Optional: Submit to app stores');
console.log('   npx eas submit --platform android\n');

console.log('✅ DEPLOYMENT COMPLETE!');
console.log('----------------------');
console.log('Your application should now be deployed with:');
console.log('- Backend running on Render');
console.log('- Frontend available through Expo\n');

console.log('📝 NEXT STEPS:');
console.log('-------------');
console.log('1. Test your deployed backend by visiting your Render URL');
console.log('2. Install your mobile app using the Expo Go app and the QR code from EAS');
console.log('3. Verify that the mobile app can communicate with your deployed backend\n');

console.log('For detailed instructions, check the HOSTING_INSTRUCTIONS.md file in your project.');