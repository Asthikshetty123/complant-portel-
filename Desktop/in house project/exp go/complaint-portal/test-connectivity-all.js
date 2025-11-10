const axios = require('axios');

// Test all connectivity endpoints
async function testAllConnectivity() {
  console.log('📡 TESTING ALL CONNECTIVITY ENDPOINTS\n');
  
  const endpoints = [
    'http://localhost:3003/health',
    'http://127.0.0.1:3003/health',
    'http://0.0.0.0:3003/health'
  ];
  
  for (const endpoint of endpoints) {
    try {
      console.log(`Testing ${endpoint}...`);
      const response = await axios.get(endpoint, { timeout: 5000 });
      if (response.status === 200) {
        console.log(`✅ SUCCESS: ${endpoint} is accessible`);
        console.log(`   Status: ${response.status}`);
        console.log(`   Message: ${response.data.message}`);
      } else {
        console.log(`⚠️  WARNING: ${endpoint} returned status ${response.status}`);
      }
    } catch (error) {
      console.log(`❌ FAILED: ${endpoint} is not accessible`);
      console.log(`   Error: ${error.message}`);
    }
    console.log(''); // Empty line for readability
  }
  
  console.log('🎉 CONNECTIVITY TESTING COMPLETE!');
}

testAllConnectivity();