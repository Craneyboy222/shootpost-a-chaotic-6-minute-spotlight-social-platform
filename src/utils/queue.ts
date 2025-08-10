import { Queue, Worker, QueueScheduler } from 'bullmq';
import { redisConnection } from '../config/redis';

const queue = new Queue('taskQueue', { connection: redisConnection });
new QueueScheduler('taskQueue', { connection: redisConnection });

export const addToQueue = async (name: string, data: any) => {
  await queue.add(name, data);
};

export const processQueue = (name: string, processor: (job: any) => Promise<void>) => {
  const worker = new Worker('taskQueue', async job => {
    if (job.name === name) {
      await processor(job);
    }
  }, { connection: redisConnection });

  worker.on('completed', job => {
    console.log(`Job ${job.id} completed`);
  });

  worker.on('failed', (job, err) => {
    console.error(`Job ${job.id} failed with error: ${err.message}`);
  });
};