/* Basic seed data */

import { seedUsers } from './seed/users';
import { seedPosts } from './seed/posts';
import { seedComments } from './seed/comments';
import { prisma } from '../src/lib/database';

async function main() {
  await seedUsers();
  await seedPosts();
  await seedComments();
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });