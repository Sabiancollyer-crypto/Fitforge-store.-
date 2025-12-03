import Stripe from 'stripe';
export default new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-11-01' });
