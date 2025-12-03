import Link from 'next/link';
export default function Layout({ children }){
  return (
    <div style={{background:'#0f172a', minHeight:'100vh', color:'white'}}>
      <header style={{maxWidth:1100, margin:'0 auto', padding:16, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <img src="/logo.svg" alt="logo" style={{width:48,height:48}}/>
          <div>
            <div style={{fontSize:20, fontWeight:700}}>FitForge</div>
            <div style={{fontSize:12, color:'#94a3b8'}}>Stripe + Supabase demo</div>
          </div>
        </div>
        <nav style={{display:'flex', gap:12}}>
          <Link href="/">Store</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/orders">Orders</Link>
        </nav>
      </header>
      <main style={{maxWidth:1100, margin:'0 auto', padding:24}}>{children}</main>
    </div>
  );
}
