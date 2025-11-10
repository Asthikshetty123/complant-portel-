const axios = require('axios');

async function testMobileLogin() {
  console.log('🔐 TESTING MOBILE LOGIN FUNCTIONALITY\n');
  
  // Use the correct IP address
  const baseUrl = 'http://10.233.249.28:3003/api';
  
  console.log(`🔗 Using API Base URL: ${baseUrl}`);
  
  try {
    console.log('\n🔍 Testing login endpoint...');
    const loginResponse = await axios.post(`${baseUrl}/login`, {
      email: 'asthikshetty9999@gmail.com',
      password: 'Asthik@9901'
    });
    
    console.log('✅ LOGIN SUCCESSFUL!');
    console.log(`📧 Email: ${loginResponse.data.user.email}`);
    console.log(`🏷️ Role: ${loginResponse.data.user.role}`);
    console.log(`🔐 Token Length: ${loginResponse.data.token.length} characters`);
    
    // Test authenticated endpoint
    console.log('\n🔍 Testing authenticated endpoint...');
    const authResponse = await axios.get(`${baseUrl}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${loginResponse.data.token}`
      }
    });
    
    console.log('✅ AUTHENTICATED REQUEST SUCCESSFUL!');
    console.log(`👤 User: ${authResponse.data.name || authResponse.data.fullName}`);
    console.log(`🆔 User ID: ${authResponse.data._id}`);
    
  } catch (error) {
    if (error.response) {
      console.log(`❌ ERROR: ${error.response.status} - ${error.response.data.message}`);
    } else {
      console.log(`❌ ERROR: ${error.message}`);
    }
    
    console.log('\n🔧 Troubleshooting steps:');
    console.log('   1. Ensure backend server is running');
    console.log('   2. Verify admin credentials are correct');
    console.log('   3. Check network connectivity');
    console.log('   4. Confirm IP address and port are correct');
  }
  
  console.log('\n🔐 MOBILE LOGIN TEST COMPLETE');
}

testMobileLogin();