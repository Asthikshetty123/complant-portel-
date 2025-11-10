#!/usr/bin/env node

/**
 * Simple deployment helper script for the Complaint Portal backend
 * This script provides guidance for deploying to various platforms
 */

console.log('Complaint Portal Backend Deployment Helper');
console.log('=========================================');
console.log('');
console.log('To deploy your backend, you have several options:');
console.log('');
console.log('1. Render.com (Recommended for beginners):');
console.log('   - Go to https://render.com and create an account');
console.log('   - Create a new Web Service');
console.log('   - Connect your GitHub repository or upload your code');
console.log('   - Set the build command to: npm install');
console.log('   - Set the start command to: npm run start:prod');
console.log('   - Add these environment variables:');
console.log('     * MONGO_URI=your_mongodb_connection_string');
console.log('     * JWT_SECRET=your_jwt_secret_key');
console.log('     * PORT=3000');
console.log('     * ADMIN_EMAIL=your_admin_email');
console.log('     * ADMIN_PASSWORD=your_admin_password');
console.log('');
console.log('2. Heroku:');
console.log('   - Install Heroku CLI');
console.log('   - Run: heroku create your-app-name');
console.log('   - Set environment variables with: heroku config:set KEY=VALUE');
console.log('   - Deploy with: git push heroku main');
console.log('');
console.log('3. DigitalOcean App Platform:');
console.log('   - Create an app and connect your GitHub repository');
console.log('   - Set the build command to: npm install');
console.log('   - Set the run command to: npm run start:prod');
console.log('   - Add environment variables in the dashboard');
console.log('');
console.log('After deploying your backend, update the DEPLOYED_BACKEND_URL in services/MongoDBService.ts');
console.log('to point to your deployed backend URL before building the mobile app.');