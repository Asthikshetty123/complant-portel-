#!/usr/bin/env node

/**
 * Simple script to generate a secure JWT secret
 * Run this to generate a secure JWT secret for your deployment
 */

const crypto = require('crypto');

console.log('🔐 JWT Secret Generator');
console.log('=====================');
console.log('');
console.log('Your secure JWT secret:');
const jwtSecret = crypto.randomBytes(32).toString('hex');
console.log(jwtSecret);
console.log('');
console.log('Use this value for your JWT_SECRET environment variable when deploying to Render.');
console.log('');
console.log('Example .env configuration:');
console.log('--------------------------');
console.log(`MONGO_URI=your_mongodb_connection_string`);
console.log(`JWT_SECRET=${jwtSecret}`);
console.log(`PORT=3000`);
console.log(`ADMIN_EMAIL=your_admin_email@example.com`);
console.log(`ADMIN_PASSWORD=your_secure_admin_password`);