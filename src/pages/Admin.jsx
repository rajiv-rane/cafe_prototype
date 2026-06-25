import { useState, useEffect } from 'react';
import { LayoutDashboard, ListOrdered, Utensils, BarChart3, ChevronLeft, Bell, CheckCircle, Clock, Grid, TrendingUp, DollarSign, Package } from 'lucide-react';
import { Link } from 'react-router-dom';

const INITIAL_MOCK_ORDERS = [
  { id: '#1042', table: 'Table 4', time: '2 min ago', timestamp: Date.now() - 120000, status: 'pending', items: [{ name: 'Midnight Espresso', qty: 2 }, { name: 'Lunar Cheesecake', qty: 1 }], total: 15.50 },
  { id: '#1041', table: 'Table 2', time: '12 min ago', timestamp: Date.now() - 720000, status: 'preparing', items: [{ name: 'Sunset Chai', qty: 1 }, { name: 'Coral Croissant', qty: 2 }], total: 12.60 },
  { id: '#1040', table: 'Table 7', time: '25 min ago', timestamp: Date.now() - 1500000, status: 'completed', items: [{ name: 'Amber Latte', qty: 2 }], total: 11.00 },
];

const ALL_TABLES = Array.from({ length: 12 }, (_, i) => `Table ${i + 1}`);

