/* User seed data */

import { prisma } from '../../src/lib/database';

export async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { username: 'john_doe', profile_decoration: 'Cool Banner' },
      { username: 'jane_smith', profile_decoration: 'Fun Stickers' },
      { username: 'alice_jones', profile_decoration: 'Awesome GIFs' }
    ]
  });
}