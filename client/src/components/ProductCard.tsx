import { motion } from 'framer-motion';
import { Plus, ArrowUpRight, Heart } from 'lucide-react';

export const ProductCard = ({ product, onAddToCart, onQuickView }: any) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative flex flex-col"
        >
            {/* Decorative Blur Background */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[40px] -z-10" />

            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-surface-100 mb-6">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* Floating Badges */}
                <div className="absolute top-5 left-5">
                    <span className="px-4 py-1.5 bg-white/90 backdrop-blur rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                        Premium
                    </span>
                </div>

                <button className="absolute top-5 right-5 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-surface-400 hover:text-red-500 transition-all shadow-sm translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-75">
                    <Heart size={18} />
                </button>

                {/* Quick View Button */}
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="absolute inset-x-5 bottom-5 h-12 bg-white/95 backdrop-blur rounded-[20px] flex items-center justify-center gap-2 text-sm font-bold shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                >
                    Quick View <ArrowUpRight size={16} />
                </motion.button>
            </div>

            {/* Info */}
            <div className="px-2">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-display font-bold text-surface-950 flex-1 leading-tight">{product.name}</h3>
                    <span className="text-xl font-black text-brand-600 ml-4">${product.price}</span>
                </div>

                <p className="text-sm font-medium text-surface-200 mb-6 leading-relaxed line-clamp-2">
                    {product.description}
                </p>

                <button
                    onClick={() => onAddToCart(product)}
                    className="flex items-center gap-3 text-sm font-black text-surface-950 group/btn"
                >
                    <div className="w-10 h-10 rounded-full border border-surface-200 flex items-center justify-center group-hover/btn:bg-brand-500 group-hover/btn:border-brand-500 group-hover/btn:text-white transition-all duration-300">
                        <Plus size={20} />
                    </div>
                    <span className="group-hover/btn:text-brand-500 transition-colors uppercase tracking-widest text-[10px]">Add to Bag</span>
                </button>
            </div>
        </motion.div>
    );
};
