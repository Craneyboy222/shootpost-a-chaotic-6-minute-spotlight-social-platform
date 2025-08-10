import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/analyticsModel';

class AnalyticsService {
  private static instance: AnalyticsService;

  private constructor() {}

  public static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  public async trackEvent(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { eventType, userId, metadata } = req.body;
      await Analytics.create({ eventType, userId, metadata });
      res.status(200).json({ success: true });
    } catch (error) {
      next(error);
    }
  }

  public async getUserAnalytics(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { userId } = req.params;
      const analytics = await Analytics.findAll({ where: { userId } });
      res.status(200).json(analytics);
    } catch (error) {
      next(error);
    }
  }
}

export default AnalyticsService.getInstance();