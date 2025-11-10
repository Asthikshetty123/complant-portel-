#!/usr/bin/env node

/**
 * Simple Expo deployment helper script for the Complaint Portal mobile app
 * This script provides guidance for deploying to Expo
 */

console.log('Complaint Portal Expo Deployment Helper');
console.log('======================================');
console.log('');
console.log('Before deploying to Expo, make sure you have:');
console.log('1. Updated the DEPLOYED_BACKEND_URL in services/MongoDBService.ts');
console.log('2. Created an Expo account at https://expo.dev/signup');
console.log('3. Installed EAS CLI: npm install -g eas-cli');
console.log('');
console.log('Deployment steps:');
console.log('');
console.log('1. Log in to Expo:');
console.log('   npx eas login');
console.log('');
console.log('2. Configure your project:');
console.log('   npx eas build:configure');
console.log('');
console.log('3. Build for production:');
console.log('   For Android: npx eas build --platform android --profile production');
console.log('   For iOS: npx eas build --platform ios --profile production');
console.log('   For both: npx eas build --platform all --profile production');
console.log('');
console.log('4. Submit to app stores (optional):');
console.log('   npx eas submit --platform android');
console.log('');
console.log('Note: Make sure your backend is deployed and accessible before building the mobile app.');