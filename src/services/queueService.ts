import { Queue, Worker } from 'bullmq';

class QueueService {
  private static instance: QueueService;
  private queue: Queue;

  private constructor() {
    this.queue = new Queue('jobQueue');
    this.processJobs();
  }

  public static getInstance(): QueueService {
    if (!QueueService.instance) {
      QueueService.instance = new QueueService();
    }
    return QueueService.instance;
  }

  public async addJob(data: any): Promise<void> {
    await this.queue.add('job', data);
  }

  private processJobs() {
    new Worker('jobQueue', async job => {
      console.log(`Processing job ${job.id}`);
      // Add job processing logic here
    });
  }
}

export default QueueService.getInstance();