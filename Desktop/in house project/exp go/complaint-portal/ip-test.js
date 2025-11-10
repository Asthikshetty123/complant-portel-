const axios = require('axios');

async function testIPConnectivity() {
  console.log('🔍 IP ADDRESS CONFIGURATION CHECK\n');
  
  // Get current IP address
  const { execSync } = require('child_process');
  try {
    const ipconfigOutput = execSync('ipconfig', { encoding: 'utf8' });
    const ipv4Lines = ipconfigOutput.split('\n').filter(line => line.includes('IPv4'));
    
    console.log('🌐 CURRENT NETWORK INTERFACES:');
    ipv4Lines.forEach(line => {
      console.log(`   ${line.trim()}`);
    });
    
    // Extract the main IP address (assuming it's the first one with 10.x.x.x pattern)
    const mainIP = ipv4Lines[0]?.split(':').pop()?.trim() || '127.0.0.1';
    console.log(`\n🏠 MAIN IP ADDRESS: ${mainIP}`);
    
  } catch (error) {
    console.log('❌ Failed to get IP address:', error.message);
  }
  
  // Test different IP addresses for connectivity
  const ipsToTest = [
    '10.233.249.28',  // Configured IP in MongoDBService
    '10.0.2.2',       // Android emulator
    'localhost',      // Localhost
    '127.0.0.1',      // IPv4 localhost
    '0.0.0.0'         // All interfaces
  ];
  
  console.log('\n🔌 TESTING CONNECTIVITY TO DIFFERENT ADDRESSES:\n');
  
  for (const ip of ipsToTest) {
    try {
      const url = `http://${ip}:3003/health`;
      console.log(`📡 Testing: ${url}`);
      
      const response = await axios.get(url, { timeout: 3000 });
      
      if (response.status === 200) {
        console.log(`   ✅ SUCCESS: ${response.data.message}`);
      } else {
        console.log(`   ⚠️ UNEXPECTED STATUS: ${response.status}`);
      }
    } catch (error) {
      console.log(`   ❌ FAILED: ${error.message}`);
    }
  }
  
  console.log('\n📋 CONFIGURATION SUMMARY:');
  console.log('   📁 MongoDBService IP: 10.233.249.28');
  console.log('   🚪 Server Port: 3003');
  console.log('   🔌 Server Binding: 0.0.0.0 (all interfaces)');
  console.log('   🌐 .env PORT Setting: 3003');
  
  console.log('\n✅ IP CONFIGURATION CHECK COMPLETE');
}

testIPConnectivity();