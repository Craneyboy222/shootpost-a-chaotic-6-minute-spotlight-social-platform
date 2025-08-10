import { seedDatabase } from '../utils/seeding';

const seedData = `INSERT INTO users (username, profile_decoration) VALUES 
('john_doe', 'cool_banner'),
('jane_smith', 'awesome_sticker');

INSERT INTO posts (user_id, content, spotlight_end) VALUES 
(1, 'This is a spotlight post', NOW() + INTERVAL '6 minutes'),
(2, 'Another interesting post', NOW() + INTERVAL '6 minutes');

INSERT INTO comments (post_id, user_id, content) VALUES 
(1, 2, 'Nice post!'),
(2, 1, 'Thank you!');

INSERT INTO friends (user_id, friend_id) VALUES 
(1, 2),
(2, 1);
`;

export const runSeed = async () => {
  try {
    await seedDatabase(seedData);
  } catch (err) {
    console.error('Seeding failed', err);
  }
};