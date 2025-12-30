import { motion } from 'framer-motion';
import { ShoppingBag, User, Bell, Package, Search, LogOut } from 'lucide-react';

export const Navbar = ({ user, onLogout, notificationsCount, toggleCart, searchQuery, setSearchQuery }: any) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] glass-nav transition-all duration-300">
            <div className="section-container h-24 flex justify-between items-center">
                {/* Brand */}
                <div className="flex items-center gap-10">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => window.location.href = '/'}
                    >
                        <div className="w-12 h-12 bg-brand-500 rounded-2xl flex items-center justify-center text-white shadow-accent">
                            <Package size={24} strokeWidth={2.5} />
                        </div>
                        <span className="text-2xl font-display font-black tracking-tight text-surface-950">
                            Nex<span className="text-brand-500">Store</span>
                        </span>
                    </motion.div>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-8 border-l border-surface-200/50 pl-10 h-10">
                        {['Collections', 'New Arrivals', 'About', 'Logistics'].map(link => (
                            <a key={link} href="#" className="text-sm font-bold text-surface-200 hover:text-brand-500 transition-colors uppercase tracking-widest">{link}</a>
                        ))}
                    </div>
                </div>

                {/* Actions Container */}
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center bg-surface-50 rounded-2xl px-4 py-2 border border-surface-200/30 gap-3">
                        <Search size={18} className="text-surface-200" />
                        <input
                            type="text"
                            placeholder="Quick Search..."
                            className="bg-transparent border-none outline-none text-sm font-medium w-40 focus:w-60 transition-all"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <NavIcon icon={<Bell size={22} />} badge={notificationsCount} />
                        <NavIcon icon={<ShoppingBag size={22} />} onClick={toggleCart} badge={0} />
                    </div>

                    <div className="h-10 w-px bg-surface-200/50 mx-2" />

                    {user ? (
                        <div className="flex items-center gap-3">
                            <div className="hidden md:block text-right">
                                <p className="text-[10px] font-black text-brand-500 uppercase tracking-widest leading-none mb-1">Authenticated</p>
                                <p className="text-sm font-bold text-surface-950 leading-none">{user.email.split('@')[0]}</p>
                            </div>
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={onLogout}
                                className="w-12 h-12 rounded-2xl bg-surface-950 text-white flex items-center justify-center hover:bg-brand-600 transition-colors"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </motion.button>
                        </div>
                    ) : (
                        <button
                            onClick={() => window.location.href = '/login'}
                            className="px-8 py-3.5 bg-brand-500 text-white rounded-2xl font-bold text-sm hover:bg-brand-600 transition-all shadow-accent"
                        >
                            Get Started
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};

const NavIcon = ({ icon, badge, onClick }: any) => (
    <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        className="relative w-12 h-12 flex items-center justify-center text-surface-800 hover:bg-surface-50 rounded-2xl border border-transparent hover:border-surface-200/30 transition-all"
    >
        {icon}
        {badge > 0 && <span className="absolute top-2 right-2 w-4 h-4 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">{badge}</span>}
    </motion.button>
);
