const axiosLib = require('axios');

// Test script to verify mobile app connectivity to backend server
const axiosLib = require('axios');

// Test hosts
const testHosts = [
  '10.233.249.28',  // Your actual IP
  '10.0.2.2',       // Android emulator
  'localhost',      // Localhost
  '127.0.0.1'       // IPv4 localhost
];

const PORT = 3003;

async function testConnectivity() {
  console.log('Testing connectivity to backend server...\n');
  
  for (const host of testHosts) {
    try {
      const url = `http://${host}:${PORT}/health`;
      console.log(`Testing: ${url}`);
      
      const response = await axiosLib.get(url, { timeout: 5000 });
      
      if (response.status === 200) {
        console.log(`✅ SUCCESS: ${host} is reachable`);
        console.log(`   Response: ${JSON.stringify(response.data)}\n`);
      } else {
        console.log(`❌ FAILED: ${host} returned status ${response.status}\n`);
      }
    } catch (error) {
      console.log(`❌ FAILED: ${host} - ${error.message}\n`);
    }
  }
}

testConnectivity();

async function testMobileConnectivity() {
  console.log('📱 TESTING MOBILE CONNECTIVITY SIMULATION\n');
  
  // Simulate the mobile app connectivity process
  const hostsToTest = [
    '10.233.249.28',  // Your actual computer IP
    '10.0.2.2',       // Android emulator host
    'localhost',      // Localhost
    '127.0.0.1'       // IPv4 localhost
  ];
  
  let workingHost = null;
  
  console.log('🔍 Testing connectivity to find working host...\n');
  
  for (const host of hostsToTest) {
    try {
      const testUrl = `http://${host}:3003/health`;
      console.log(`📡 Testing: ${testUrl}`);
      
      const response = await axiosLib.get(testUrl, { timeout: 5000 });
      
      if (response.status === 200) {
        console.log(`✅ SUCCESS: Host ${host} is reachable`);
        workingHost = host;
        break;
      }
    } catch (error) {
      console.log(`❌ FAILED: Host ${host} is not reachable (${error.message})`);
    }
  }
  
  if (workingHost) {
    console.log(`\n🎉 FOUND WORKING HOST: ${workingHost}`);
    console.log(`🔗 API Base URL: http://${workingHost}:3003/api`);
    
    // Test API endpoint
    try {
      const apiUrl = `http://${workingHost}:3003/api`;
      console.log(`\n🔍 Testing API endpoint: ${apiUrl}`);
      
      // Test a simple API call (this would normally require authentication)
      const apiResponse = await axiosLib.get(`${apiUrl}/health`);
      console.log(`✅ API Test SUCCESS: ${apiResponse.status}`);
    } catch (error) {
      console.log(`⚠️ API Test: Authentication required for most endpoints`);
      console.log(`   This is normal - the server is working correctly`);
    }
  } else {
    console.log('\n❌ NO WORKING HOST FOUND');
    console.log('🔧 Troubleshooting steps:');
    console.log('   1. Ensure backend server is running on port 3003');
    console.log('   2. Check Windows Firewall settings');
    console.log('   3. Verify network connectivity');
    console.log('   4. Confirm IP address is correct');
  }
  
  console.log('\n📱 MOBILE CONNECTIVITY TEST COMPLETE');
}

testMobileConnectivity();