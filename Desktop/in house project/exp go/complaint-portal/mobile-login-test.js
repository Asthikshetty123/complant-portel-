const axios = require('axios');

async function testMobileLogin() {
  console.log('🔐 MOBILE LOGIN TEST WITH CORRECT CONFIGURATION\n');
  
  // Use the correct IP address that we've configured
  const baseUrl = 'http://10.233.249.28:3003/api';
  
  console.log(`🔗 Using API Base URL: ${baseUrl}`);
  
  try {
    console.log('\n🔍 Testing login endpoint...');
    const loginResponse = await axios.post(`${baseUrl}/login`, {
      email: 'asthikshetty9999@gmail.com',
      password: 'Asthik@9901'
    }, {
      timeout: 10000 // Increase timeout for mobile testing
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
      },
      timeout: 10000
    });
    
    console.log('✅ AUTHENTICATED REQUEST SUCCESSFUL!');
    console.log(`👤 User: ${authResponse.data.name || authResponse.data.fullName}`);
    console.log(`🆔 User ID: ${authResponse.data._id}`);
    
    // Test complaints endpoint
    console.log('\n🔍 Testing complaints endpoint...');
    const complaintsResponse = await axios.get(`${baseUrl}/complaints`, {
      headers: {
        'Authorization': `Bearer ${loginResponse.data.token}`
      },
      timeout: 10000
    });
    
    console.log('✅ COMPLAINTS REQUEST SUCCESSFUL!');
    console.log(`📋 Number of complaints: ${complaintsResponse.data.length}`);
    
  } catch (error) {
    if (error.response) {
      console.log(`❌ ERROR: ${error.response.status} - ${error.response.data.message}`);
    } else {
      console.log(`❌ ERROR: ${error.message}`);
    }
    
    console.log('\n🔧 Troubleshooting steps:');
    console.log('   1. Ensure backend server is running on port 3003');
    console.log('   2. Verify admin credentials are correct');
    console.log('   3. Check network connectivity');
    console.log('   4. Confirm IP address and port are correct');
    console.log('   5. Check Windows Firewall settings');
  }
  
  console.log('\n🔐 MOBILE LOGIN TEST COMPLETE');
}

testMobileLogin();