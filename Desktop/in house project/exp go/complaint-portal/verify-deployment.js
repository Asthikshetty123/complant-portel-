#!/usr/bin/env node

console.log('✅ Deployment Verification Script');
console.log('==============================');
console.log('');
console.log('Use this script to verify your deployment is working correctly.');
console.log('');

console.log('🔧 Step 1: Verify Backend Deployment');
console.log('-----------------------------------');
console.log('1. Open your browser and visit your deployed backend URL:');
console.log('   https://your-app-name.onrender.com/health');
console.log('');
console.log('2. You should see a JSON response like:');
console.log('   {');
console.log('     "status": "OK",');
console.log('     "timestamp": "2023-...",');
console.log('     "message": "Server is running"');
console.log('   }');
console.log('');

console.log('📱 Step 2: Verify Mobile App Configuration');
console.log('----------------------------------------');
console.log('1. Make sure you have updated the DEPLOYED_BACKEND_URL in services/MongoDBService.ts');
console.log('2. Check that the URL matches your deployed backend:');
console.log('   const DEPLOYED_BACKEND_URL = \'https://your-app-name.onrender.com\';');
console.log('');

console.log('🚀 Step 3: Build and Deploy Mobile App');
console.log('-------------------------------------');
console.log('1. Run the following command to build your mobile app:');
console.log('   npx eas build --platform all --profile production');
console.log('');
console.log('2. After the build completes, you will receive links to download your app');
console.log('');

console.log('🧪 Step 4: Test Your Deployed Application');
console.log('----------------------------------------');
console.log('1. Download and install your mobile app');
console.log('2. Try logging in with the default admin credentials:');
console.log('   Email: asthikshetty9999@gmail.com');
console.log('   Password: Asthik@9901');
console.log('3. Verify that you can create complaints, view dashboards, etc.');
console.log('');

console.log('⚠️  Troubleshooting Tips:');
console.log('----------------------');
console.log('- If the backend health check fails, check your Render logs');
console.log('- If the mobile app cannot connect, verify the DEPLOYED_BACKEND_URL');
console.log('- If login fails, check that your environment variables are set correctly on Render');
console.log('- If features are missing, make sure all environment variables are properly configured');