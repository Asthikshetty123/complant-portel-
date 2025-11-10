const axios = require('axios');

async function debugLogin() {
  console.log('🔍 Debugging Login Process...\n');
  
  try {
    // Step 1: Test backend connectivity
    console.log('1️⃣ Testing Backend Connectivity...');
    const healthCheck = await axios.get('http://localhost:3003/health');
    console.log('   ✅ Backend Health:', healthCheck.data.status);
    
    // Step 2: Test login endpoint
    console.log('\n2️⃣ Testing Login Endpoint...');
    const loginResponse = await axios.post('http://localhost:3003/api/login', {
      email: 'asthikshetty9999@gmail.com',
      password: 'Asthik@9901'
    });
    
    console.log('   ✅ Login Successful');
    console.log('   🆔 User ID:', loginResponse.data.user._id);
    console.log('   👤 Email:', loginResponse.data.user.email);
    console.log('   🔐 Token Length:', loginResponse.data.token.length);
    
    // Step 3: Test authenticated request
    console.log('\n3️⃣ Testing Authenticated Request...');
    const profileResponse = await axios.get('http://localhost:3003/api/auth/me', {
      headers: {
        'Authorization': `Bearer ${loginResponse.data.token}`
      }
    });
    
    console.log('   ✅ Profile Request Successful');
    console.log('   📋 User Name:', profileResponse.data.name || profileResponse.data.fullName);
    console.log('   🏷️  Role:', profileResponse.data.role);
    
    console.log('\n🎉 ALL DEBUG TESTS PASSED!');
    console.log('✅ Backend is working correctly');
    console.log('✅ Authentication is functioning');
    console.log('✅ The issue is likely in the frontend Expo app');
    
  } catch (error) {
    console.error('❌ DEBUG FAILED:', error.message);
    if (error.response) {
      console.error('   📊 Status:', error.response.status);
      console.error('   📋 Response:', JSON.stringify(error.response.data, null, 2));
    }
    
    console.log('\n🔧 Troubleshooting Steps:');
    console.log('   1. Check if backend server is running on port 3003');
    console.log('   2. Verify MongoDB connection');
    console.log('   3. Confirm admin credentials in .env file');
    console.log('   4. Check network connectivity between devices');
  }
}

debugLogin();