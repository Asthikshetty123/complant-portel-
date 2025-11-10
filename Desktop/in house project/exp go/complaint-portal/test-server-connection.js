const axios = require('axios');

// Set a shorter timeout for faster feedback
axios.defaults.timeout = 5000;

async function testServerConnection() {
  console.log('📡 Testing Server Connection...\n');
  
  try {
    // Test basic server connectivity
    console.log('🔍 Testing http://localhost:3003/health...');
    const response = await axios.get('http://localhost:3003/health');
    console.log('✅ Server is running');
    console.log(`📊 Status: ${response.data.status}`);
    console.log(`🕒 Server Time: ${response.data.time}`);
    
    // Test API root endpoint
    try {
      console.log('\n🔍 Testing http://localhost:3003/...');
      const apiResponse = await axios.get('http://localhost:3003/');
      console.log('✅ API Root Endpoint Accessible');
      console.log(`📄 Message: ${apiResponse.data.message}`);
    } catch (apiError) {
      console.log('⚠️ API Root Endpoint Test Skipped');
    }
    
    console.log('\n🎉 Server connection test completed successfully!');
    console.log('\n📝 Next steps:');
    console.log('   Run "npm run test-roles" to test all user roles');
    console.log('   Run "npm run test-comprehensive" for detailed testing');
    console.log('   Run "npm run test-screens" to verify mobile app screens');
    
  } catch (error) {
    console.log('❌ Server connection failed');
    console.log(`   Error: ${error.message}`);
    
    // Provide more specific error information
    if (error.code === 'ECONNREFUSED') {
      console.log('   🔧 Specific Issue: Connection refused - Server may not be running');
    } else if (error.code === 'ENOTFOUND') {
      console.log('   🔧 Specific Issue: Host not found - Check if localhost is configured correctly');
    } else if (error.code === 'ECONNABORTED') {
      console.log('   🔧 Specific Issue: Connection timeout - Server is slow to respond');
    } else if (error.code === 'EAI_AGAIN') {
      console.log('   🔧 Specific Issue: DNS lookup failed - Network connectivity issue');
    }
    
    console.log('\n🔧 Troubleshooting steps:');
    console.log('   1. Make sure the server is running (npm start)');
    console.log('   2. Check if the server is listening on port 3003');
    console.log('   3. Verify network connectivity');
    console.log('   4. Check if any firewall is blocking the connection');
    console.log('   5. Try accessing http://localhost:3003/health in your browser');
    console.log('   6. If using a different port, update the test scripts accordingly');
    
    // Try alternative localhost addresses
    console.log('\n🔄 Trying alternative addresses...');
    const alternatives = ['127.0.0.1', '[::1]'];
    
    for (const host of alternatives) {
      try {
        console.log(`   🔍 Testing http://${host}:3003/health...`);
        const altResponse = await axios.get(`http://${host}:3003/health`);
        console.log(`   ✅ Alternative address http://${host}:3003 works!`);
        console.log('   📝 Update your test scripts to use this address if needed');
        break;
      } catch (altError) {
        console.log(`   ❌ http://${host}:3003 failed: ${altError.code || altError.message}`);
      }
    }
  }
}

testServerConnection();