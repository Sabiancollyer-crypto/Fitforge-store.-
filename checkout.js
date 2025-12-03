import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-11-01' });
export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end();
  try{
    const { items } = req.body;
    const line_items = items.map(i => ({
      price_data: { currency: (i.currency||'gbp').toLowerCase(), product_data: { name: i.title }, unit_amount: Math.round(i.price*100) },
      quantity: i.qty || 1
    }));
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/cart`,
    });
    res.status(200).json({ sessionId: session.id });
  }catch(err){ console.error(err); res.status(500).json({ error: 'checkout failed' }); }
}
