const axios = require('axios');

async function approveUsers() {
  console.log('✅ APPROVING PENDING USERS\n');
  
  try {
    // Login as admin
    console.log('1️⃣ Logging in as Admin...');
    const adminLogin = await axios.post('http://localhost:3003/api/login', {
      email: 'asthikshetty9999@gmail.com',
      password: 'Asthik@9901'
    });
    
    console.log('   ✅ Admin Login Successful');
    
    // Get pending users
    console.log('\n2️⃣ Getting Pending Users...');
    const pendingUsers = await axios.get('http://localhost:3003/api/users/pending', {
      headers: {
        'Authorization': `Bearer ${adminLogin.data.token}`
      }
    });
    
    console.log('   📋 Found', pendingUsers.data.length, 'pending users');
    
    // Approve each pending user
    for (const user of pendingUsers.data) {
      console.log(`\n3️⃣ Approving ${user.name} (${user.email})...`);
      try {
        const approveResponse = await axios.patch(`http://localhost:3003/api/users/${user._id}/approve`, {}, {
          headers: {
            'Authorization': `Bearer ${adminLogin.data.token}`
          }
        });
        
        console.log(`   ✅ ${user.name} approved successfully`);
      } catch (error) {
        console.log(`   ⚠️ Failed to approve ${user.name}:`, error.response?.data?.message || error.message);
      }
    }
    
    console.log('\n🎉 USER APPROVAL COMPLETE!');
    console.log('✅ All pending users have been approved');
    console.log('\n📱 You can now test all roles in the mobile app:');
    console.log('   - Admin: asthikshetty9999@gmail.com / Asthik@9901');
    console.log('   - Professor: professor@college.edu / prof123');
    console.log('   - Student: student@college.edu / student123');
    
  } catch (error) {
    console.error('❌ USER APPROVAL FAILED:', error.message);
    if (error.response) {
      console.error('   📊 Status:', error.response.status);
      console.error('   📋 Response:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

approveUsers();