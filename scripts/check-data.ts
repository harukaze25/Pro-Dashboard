import { db } from '../server/db';
import { users, projects } from '../shared/schema';

async function checkData() {
  try {
    const userCount = await db.select().from(users);
    const projectCount = await db.select().from(projects);
    console.log(`Found ${userCount.length} users and ${projectCount.length} projects`);
    
    if (userCount.length === 0) {
      console.log('No demo data found, seeding...');
      const { exec } = await import('child_process');
      exec('tsx scripts/seed-demo-data.ts', (error, stdout, stderr) => {
        if (error) console.error('Error seeding:', error);
        else console.log(stdout);
      });
    }
  } catch (error) {
    console.error('Error checking data:', error);
  }
}

checkData();