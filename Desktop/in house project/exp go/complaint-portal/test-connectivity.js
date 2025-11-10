const axios = require('axios');

async function testConnectivity() {
  console.log('📡 TESTING CONNECTIVITY TO BACKEND SERVER\n');
  
  // Test with the correct IP address
  const testUrls = [
    'http://10.233.249.28:3003/health',
    'http://localhost:3003/health',
    'http://127.0.0.1:3003/health'
  ];
  
  for (const url of testUrls) {
    try {
      console.log(`Testing: ${url}`);
      const response = await axios.get(url, { timeout: 5000 });
      console.log(`✅ SUCCESS: ${response.status} - ${response.data.message}`);
    } catch (error) {
      console.log(`❌ FAILED: ${error.message}`);
    }
    console.log(''); // Empty line for readability
  }
  
  console.log('🎉 CONNECTIVITY TEST COMPLETE');
}

testConnectivity();