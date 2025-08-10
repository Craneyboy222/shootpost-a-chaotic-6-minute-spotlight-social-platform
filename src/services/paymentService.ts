import Stripe from 'stripe';

class PaymentService {
  private static instance: PaymentService;
  private stripe: Stripe;

  private constructor() {
    this.stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });
  }

  public static getInstance(): PaymentService {
    if (!PaymentService.instance) {
      PaymentService.instance = new PaymentService();
    }
    return PaymentService.instance;
  }

  public async createCharge(amount: number, currency: string, source: string): Promise<Stripe.Charge> {
    return await this.stripe.charges.create({
      amount,
      currency,
      source,
    });
  }
}

export default PaymentService.getInstance();