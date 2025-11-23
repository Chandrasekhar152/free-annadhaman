const axios = require('axios');

async function testApi() {
    try {
        console.log('Testing Signup...');
        const signupRes = await axios.post('http://localhost:5000/api/auth/signup', {
            name: 'Test User',
            email: `test_${Date.now()}@example.com`,
            password: 'password123',
            phone: '1234567890'
        });
        console.log('Signup Successful:', signupRes.data);

        const token = signupRes.data.token;

        console.log('Testing Get Locations...');
        const locationsRes = await axios.get('http://localhost:5000/api/locations');
        console.log('Get Locations Successful:', locationsRes.data);

    } catch (error) {
        console.error('API Test Failed:', error.response ? error.response.data : error.message);
    }
}

testApi();
