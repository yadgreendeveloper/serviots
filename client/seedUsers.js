import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_URL = 'http://localhost:5000/api';

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: '123456', role: 'admin' },
  { name: 'Manager User', email: 'manager@example.com', password: '123456', role: 'manager' },
  { name: 'Employee User', email: 'employee@example.com', password: '123456', role: 'employee' },
];

const seedUsers = async () => {
  try {
    for (const user of users) {
      await axios.post(`${API_URL}/users`, user);
      console.log(`Created user: ${user.email}`);
    }
    console.log('✅ Users seeded successfully!');
  } catch (error) {
    console.error('Error seeding users:', error.response?.data || error.message);
  }
};

seedUsers();
