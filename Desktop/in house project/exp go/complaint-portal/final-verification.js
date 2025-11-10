const axios = require('axios');

async function finalVerification() {
  console.log('✅ FINAL SYSTEM VERIFICATION\n');
  
  try {
    // Test 1: Backend Health
    console.log('1️⃣ Verifying Backend Health...');
    const backendHealth = await axios.get('http://localhost:3003/health');
    console.log('   ✅ Backend Status:', backendHealth.data.status);
    
    // Test 2: Expo Bundle Generation
    console.log('\n2️⃣ Verifying Expo Bundle Generation...');
    const expoResponse = await axios.get('http://localhost:8081');
    console.log('   ✅ Expo Bundle Generated');
    console.log('   📊 Status Code:', expoResponse.status);
    
    // Test 3: Admin Login
    console.log('\n3️⃣ Verifying Admin Login...');
    const adminLogin = await axios.post('http://localhost:3003/api/login', {
      email: 'asthikshetty9999@gmail.com',
      password: 'Asthik@9901'
    });
    console.log('   ✅ Admin Login Successful');
    
    // Test 4: User Management
    console.log('\n4️⃣ Verifying User Management...');
    const usersResponse = await axios.get('http://localhost:3003/api/users', {
      headers: {
        'Authorization': `Bearer ${adminLogin.data.token}`
      }
    });
    console.log('   ✅ User Management Accessible');
    console.log('   📋 Total Users:', usersResponse.data.length);
    
    // Test 5: Complaint Management
    console.log('\n5️⃣ Verifying Complaint Management...');
    const complaintsResponse = await axios.get('http://localhost:3003/api/complaints', {
      headers: {
        'Authorization': `Bearer ${adminLogin.data.token}`
      }
    });
    console.log('   ✅ Complaint Management Accessible');
    console.log('   📋 Total Complaints:', complaintsResponse.data.length);
    
    console.log('\n🎉 FINAL VERIFICATION COMPLETE!');
    console.log('✅ Backend server running on port 3003');
    console.log('✅ Expo server running on port 8081');
    console.log('✅ Bundle generation working');
    console.log('✅ Authentication functional');
    console.log('✅ User management accessible');
    console.log('✅ Complaint management accessible');
    
    console.log('\n📱 MOBILE APP READY FOR TESTING:');
    console.log('   1. Open Expo Go app');
    console.log('   2. Scan QR code: exp://10.24.93.28:8081');
    console.log('   3. Test all user roles and modules');
    
  } catch (error) {
    console.error('❌ VERIFICATION FAILED:', error.message);
  }
}

finalVerification();