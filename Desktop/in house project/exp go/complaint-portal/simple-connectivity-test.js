// Simple connectivity test using built-in Node.js modules
const http = require('http');

// Test hosts
const testHosts = [
  '10.233.249.28',  // Your actual IP
  'localhost',      // Localhost
  '127.0.0.1'       // IPv4 localhost
];

const PORT = 3000;

function testHost(host) {
  return new Promise((resolve) => {
    console.log(`Testing: http://${host}:${PORT}/health`);
    
    const options = {
      hostname: host,
      port: PORT,
      path: '/health',
      method: 'GET',
      timeout: 5000
    };
    
    const req = http.get(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log(`✅ SUCCESS: ${host} is reachable`);
          console.log(`   Status: ${res.statusCode}`);
          console.log(`   Response: ${data}\n`);
        } else {
          console.log(`❌ FAILED: ${host} returned status ${res.statusCode}\n`);
        }
        resolve(res.statusCode === 200);
      });
    });
    
    req.on('error', (error) => {
      console.log(`❌ FAILED: ${host} - ${error.message}\n`);
      resolve(false);
    });
    
    req.on('timeout', () => {
      console.log(`❌ FAILED: ${host} - Request timeout\n`);
      req.destroy();
      resolve(false);
    });
    
    req.end();
  });
}

async function testAllHosts() {
  console.log('Testing connectivity to backend server...\n');
  
  for (const host of testHosts) {
    await testHost(host);
  }
  
  console.log('Connectivity test completed.');
}

testAllHosts();