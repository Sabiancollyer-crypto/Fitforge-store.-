        import Stripe from 'stripe';
import { buffer } from 'micro';
import { createClient } from '@supabase/supabase-js';

export const config = { api: { bodyParser: false } };
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-11-01' });
const supabaseAdmin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end();
  const sig = req.headers['stripe-signature'];
  const buf = await buffer(req);
  let event;
  try{ event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET); }catch(e){ console.error('webhook error', e.message); return res.status(400).send(`Webhook Error: ${e.message}`); }

  if(event.type === 'checkout.session.completed'){
    const session = event.data.object;
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 });
    const total = session.amount_total ? session.amount_total / 100 : null;
    const { error: orderErr } = await supabaseAdmin.from('orders').insert([{ stripe_session_id: session.id, total, status: 'paid', created_at: new Date().toISOString() }]);
    if(orderErr) console.error('order save error', orderErr);
    for(const li of lineItems.data){
      const productId = li.price?.product || li.description || null;
      await supabaseAdmin.from('order_items').insert([{ order_id: null, product_id: productId, qty: li.quantity, unit_price: (li.amount_subtotal || li.amount_total)/100 }]);
    }
  }
  res.json({ received: true });
}
