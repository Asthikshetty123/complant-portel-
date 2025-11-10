#!/usr/bin/env node

const crypto = require('crypto');

console.log('🔐 Deployment Preparation Script');
console.log('==============================');
console.log('');
console.log('This script will help you prepare the environment variables for deployment.');
console.log('');

// Generate a secure JWT secret
const jwtSecret = crypto.randomBytes(32).toString('hex');
console.log('✅ Generated Secure JWT Secret:');
console.log(jwtSecret);
console.log('');

console.log('📋 Environment Variables for Render Deployment:');
console.log('---------------------------------------------');
console.log('');
console.log('Add these environment variables in your Render dashboard:');
console.log('');
console.log('# MongoDB Configuration');
console.log('MONGO_URI=your_mongodb_connection_string_here');
console.log('');
console.log('# JWT Configuration');
console.log(`JWT_SECRET=${jwtSecret}`);
console.log('');
console.log('# Server Configuration');
console.log('PORT=3000');
console.log('');
console.log('# Admin Configuration');
console.log('ADMIN_EMAIL=your_admin_email@example.com');
console.log('ADMIN_PASSWORD=your_secure_admin_password');
console.log('');

console.log('📝 Instructions:');
console.log('---------------');
console.log('1. Replace "your_mongodb_connection_string_here" with your actual MongoDB connection string');
console.log('2. Replace "your_admin_email@example.com" with your desired admin email');
console.log('3. Replace "your_secure_admin_password" with a strong password for your admin account');
console.log('4. Copy these values to your Render environment variables configuration');
console.log('');

console.log('⚠️  Important Security Notes:');
console.log('--------------------------');
console.log('- Never commit sensitive information like passwords or API keys to your repository');
console.log('- Store your JWT secret securely');
console.log('- Use strong, unique passwords for your admin account');
console.log('- Make sure your MongoDB connection string is properly secured');