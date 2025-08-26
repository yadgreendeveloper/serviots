import dotenv from 'dotenv';
import { connectToDatabase } from './lib/db.js';
import User from './models/User.js';

dotenv.config();

async function run() {
  await connectToDatabase();
  const existingAdmin = await User.findOne({ email: 'admin@example.com' });
  if (!existingAdmin) {
    const passwordHash = await User.hashPassword('Admin@123');
    await User.create({ name: 'Admin', email: 'admin@example.com', passwordHash, role: 'admin' });
  }
  const existingManager = await User.findOne({ email: 'manager@example.com' });
  if (!existingManager) {
    const passwordHash = await User.hashPassword('Manager@123');
    await User.create({ name: 'Manager', email: 'manager@example.com', passwordHash, role: 'manager' });
  }
  const existingEmp = await User.findOne({ email: 'employee@example.com' });
  if (!existingEmp) {
    const passwordHash = await User.hashPassword('Employee@123');
    await User.create({ name: 'Employee', email: 'employee@example.com', passwordHash, role: 'employee' });
  }

  console.log('Seed complete');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});


