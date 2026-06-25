import { useState, useEffect } from 'react';
import { ShoppingBag, ChevronLeft, Search, Plus, Minus, X, CheckCircle, Smartphone, CreditCard, ChevronRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const MENU_CATEGORIES = ['All', 'Coffee', 'Tea', 'Pastries', 'Specials'];

const MENU_ITEMS = [
  { id: 1, name: 'Midnight Espresso', category: 'Coffee', price: 4.50, description: 'Rich, dark roast with notes of chocolate and caramel. Perfect for late night.', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Amber Latte', category: 'Coffee', price: 5.50, description: 'Smooth espresso with steamed milk and a hint of vanilla.', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Sunset Chai', category: 'Tea', price: 5.00, description: 'Spiced black tea blended with warm milk and honey.', image: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Coral Croissant', category: 'Pastries', price: 3.80, description: 'Flaky, buttery pastry baked fresh this morning.', image: 'https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'Lunar Cheesecake', category: 'Specials', price: 6.50, description: 'Creamy New York style cheesecake with berry compote.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80' },
];

export default function Customer() {
  const [view, setView] = useState('menu');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [trackingStep, setTrackingStep] = useState(0);

  const filteredMenu = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (id) => setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart(prev => {
    const newCart = { ...prev };
    if (newCart[id] > 1) newCart[id]--;
    else delete newCart[id];
    return newCart;
  });

  const getCartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const getCartTotal = () => Object.entries(cart).reduce((total, [id, qty]) => total + (MENU_ITEMS.find(i => i.id === parseInt(id))?.price || 0) * qty, 0);

  useEffect(() => {
    if (view === 'tracking' && trackingStep < 2) {
      const timer = setTimeout(() => setTrackingStep(prev => prev + 1), 5000);
      return () => clearTimeout(timer);
    }
  }, [view, trackingStep]);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const newOrder = {
        id: `#${Math.floor(1000 + Math.random() * 9000)}`,
        table: 'Table 4',
        time: 'Just now',
        timestamp: Date.now(),
        status: 'pending',
        items: Object.entries(cart).map(([id, qty]) => ({ name: MENU_ITEMS.find(i => i.id === parseInt(id))?.name, qty })),
        total: getCartTotal() * 1.05
      };
      
      const existingOrders = JSON.parse(localStorage.getItem('cafe_orders') || '[]');
      localStorage.setItem('cafe_orders', JSON.stringify([newOrder, ...existingOrders]));
      
      setIsProcessing(false);
      setView('success');
    }, 2000);
  };

  const renderMenu = () => (
    <div className="animate-fade-in">
      <header className="glass-header">
        <Link to="/" style={{ color: 'var(--text-primary)' }}>
          <ChevronLeft size={24} />
        </Link>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '600', fontFamily: 'var(--font-heading)' }}>Table 4</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Moonlight Cafe</p>
        </div>
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => getCartCount() > 0 && setView('cart')}>
          <ShoppingBag size={24} color={getCartCount() > 0 ? "var(--accent-primary)" : "var(--text-primary)"} />
          {getCartCount() > 0 && (
            <div style={{ position: 'absolute', top: '-6px', right: '-6px', backgroundColor: 'var(--accent-primary)', color: '#000', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>
              {getCartCount()}
            </div>
          )}
        </div>
      </header>

      <main style={{ padding: '24px', paddingBottom: '120px' }}>
        <h1 className="animate-fade-up" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Our Menu</h1>
        <p className="animate-fade-up stagger-1" style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem' }}>Discover the taste of the night.</p>

        <div className="animate-fade-up stagger-2" style={{ position: 'relative', marginBottom: '32px' }}>
          <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)' }} />
          <input type="text" placeholder="Search our offerings..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-premium" />
        </div>

        <div className="hide-scrollbar animate-fade-up stagger-3" style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '24px' }}>
          {MENU_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                padding: '10px 24px',
                borderRadius: 'var(--radius-full)',
                whiteSpace: 'nowrap',
                backgroundColor: activeCategory === category ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                color: activeCategory === category ? '#000' : 'var(--text-primary)',
                fontWeight: activeCategory === category ? '600' : '500',
                transition: 'all 0.3s ease'
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {filteredMenu.map((item, index) => (
            <div key={item.id} className={`food-card animate-fade-up stagger-${(index % 5) + 1}`} onClick={() => setSelectedItem(item)}>
              <div className="food-image-container">
                <img src={item.image} alt={item.name} className="food-image" />
                <div className="food-gradient"></div>
                <div style={{ position: 'absolute', top: '16px', right: '16px', background: 'var(--bg-glass)', backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: 'var(--radius-full)', fontWeight: '600', color: 'var(--text-primary)' }}>
                  ${item.price.toFixed(2)}
                </div>
              </div>
              
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>{item.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', marginBottom: '16px' }}>{item.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  {cart[item.id] ? (
                    <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', padding: '6px 12px' }}>
                      <button onClick={() => removeFromCart(item.id)} style={{ padding: '4px' }}><Minus size={18} color="var(--text-primary)" /></button>
                      <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{cart[item.id]}</span>
                      <button onClick={() => addToCart(item.id)} style={{ padding: '4px' }}><Plus size={18} color="var(--text-primary)" /></button>
                    </div>
                  ) : (
                    <button onClick={(e) => { e.stopPropagation(); addToCart(item.id); }} style={{ padding: '8px 24px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', fontWeight: '600' }}>
                      Add to Order
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {getCartCount() > 0 && !selectedItem && (
        <div className="animate-fade-up" style={{ position: 'fixed', bottom: '24px', left: '0', right: '0', display: 'flex', justifyItems: 'center', justifyContent: 'center', zIndex: 100, padding: '0 24px' }}>
          <button className="btn-primary" onClick={() => setView('cart')} style={{ width: '100%', maxWidth: '400px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ backgroundColor: '#000', color: 'var(--accent-primary)', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {getCartCount()}
              </div>
              <span style={{ fontSize: '1.1rem' }}>View Order</span>
            </div>
            <span style={{ fontSize: '1.2rem' }}>${getCartTotal().toFixed(2)}</span>
          </button>
        </div>
      )}

      {selectedItem && (
        <div className="overlay" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '2rem' }}>{selectedItem.name}</h2>
              <button onClick={() => setSelectedItem(null)} style={{ background: 'var(--bg-tertiary)', padding: '8px', borderRadius: '50%' }}>
                <X size={20} color="var(--text-primary)" />
              </button>
            </div>
            <img src={selectedItem.image} alt={selectedItem.name} style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '24px', marginBottom: '24px' }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '32px' }}>{selectedItem.description}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--text-primary)' }}>${selectedItem.price.toFixed(2)}</span>
              
              {cart[selectedItem.id] ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', padding: '12px 16px' }}>
                  <button onClick={() => removeFromCart(selectedItem.id)}><Minus size={20} color="var(--text-primary)" /></button>
                  <span style={{ fontWeight: '600', fontSize: '1.2rem' }}>{cart[selectedItem.id]}</span>
                  <button onClick={() => addToCart(selectedItem.id)}><Plus size={20} color="var(--text-primary)" /></button>
                </div>
              ) : (
                <button className="btn-primary" onClick={() => addToCart(selectedItem.id)} style={{ padding: '16px 32px' }}>
                  Add to Order
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCart = () => (
    <div className="animate-fade-in">
      <header className="glass-header">
        <button onClick={() => setView('menu')}>
          <ChevronLeft size={24} color="var(--text-primary)" />
        </button>
        <h2 style={{ fontSize: '1.3rem', fontWeight: '600' }}>Your Order</h2>
        <div style={{ width: 24 }}></div>
      </header>

      <main style={{ padding: '24px' }}>
        {getCartCount() === 0 ? (
          <div style={{ textAlign: 'center', paddingTop: '80px' }} className="animate-fade-up">
            <ShoppingBag size={80} color="var(--border-color)" style={{ margin: '0 auto 24px' }} />
            <h3 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Your cart is empty</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '1.1rem' }}>Add some delicious items from our menu.</p>
            <button className="btn-primary" onClick={() => setView('menu')} style={{ margin: '0 auto' }}>Browse Menu</button>
          </div>
        ) : (
          <div className="animate-fade-up">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
              {Object.entries(cart).map(([id, qty]) => {
                const item = MENU_ITEMS.find(i => i.id === parseInt(id));
                if (!item) return null;
                return (
                  <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{item.name}</h4>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>${item.price.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', padding: '6px 12px' }}>
                      <button onClick={() => removeFromCart(item.id)}><Minus size={18} color="var(--text-primary)" /></button>
                      <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{qty}</span>
                      <button onClick={() => addToCart(item.id)}><Plus size={18} color="var(--text-primary)" /></button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card" style={{ marginBottom: '32px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: 'var(--text-secondary)' }}>
                <span>Taxes & Fees</span>
                <span>${(getCartTotal() * 0.05).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '20px', borderTop: '1px solid var(--border-color)', fontSize: '1.4rem', fontWeight: '600' }}>
                <span>Total</span>
                <span style={{ color: 'var(--text-primary)' }}>${(getCartTotal() * 1.05).toFixed(2)}</span>
              </div>
            </div>

            <button className="btn-primary" onClick={() => setView('payment')} style={{ width: '100%', fontSize: '1.2rem' }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </main>
    </div>
  );

  const renderPayment = () => (
    <div className="animate-fade-in">
      <header className="glass-header">
        <button onClick={() => setView('cart')} disabled={isProcessing}>
          <ChevronLeft size={24} color="var(--text-primary)" />
        </button>
        <h2 style={{ fontSize: '1.3rem' }}>Payment</h2>
        <div style={{ width: 24 }}></div>
      </header>

      <main style={{ padding: '24px' }}>
        <div className="animate-fade-up" style={{ textAlign: 'center', marginBottom: '40px', marginTop: '20px' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '1.1rem' }}>Amount to pay</p>
          <h1 style={{ fontSize: '3.5rem', color: 'var(--text-primary)' }}>${(getCartTotal() * 1.05).toFixed(2)}</h1>
        </div>

        <h3 className="animate-fade-up stagger-1" style={{ fontSize: '1.2rem', marginBottom: '24px', color: 'var(--text-secondary)' }}>Pay with UPI Apps</h3>
        
        {isProcessing ? (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '60px 0' }}>
            <div className="spinner"></div>
            <p style={{ marginTop: '24px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Processing your secure payment...</p>
          </div>
        ) : (
          <div className="animate-fade-up stagger-2" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="card" onClick={handlePayment} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
              <Smartphone size={28} color="#10b981" />
              <div style={{ flex: 1, textAlign: 'left', fontSize: '1.2rem', fontWeight: '500' }}>Google Pay</div>
              <ChevronRight size={24} color="var(--text-secondary)" />
            </button>
            <button className="card" onClick={handlePayment} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
              <Smartphone size={28} color="#8b5cf6" />
              <div style={{ flex: 1, textAlign: 'left', fontSize: '1.2rem', fontWeight: '500' }}>PhonePe</div>
              <ChevronRight size={24} color="var(--text-secondary)" />
            </button>
            <button className="card" onClick={handlePayment} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
              <Smartphone size={28} color="#06b6d4" />
              <div style={{ flex: 1, textAlign: 'left', fontSize: '1.2rem', fontWeight: '500' }}>Paytm</div>
              <ChevronRight size={24} color="var(--text-secondary)" />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '32px 0', color: 'var(--text-muted)' }}>
              <div style={{ height: '1px', flex: 1, backgroundColor: 'var(--border-color)' }}></div>
              <span style={{ fontSize: '0.9rem', letterSpacing: '0.1em' }}>OR</span>
              <div style={{ height: '1px', flex: 1, backgroundColor: 'var(--border-color)' }}></div>
            </div>

            <button className="card" onClick={handlePayment} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px' }}>
              <CreditCard size={28} color="var(--text-primary)" />
              <div style={{ flex: 1, textAlign: 'left', fontSize: '1.2rem', fontWeight: '500' }}>Credit / Debit Card</div>
              <ChevronRight size={24} color="var(--text-secondary)" />
            </button>
          </div>
        )}
      </main>
    </div>
  );

  const renderSuccess = () => (
    <main className="animate-fade-in" style={{ padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
      <div className="animate-fade-up" style={{ padding: '24px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '50%', marginBottom: '32px' }}>
        <CheckCircle size={80} color="var(--success)" />
      </div>
      <h1 className="animate-fade-up stagger-1" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Order Placed!</h1>
      <p className="animate-fade-up stagger-2" style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '1.2rem', lineHeight: '1.6' }}>
        Your order has been successfully placed.<br/> The kitchen is firing up.
      </p>
      
      <div className="card animate-fade-up stagger-3" style={{ width: '100%', marginBottom: '40px', padding: '24px', textAlign: 'left' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Order Number</span>
          <span style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--accent-primary)' }}>#1045</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Amount Paid</span>
          <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>${(getCartTotal() * 1.05).toFixed(2)}</span>
        </div>
      </div>

      <button className="btn-primary animate-fade-up stagger-4" onClick={() => setView('tracking')} style={{ width: '100%', fontSize: '1.2rem' }}>
        Track Order
      </button>
    </main>
  );

  const renderTracking = () => (
    <div className="animate-fade-in">
      <header className="glass-header">
        <Link to="/" style={{ color: 'var(--text-primary)' }}>
          <ChevronLeft size={24} />
        </Link>
        <h2 style={{ fontSize: '1.3rem' }}>Order #1045</h2>
        <div style={{ width: 24 }}></div>
      </header>

      <main style={{ padding: '24px' }}>
        <div className="animate-fade-up" style={{ textAlign: 'center', margin: '40px 0 60px' }}>
          <div style={{ display: 'inline-flex', padding: '20px', background: 'var(--accent-glow)', borderRadius: '50%', marginBottom: '24px' }}>
            <Clock size={48} color="var(--accent-primary)" />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>
            {trackingStep === 0 ? "Order Received" : trackingStep === 1 ? "Preparing Food" : "Ready to Serve"}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            {trackingStep === 0 ? "The kitchen is reviewing your order." : trackingStep === 1 ? "Chef is cooking up something delicious." : "Your order is coming to your table!"}
          </p>
        </div>

        <div className="card animate-fade-up stagger-1" style={{ padding: '40px 32px' }}>
          <div className="timeline">
            <div className={`timeline-item ${trackingStep >= 0 ? 'completed' : ''}`}>
              <div className="timeline-dot"></div>
              <h4 style={{ marginBottom: '8px', fontSize: '1.2rem', color: trackingStep >= 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Order Placed</h4>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>We have received your order.</p>
            </div>
            
            <div className={`timeline-item ${trackingStep >= 1 ? 'completed' : trackingStep === 0 ? 'active' : ''}`}>
              <div className="timeline-dot"></div>
              <h4 style={{ marginBottom: '8px', fontSize: '1.2rem', color: trackingStep >= 1 ? 'var(--text-primary)' : trackingStep === 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Preparing</h4>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Your food is being prepared.</p>
            </div>
            
            <div className={`timeline-item ${trackingStep >= 2 ? 'completed' : trackingStep === 1 ? 'active' : ''}`}>
              <div className="timeline-dot"></div>
              <h4 style={{ marginBottom: '8px', fontSize: '1.2rem', color: trackingStep >= 2 ? 'var(--text-primary)' : trackingStep === 1 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Ready to Serve</h4>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>On its way to Table 4!</p>
            </div>
          </div>
        </div>

        {trackingStep >= 2 && (
          <button className="btn-primary animate-fade-up stagger-2" onClick={() => {
            setCart({});
            setView('menu');
            setTrackingStep(0);
          }} style={{ width: '100%', fontSize: '1.2rem', marginTop: '40px' }}>
            Order Something Else
          </button>
        )}
      </main>
    </div>
  );

  return (
    <div className="mobile-first-container">
      {view === 'menu' && renderMenu()}
      {view === 'cart' && renderCart()}
      {view === 'payment' && renderPayment()}
      {view === 'success' && renderSuccess()}
      {view === 'tracking' && renderTracking()}
    </div>
  );
}
