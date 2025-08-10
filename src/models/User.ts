import prisma from '../lib/database';

export const getUserById = async (id: number) => {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      posts: true,
      comments: true,
      friends: true,
      friendOf: true,
    },
  });
};