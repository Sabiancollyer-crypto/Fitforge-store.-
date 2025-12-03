import Layout from '../../components/Layout';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
export default function Admin(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ load(); }, []);
  async function load(){ const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false }); setProducts(data||[]); }
  async function del(id){ if(!confirm('Delete?')) return; await fetch('/api/admin/products', { method:'DELETE', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id }) }); load(); }
  return (<Layout><div style={{background:'#0b1220', padding:16, borderRadius:8}}><h2>Admin</h2><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>{products.map(p=>(<div key={p.id} style={{background:'#fff',color:'#0f172a',padding:8,borderRadius:6}}><img src={p.image_url} style={{height:120,width:'100%',objectFit:'cover'}}/><h3>{p.title}</h3><div>£{p.price}</div><button onClick={()=>del(p.id)}>Delete</button></div>))}</div></div></Layout>);
}
