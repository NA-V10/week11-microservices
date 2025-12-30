import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { authService, productService, orderService, notificationService } from './services/api';
import { X, ArrowRight, Package, ChevronRight, Sparkles, ShoppingBag, Star, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [user, setUser] = useState<any>(JSON.parse(localStorage.getItem('user') || 'null'));
  const [products, setProducts] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [view, setView] = useState('browse');

  // Advanced State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
    const interval = setInterval(fetchNotifications, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await productService.getProducts();
      setProducts(res.data);
    } catch (e) { console.error('API connection failed'); }
  };

  const fetchNotifications = async () => {
    try {
      const res = await notificationService.getNotifications();
      setNotifications(res.data);
    } catch (e) { }
  };

  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
      const res = await authService.login({ email, password });
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
      setView('browse');
      setError('');
    } catch (err: any) { setError(err.response?.data?.error || 'Authentication error'); }
  };

  const handleRegister = async (e: any) => {
    e.preventDefault();
    try {
      await authService.register({ email, password });
      setView('login');
      setError('');
    } catch (err: any) { setError(err.response?.data?.error || 'Registration failed'); }
  };

  const addToCart = (product: any) => {
    setCart([...cart, product]);
    setIsCartOpen(true);
    setSelectedProduct(null);
  };

  const placeOrder = async () => {
    if (!user) { setView('login'); setIsCartOpen(false); return; }
    try {
      for (const item of cart) {
        await orderService.placeOrder({ user_email: user.email, product_id: item.id, total: item.price });
      }
      setCart([]); setIsCartOpen(false);
    } catch (e) { }
  };

  // Logic: Filter and Search
  const filteredProducts = products.filter((p: any) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());

    // For now, let's assume "Furniture" matches anything with "Chair", "Lighting" matches "Lamp"
    // In a real app, this would be a category field in DB
    const matchesCategory = activeCategory === 'All' ||
      (activeCategory === 'Furniture' && p.name.includes('Chair')) ||
      (activeCategory === 'Lighting' && p.name.includes('Lamp')) ||
      (activeCategory === 'Artifacts' && !p.name.includes('Chair') && !p.name.includes('Lamp'));

    return matchesSearch && matchesCategory;
  });

  if (view === 'login' || view === 'register') {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg bg-white rounded-[48px] p-12 shadow-premium border border-surface-200/20">
          <div className="flex flex-col items-center mb-12">
            <div className="w-20 h-20 bg-brand-50 rounded-[30px] flex items-center justify-center text-brand-600 mb-6 shadow-sm"><Sparkles size={40} /></div>
            <h1 className="text-4xl font-display font-black text-surface-950 mb-2">{view === 'login' ? 'Welcome Back' : 'Create Identity'}</h1>
            <p className="text-surface-200 font-medium">Step into the future of luxury commerce.</p>
          </div>
          <form onSubmit={view === 'login' ? handleLogin : handleRegister} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-surface-200 uppercase tracking-[0.2em] ml-2">Digital Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-surface-50 border border-surface-200/30 rounded-[24px] px-8 py-5 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium outline-none" placeholder="hello@nexstore.ai" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-surface-200 uppercase tracking-[0.2em] ml-2">Security Key</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-surface-50 border border-surface-200/30 rounded-[24px] px-8 py-5 focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium outline-none" placeholder="••••••••••••" />
            </div>
            {error && <p className="text-red-500 text-sm font-bold text-center">{error}</p>}
            <button className="w-full bg-surface-950 text-white rounded-[24px] py-6 font-black text-lg hover:bg-brand-600 transition-all shadow-premium border-b-4 border-black/20">{view === 'login' ? 'Authorize & Enter' : 'Complete Registration'}</button>
          </form>
          <div className="mt-12 text-center">
            <button onClick={() => setView(view === 'login' ? 'register' : 'login')} className="text-surface-950 font-black hover:text-brand-600 transition-colors underline underline-offset-8 decoration-surface-200">{view === 'login' ? "Need membership? Apply here" : "Member already? Sign in"}</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mesh selection:bg-brand-500 selection:text-white">
      <Navbar
        user={user}
        onLogout={() => { setUser(null); localStorage.removeItem('user'); }}
        notificationsCount={notifications.length}
        toggleCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <section className="pt-48 pb-24 overflow-hidden">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-brand-50 text-brand-600 rounded-full text-xs font-black uppercase tracking-widest mb-10"><Sparkles size={14} fill="currentColor" /> Premium Digital Experience</div>
              <h1 className="text-7xl lg:text-[100px] font-display font-black text-surface-950 leading-[0.85] tracking-tighter mb-10">
                SCULPTED <br />
                <span className="gradient-text leading-[0.85]">LUXURY.</span>
              </h1>
              <p className="text-2xl text-surface-200 font-medium leading-relaxed mb-12 max-w-xl">Curated collection of high-performance items, backed by a resilient microservices skeleton.</p>
              <div className="flex flex-wrap gap-6 items-center">
                <button className="btn-primary flex items-center gap-3">Start Collecting <ArrowRight size={20} /></button>
                <div className="flex items-center gap-6">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map(i => <div key={i} className="w-12 h-12 rounded-2xl border-4 border-white overflow-hidden bg-surface-100 shadow-sm"><img src={`https://i.pravatar.cc/150?u=${i + 100}`} className="w-full h-full object-cover" /></div>)}
                  </div>
                  <p className="text-xs font-bold text-surface-200 leading-tight">2.5k+ Satisfied <br /> Collectors Worldwide</p>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative hidden lg:block">
              <div className="absolute -inset-10 bg-brand-500/5 blur-[120px] rounded-full -z-10" />
              <div className="aspect-[4/5] rounded-[80px] overflow-hidden shadow-premium bg-surface-100 relative group">
                <img src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=1200&q=90" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-10 bottom-10 glass-nav p-8 rounded-[40px] border border-white/40 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-xs font-black text-brand-600 uppercase mb-2 tracking-[0.2em]">Featured Release</p>
                  <p className="text-2xl font-black text-surface-950 mb-6 font-display leading-tight">Minimalist Monolith Chair</p>
                  <button className="w-full py-4 bg-surface-950 text-white rounded-[20px] font-black uppercase tracking-widest text-[10px] hover:bg-brand-500 transition-colors">Acquire Item</button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white/40 backdrop-blur-3xl border-y border-surface-200/20">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 px-4">
            <div className="max-w-xl">
              <p className="text-xs font-black text-brand-500 uppercase tracking-[0.3em] mb-4">Current Catalog</p>
              <h2 className="text-5xl md:text-6xl font-display font-black text-surface-950 tracking-tighter leading-none">THE <span className="text-surface-100">COLLECTION.</span></h2>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
              {['All', 'Furniture', 'Lighting', 'Artifacts'].map(f => (
                <button
                  key={f}
                  onClick={() => setActiveCategory(f)}
                  className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeCategory === f ? 'bg-surface-950 text-white shadow-lg' : 'bg-white border border-surface-200 text-surface-200 hover:border-surface-950 hover:text-surface-950'
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-20 min-h-[400px]">
            <AnimatePresence mode='popLayout'>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p: any) => (
                  <ProductCard key={p.id} product={p} onAddToCart={addToCart} onQuickView={setSelectedProduct} />
                ))
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full flex flex-col items-center justify-center py-20 text-surface-200 font-bold">
                  <Package size={64} className="mb-4 opacity-20" />
                  <p>No matches found in this collection.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProduct(null)} className="fixed inset-0 bg-surface-950/60 backdrop-blur-md z-[300]" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-white z-[310] rounded-[48px] overflow-hidden shadow-premium flex flex-col md:flex-row h-[90vh] md:h-auto">
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-surface-50 relative">
                <img src={selectedProduct.image} className="w-full h-full object-cover" />
                <button onClick={() => setSelectedProduct(null)} className="absolute top-6 left-6 w-12 h-12 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center text-surface-950 md:hidden"><X size={24} /></button>
              </div>
              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-brand-600 uppercase tracking-widest">Premium Entity</p>
                    <h2 className="text-4xl font-display font-black text-surface-950">{selectedProduct.name}</h2>
                  </div>
                  <button onClick={() => setSelectedProduct(null)} className="hidden md:flex w-12 h-12 bg-surface-50 rounded-2xl items-center justify-center text-surface-200 hover:text-surface-950 transition-colors"><X size={24} /></button>
                </div>

                <p className="text-lg text-surface-200 font-medium leading-relaxed mb-10">{selectedProduct.description} Built for resilience and geometric purity.</p>

                <div className="grid grid-cols-3 gap-4 mb-10">
                  <div className="p-4 bg-surface-50 rounded-3xl text-center border border-surface-200/20">
                    <ShieldCheck size={20} className="mx-auto mb-2 text-brand-500" />
                    <p className="text-[10px] font-black uppercase text-surface-200">Verified</p>
                  </div>
                  <div className="p-4 bg-surface-50 rounded-3xl text-center border border-surface-200/20">
                    <Star size={20} className="mx-auto mb-2 text-brand-500" />
                    <p className="text-[10px] font-black uppercase text-surface-200">Museum Grade</p>
                  </div>
                  <div className="p-4 bg-surface-50 rounded-3xl text-center border border-surface-200/20">
                    <Zap size={20} className="mx-auto mb-2 text-brand-500" />
                    <p className="text-[10px] font-black uppercase text-surface-200">Efficient</p>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between pt-10 border-t border-surface-100">
                  <span className="text-4xl font-display font-black text-surface-950">${selectedProduct.price}</span>
                  <button onClick={() => addToCart(selectedProduct)} className="btn-primary flex items-center gap-3">Add to Bag <ArrowRight size={20} /></button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer & Notifications (Same as before but refined) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-surface-950/80 backdrop-blur-md z-[200]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 220 }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[210] shadow-2xl p-12 flex flex-col">
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-4xl font-display font-black text-surface-950 flex items-center gap-4">Bag <span className="text-brand-500 text-sm font-black bg-brand-50 px-3 py-1 rounded-full uppercase">{cart.length}</span></h3>
                <button onClick={() => setIsCartOpen(false)} className="w-14 h-14 rounded-[20px] bg-surface-50 flex items-center justify-center text-surface-200 hover:text-surface-950 transition-colors border border-surface-200/20"><X size={28} /></button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-6 -mx-2 px-2 custom-scrollbar">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-30 gap-8 px-12">
                    <ShoppingBag size={100} strokeWidth={1} />
                    <p className="text-xl font-bold">Your digital bag is empty.</p>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} key={idx} className="flex gap-6 p-5 bg-surface-50 rounded-[40px] border border-surface-200/30">
                      <img src={item.image} className="w-24 h-24 rounded-[28px] object-cover" />
                      <div className="flex-1 py-1 flex flex-col justify-between">
                        <h4 className="font-bold text-surface-950 text-lg leading-tight">{item.name}</h4>
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-black text-brand-600">${item.price}</span>
                          <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="text-[10px] font-black text-red-400 uppercase tracking-widest hover:text-red-600 transition-colors">Discard</button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="mt-12 pt-12 border-t border-surface-100 flex flex-col gap-8">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-black text-surface-200 uppercase tracking-widest">Total Value</span>
                    <span className="text-5xl font-display font-black text-surface-950 tracking-tighter">${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
                  </div>
                  <button onClick={placeOrder} className="w-full bg-brand-500 text-white rounded-[32px] py-7 font-black text-xl hover:bg-brand-600 transition-all shadow-accent flex items-center justify-center gap-4">Transact Now <ChevronRight size={24} /></button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="fixed bottom-10 left-10 z-[220] flex flex-col gap-4">
        <AnimatePresence>
          {notifications.slice(-3).reverse().map((n: any, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -60, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} transition={{ type: 'spring' }} className="bg-surface-950 text-white px-8 py-5 rounded-[30px] shadow-2xl flex items-center gap-5 border border-white/5 max-w-md">
              <div className="relative">
                <div className="w-4 h-4 rounded-full bg-brand-400 animate-ping absolute inset-0" />
                <div className="w-4 h-4 rounded-full bg-brand-500 relative z-10" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-brand-500 uppercase tracking-[0.3em] mb-1">Broadcasting Live</span>
                <span className="text-sm font-bold tracking-tight">{n.message}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <footer className="py-20 bg-surface-950 text-white mt-12 rounded-t-[80px]">
        <div className="section-container text-center">
          <div className="text-7xl font-display font-black mb-10 tracking-tighter text-surface-800">NEXSTORE.</div>
          <p className="text-surface-200 text-sm font-medium opacity-50 mb-10 max-w-md mx-auto italic">Merging the boundary between digital architecture and physical luxury since 2025.</p>
          <div className="flex justify-center gap-8 mb-12">
            {['Instagram', 'Twitter', 'LinkedIn', 'Support'].map(s => <a key={s} href="#" className="text-xs font-black uppercase tracking-widest text-surface-200 hover:text-brand-500 transition-colors">{s}</a>)}
          </div>
          <p className="text-[10px] font-black text-surface-800 uppercase tracking-[0.5em]">Global Microservices Edition v1.0</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
