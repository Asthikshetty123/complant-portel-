const axios = require('axios');

async function createProfessor() {
  console.log('👨‍🏫 CREATING PROFESSOR ACCOUNT\n');
  
  try {
    // Create professor account with all required fields
    console.log('Creating Professor Account...');
    const professorResponse = await axios.post('http://localhost:3003/api/register/professor', {
      professorId: 'PROF001',
      name: 'Test Professor',
      email: 'professor@college.edu',
      password: 'prof123',
      department: 'Computer Science'
    });
    
    console.log('✅ Professor Registration Successful');
    console.log('🆔 Professor ID:', professorResponse.data.user._id);
    console.log('📧 Email:', professorResponse.data.user.email);
    
  } catch (error) {
    console.log('⚠️ Professor registration response:', error.response?.data?.message || error.message);
    if (error.response) {
      console.log('📊 Status:', error.response.status);
      console.log('📋 Response:', JSON.stringify(error.response.data, null, 2));
    }
  }
}

createProfessor();