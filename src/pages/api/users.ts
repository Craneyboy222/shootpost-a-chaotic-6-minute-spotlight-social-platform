import { NextApiRequest, NextApiResponse } from 'next';
import { getUserById, decorateUserProfile } from '../../services/userService';
import { logger } from '../../utils/logger';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query;

    switch (req.method) {
      case 'GET': {
        const user = await getUserById(Number(id));
        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }
        res.status(200).json({ user });
        break;
      }
      case 'POST': {
        const { decoration } = req.body;
        if (!decoration) {
          return res.status(400).json({ error: 'Decoration is required' });
        }
        const updatedUser = await decorateUserProfile(Number(id), decoration);
        res.status(200).json({ user: updatedUser });
        break;
      }
      default: {
        res.status(405).json({ error: 'Method not allowed' });
      }
    }
  } catch (error) {
    logger.error('Users handler error', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}