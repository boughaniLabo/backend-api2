import { DataSource } from 'typeorm';
import { Admin } from './admin/admin.entity';
import * as bcrypt from 'bcryptjs';
import { config as dotenvConfig } from 'dotenv';
dotenvConfig();

const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'boughani',
  database: 'learn_project',
  entities: [Admin],
  synchronize: false,
});

async function seed() {
  await AppDataSource.initialize();
  const adminRepo = AppDataSource.getRepository(Admin);
  const exists = await adminRepo.findOne({ where: { username: 'admin' } });
  if (!exists) {
    const hashed = await bcrypt.hash('admin123', 10);
    const admin = adminRepo.create({ username: 'admin', password: hashed });
    await adminRepo.save(admin);
    console.log('Seeded admin user: admin / admin123');
  } else {
    console.log('Admin user already exists');
  }
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
}); 