const MOCK_MENU = [
  { id: 1, name: 'Midnight Espresso', category: 'Coffee', price: 4.50, available: true },
  { id: 2, name: 'Amber Latte', category: 'Coffee', price: 5.50, available: true },
  { id: 3, name: 'Sunset Chai', category: 'Tea', price: 5.00, available: true },
  { id: 4, name: 'Coral Croissant', category: 'Pastries', price: 3.80, available: false },
  { id: 5, name: 'Lunar Cheesecake', category: 'Specials', price: 6.50, available: true },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState(MOCK_MENU);

  useEffect(() => {
    const loadOrders = () => {
      const saved = localStorage.getItem('cafe_orders');
      if (saved) setOrders(JSON.parse(saved));
      else {
        localStorage.setItem('cafe_orders', JSON.stringify(INITIAL_MOCK_ORDERS));
        setOrders(INITIAL_MOCK_ORDERS);
      }
    };
    
    loadOrders();
    window.addEventListener('storage', loadOrders);
    const interval = setInterval(loadOrders, 2000); 
    
    return () => {
      window.removeEventListener('storage', loadOrders);
      clearInterval(interval);
    };
  }, []);

  const updateOrderStatus = (id, newStatus) => {
    const newOrders = orders.map(o => o.id === id ? { ...o, status: newStatus } : o);
    setOrders(newOrders);
    localStorage.setItem('cafe_orders', JSON.stringify(newOrders));
  };

  const toggleMenuItem = (id) => {
    setMenuItems(prev => prev.map(item => item.id === id ? { ...item, available: !item.available } : item));
  };

  const activeOrders = orders.filter(o => o.status === 'pending' || o.status === 'preparing');
  const todaysRevenue = orders.filter(o => o.status === 'completed' || o.status === 'preparing').reduce((sum, o) => sum + o.total, 0);

  const renderDashboard = () => (
    <div className="animate-fade-in" style={{ paddingBottom: '100px' }}>
      <h3 className="animate-fade-up" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Overview</h3>
      <div className="animate-fade-up stagger-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)' }}>
            <div style={{ padding: '8px', background: 'var(--bg-tertiary)', borderRadius: '12px' }}><DollarSign size={20} color="var(--success)" /></div>
            <span style={{ fontSize: '1rem', fontWeight: '500' }}>Today's Revenue</span>
          </div>
          <span style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>${todaysRevenue.toFixed(2)}</span>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)' }}>
            <div style={{ padding: '8px', background: 'var(--bg-tertiary)', borderRadius: '12px' }}><Package size={20} color="var(--accent-primary)" /></div>
            <span style={{ fontSize: '1rem', fontWeight: '500' }}>Active Orders</span>
          </div>
          <span style={{ fontSize: '2.5rem', fontWeight: '700' }}>{activeOrders.length}</span>
        </div>
      </div>

      <h3 className="animate-fade-up stagger-2" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Recent Activity</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {orders.slice(0, 4).map((order, index) => (
          <div key={order.id} className={`card animate-fade-up stagger-${(index % 5) + 2}`} style={{ borderLeft: `4px solid ${order.status === 'pending' ? 'var(--danger)' : order.status === 'preparing' ? 'var(--accent-primary)' : 'var(--success)'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: '700', fontSize: '1.2rem', marginBottom: '4px' }}>{order.id} <span style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: '500' }}>• {order.table}</span></div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{order.items.length} items • ${order.total.toFixed(2)}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ 
                  display: 'inline-block', padding: '6px 12px', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase',
                  backgroundColor: order.status === 'pending' ? 'rgba(239, 68, 68, 0.1)' : order.status === 'preparing' ? 'rgba(249, 115, 22, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                  color: order.status === 'pending' ? 'var(--danger)' : order.status === 'preparing' ? 'var(--accent-primary)' : 'var(--success)'
                }}>
                  {order.status}
                </span>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}>{order.time}</div>
              </div>
            </div>
          </div>
        ))}
        {orders.length > 4 && (
          <button className="animate-fade-up stagger-5" style={{ color: 'var(--accent-primary)', fontSize: '1.1rem', fontWeight: '600', textAlign: 'center', padding: '16px', marginTop: '12px' }} onClick={() => setActiveTab('orders')}>
            View All Orders
          </button>
        )}
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="animate-fade-in" style={{ paddingBottom: '100px' }}>
      <div className="animate-fade-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.5rem' }}>All Orders</h3>
        <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: '500', background: 'var(--bg-secondary)', padding: '6px 16px', borderRadius: 'var(--radius-full)' }}>{orders.length} total</span>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {orders.map((order, index) => (
          <div key={order.id} className={`card animate-fade-up stagger-${(index % 5) + 1}`} style={{ borderLeft: `4px solid ${order.status === 'pending' ? 'var(--danger)' : order.status === 'preparing' ? 'var(--accent-primary)' : 'var(--border-color)'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontWeight: '700', fontSize: '1.3rem' }}>{order.id}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>• {order.table}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                <Clock size={16} />
                <span>{order.time}</span>
              </div>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '16px 0', margin: '16px 0' }}>
              {order.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                  <span><span style={{ color: 'var(--accent-primary)', fontWeight: '700', marginRight: '8px' }}>{item.qty}x</span> {item.name}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', fontSize: '1.4rem' }}>${order.total.toFixed(2)}</span>
              {order.status === 'pending' && (
                <button className="btn-primary" onClick={() => updateOrderStatus(order.id, 'preparing')} style={{ padding: '10px 24px', fontSize: '1rem' }}>Accept Order</button>
              )}
              {order.status === 'preparing' && (
                <button onClick={() => updateOrderStatus(order.id, 'completed')} style={{ padding: '10px 24px', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--success)', color: '#fff', border: 'none', borderRadius: 'var(--radius-full)', fontWeight: '600', cursor: 'pointer' }}>
                  <CheckCircle size={18} /> Mark Ready
                </button>
              )}
              {order.status === 'completed' && (
                <span style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '600' }}>Completed</span>
              )}
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <div className="animate-fade-up" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '60px 0', fontSize: '1.2rem' }}>No orders yet.</div>
        )}
      </div>
    </div>
  );

  const renderTables = () => {
    return (
      <div className="animate-fade-in" style={{ paddingBottom: '100px' }}>
        <div className="animate-fade-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1.5rem' }}>Table Status</h3>
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--success)' }}></div> Available</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--danger)' }}></div> Occupied</div>
          </div>
        </div>

        <div className="animate-fade-up stagger-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '16px' }}>
          {ALL_TABLES.map(table => {
            const isOccupied = activeOrders.some(o => o.table === table);
            return (
              <div key={table} className="card" style={{ 
                textAlign: 'center', padding: '32px 16px',
                border: `1px solid ${isOccupied ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                backgroundColor: isOccupied ? 'rgba(239, 68, 68, 0.05)' : 'rgba(16, 185, 129, 0.05)'
              }}>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{table}</h4>
                <p style={{ fontSize: '0.9rem', fontWeight: '500', color: isOccupied ? 'var(--danger)' : 'var(--success)' }}>
                  {isOccupied ? 'Occupied' : 'Available'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderAnalytics = () => (
    <div className="animate-fade-in" style={{ paddingBottom: '100px' }}>
      <h3 className="animate-fade-up" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Performance</h3>
      
      <div className="card animate-fade-up stagger-1" style={{ marginBottom: '24px', padding: '32px' }}>
        <h4 style={{ fontSize: '1.2rem', marginBottom: '32px', color: 'var(--text-secondary)' }}>Hourly Sales Trend</h4>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '200px', paddingBottom: '32px', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
          {[30, 45, 20, 80, 65, 100, 40].map((h, i) => (
            <div key={i} style={{ flex: 1, backgroundColor: 'var(--accent-primary)', height: `${h}%`, borderRadius: '6px 6px 0 0', opacity: 0.8, transition: 'height 1s ease' }}></div>
          ))}
          <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <span>12pm</span>
            <span>3pm</span>
            <span>6pm</span>
            <span>9pm</span>
          </div>
        </div>
      </div>

      <div className="animate-fade-up stagger-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '12px', fontWeight: '500' }}>Avg Order Value</div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>${(todaysRevenue / (orders.length || 1)).toFixed(2)}</div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '12px', fontWeight: '500' }}>Total Items Sold</div>
          <div style={{ fontSize: '2rem', fontWeight: '700' }}>{orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.qty, 0), 0)}</div>
        </div>
      </div>
    </div>
  );

  const renderMenu = () => (
    <div className="animate-fade-in" style={{ paddingBottom: '100px' }}>
      <div className="animate-fade-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '1.5rem' }}>Manage Menu</h3>
        <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '1rem' }}>+ Add Item</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {menuItems.map((item, index) => (
          <div key={item.id} className={`card animate-fade-up stagger-${(index % 5) + 1}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', opacity: item.available ? 1 : 0.6, transition: 'all 0.3s' }}>
            <div>
              <div style={{ fontWeight: '600', fontSize: '1.2rem', marginBottom: '8px' }}>{item.name}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>{item.category} • <span style={{ color: 'var(--text-primary)' }}>${item.price.toFixed(2)}</span></div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600', textTransform: 'uppercase', color: item.available ? 'var(--success)' : 'var(--danger)' }}>
                {item.available ? 'In Stock' : 'Out of Stock'}
              </span>
              <button 
                onClick={() => toggleMenuItem(item.id)}
                style={{ 
                  width: '56px', height: '32px', borderRadius: '16px', position: 'relative', cursor: 'pointer',
                  backgroundColor: item.available ? 'var(--accent-primary)' : 'var(--bg-tertiary)', border: 'none', transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div style={{ 
                  width: '26px', height: '26px', borderRadius: '50%', backgroundColor: '#fff', 
                  position: 'absolute', top: '3px', left: item.available ? '27px' : '3px', transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}></div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mobile-first-container" style={{ maxWidth: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="glass-header">
        <Link to="/" style={{ color: 'var(--text-primary)' }}>
          <ChevronLeft size={28} />
        </Link>
        <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-heading)' }}>Admin Dashboard</h2>
        <div style={{ position: 'relative' }}>
          <Bell size={28} />
          {activeOrders.length > 0 && (
            <div style={{ position: 'absolute', top: '0', right: '0', width: '12px', height: '12px', backgroundColor: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--bg-primary)' }}></div>
          )}
        </div>
      </header>

      <main className="admin-container" style={{ flex: 1 }}>
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'orders' && renderOrders()}
        {activeTab === 'tables' && renderTables()}
        {activeTab === 'analytics' && renderAnalytics()}
        {activeTab === 'menu' && renderMenu()}
      </main>

      <nav className="bottom-nav">
        <button className={`bottom-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          <LayoutDashboard size={24} />
          <span>Dashboard</span>
        </button>
        <button className={`bottom-nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
          <ListOrdered size={24} />
          <span>Orders</span>
        </button>
        <button className={`bottom-nav-item ${activeTab === 'tables' ? 'active' : ''}`} onClick={() => setActiveTab('tables')}>
          <Grid size={24} />
          <span>Tables</span>
        </button>
        <button className={`bottom-nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          <BarChart3 size={24} />
          <span>Analytics</span>
        </button>
        <button className={`bottom-nav-item ${activeTab === 'menu' ? 'active' : ''}`} onClick={() => setActiveTab('menu')}>
          <Utensils size={24} />
          <span>Menu</span>
        </button>
      </nav>
    </div>
  );
}
