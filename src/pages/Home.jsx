import { Link } from 'react-router-dom';
import { Coffee, Settings, QrCode, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="mobile-first-container animate-fade-in" style={{ 
      backgroundImage: 'linear-gradient(rgba(10, 10, 10, 0.7), rgba(10, 10, 10, 0.95)), url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: '24px'
    }}>
      <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
        <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '50%', background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', marginBottom: '24px', border: '1px solid var(--border-highlight)' }}>
          <Coffee size={48} color="var(--accent-primary)" />
        </div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '12px', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>Moonlight<br/>Cafe.</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>QR Ordering Experience</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: '360px' }}>
        <Link to="/menu" className="card animate-fade-up stagger-1" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none', padding: '24px', background: 'var(--bg-glass)', backdropFilter: 'blur(16px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '14px', backgroundColor: 'var(--accent-glow)', borderRadius: '16px' }}>
              <QrCode size={28} color="var(--accent-primary)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '4px' }}>Customer Flow</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Scan & Order</p>
            </div>
          </div>
          <ArrowRight color="var(--text-secondary)" size={20} />
        </Link>

        <Link to="/admin" className="card animate-fade-up stagger-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textDecoration: 'none', padding: '24px', background: 'var(--bg-glass)', backdropFilter: 'blur(16px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '14px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '16px' }}>
              <Settings size={28} color="var(--text-primary)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '4px' }}>Admin POS</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Manage Orders</p>
            </div>
          </div>
          <ArrowRight color="var(--text-secondary)" size={20} />
        </Link>
      </div>
    </div>
  );
}
