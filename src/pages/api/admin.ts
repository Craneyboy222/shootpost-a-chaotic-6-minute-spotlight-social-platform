import { NextApiRequest, NextApiResponse } from 'next';
import { verifyAdmin } from '../../utils/auth';
import { logger } from '../../utils/logger';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const isAdmin = await verifyAdmin(req.headers.authorization);
    if (!isAdmin) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Admin functionalities
    res.status(200).json({ message: 'Admin access granted' });
  } catch (error) {
    logger.error('Admin handler error', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}