const axios = require('axios');

async function testMobileConnection() {
  console.log('📱 MOBILE CONNECTION SIMULATION TEST\n');
  
  // Test the exact sequence the mobile app should follow
  const hostsToTest = [
    '10.233.249.28',  // Your actual IP (should work)
    '10.0.2.2',       // Android emulator (might not work in your setup)
    'localhost',      // Localhost
    '127.0.0.1'       // IPv4 localhost
  ];
  
  console.log('🔍 Testing connectivity sequence...\n');
  
  let workingHost = null;
  let apiBaseUrl = null;
  
  // Step 1: Try current host first (your actual IP)
  console.log('STEP 1: Testing initial host...');
  const initialHost = '10.233.249.28';
  try {
    const testUrl = `http://${initialHost}:3003/health`;
    console.log(`📡 Testing: ${testUrl}`);
    const response = await axios.get(testUrl, { timeout: 5000 });
    if (response.status === 200) {
      console.log(`✅ SUCCESS: ${response.data.message}`);
      workingHost = initialHost;
      apiBaseUrl = `http://${workingHost}:3003/api`;
    }
  } catch (error) {
    console.log(`❌ FAILED: ${error.message}`);
  }
  
  // Step 2: Try fallback hosts if initial failed
  if (!workingHost) {
    console.log('\nSTEP 2: Testing fallback hosts...');
    for (const fallbackHost of hostsToTest) {
      if (fallbackHost === initialHost) continue; // Skip already tested
      
      try {
        const fallbackUrl = `http://${fallbackHost}:3003/health`;
        console.log(`📡 Testing fallback: ${fallbackUrl}`);
        const response = await axios.get(fallbackUrl, { timeout: 5000 });
        if (response.status === 200) {
          console.log(`✅ SUCCESS: ${response.data.message}`);
          workingHost = fallbackHost;
          apiBaseUrl = `http://${workingHost}:3003/api`;
          break;
        }
      } catch (error) {
        console.log(`❌ FAILED: ${error.message}`);
      }
    }
  }
  
  // Step 3: Results
  if (workingHost && apiBaseUrl) {
    console.log(`\n🎉 CONNECTION SUCCESSFUL!`);
    console.log(`🏠 Working Host: ${workingHost}`);
    console.log(`🔗 API Base URL: ${apiBaseUrl}`);
    
    // Test a simple API call
    try {
      console.log('\n🔍 Testing API connectivity...');
      const apiResponse = await axios.get(`${apiBaseUrl}/health`, { timeout: 5000 });
      console.log(`✅ API Test SUCCESS: ${apiResponse.data.message}`);
    } catch (error) {
      console.log(`⚠️ API Test requires authentication for most endpoints`);
    }
  } else {
    console.log('\n❌ CONNECTION FAILED');
    console.log('🔧 Troubleshooting steps:');
    console.log('   1. Ensure backend server is running on port 3003');
    console.log('   2. Check Windows Firewall settings');
    console.log('   3. Verify network connectivity');
    console.log('   4. Confirm IP address is correct');
  }
  
  console.log('\n📱 MOBILE CONNECTION TEST COMPLETE');
}

testMobileConnection();