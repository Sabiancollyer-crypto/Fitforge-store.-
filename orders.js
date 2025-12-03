import Layout from '../components/Layout';
import { supabase } from '../lib/supabaseClient';
import { useEffect, useState } from 'react';
export default function Orders(){ const [orders,setOrders]=useState([]); useEffect(()=>{load()},[]); async function load(){ const { data } = await supabase.from('orders').select('*').order('created_at',{ascending:false}); setOrders(data||[]);} return (<Layout><h2>Orders</h2><div>{orders.map(o=>(<div key={o.id} style={{background:'#fff',color:'#0f172a',padding:8,borderRadius:6,marginBottom:8}}><div>Order: {o.id}</div><div>Status: {o.status}</div><div>Total: £{o.total}</div></div>))}</div></Layout>); }
