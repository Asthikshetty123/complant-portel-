#!/usr/bin/env node

/**
 * Simple script to test if your deployed backend is working
 * Run this after deploying your backend to Render or another platform
 */

console.log('🧪 Testing Deployed Backend');
console.log('==========================');
console.log('');
console.log('Before running this test:');
console.log('1. Deploy your backend to Render or another platform');
console.log('2. Update the DEPLOYED_BACKEND_URL in services/MongoDBService.ts');
console.log('3. Copy your deployed backend URL');
console.log('');
console.log('To test your deployed backend:');
console.log('');
console.log('1. Open your browser and visit:');
console.log('   YOUR_DEPLOYED_BACKEND_URL/health');
console.log('   (Example: https://your-app-name.onrender.com/health)');
console.log('');
console.log('2. You should see a JSON response like:');
console.log('   {');
console.log('     "status": "OK",');
console.log('     "timestamp": "2023-...",');
console.log('     "message": "Server is running"');
console.log('   }');
console.log('');
console.log('3. If you see this response, your backend is deployed correctly!');
console.log('');
console.log('If you get an error:');
console.log('- Check that your Render deployment completed successfully');
console.log('- Verify your environment variables are set correctly');
console.log('- Check the Render logs for any error messages');