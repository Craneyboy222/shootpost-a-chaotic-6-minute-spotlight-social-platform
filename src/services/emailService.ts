import nodemailer from 'nodemailer';
import { logger } from '../logger';

export class EmailService {
  private transporter = nodemailer.createTransport({
    host: 'smtp.example.com',
    port: 587,
    secure: false,
    auth: {
      user: 'user@example.com',
      pass: 'password'
    }
  });

  public async sendEmail(to: string, subject: string, text: string) {
    try {
      await this.transporter.sendMail({ from: 'no-reply@example.com', to, subject, text });
      return { message: 'Email sent successfully' };
    } catch (error) {
      logger.error('Error sending email:', error);
      throw new Error('Unable to send email');
    }
  }
}