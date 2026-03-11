import { Menu, Share2, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';

interface Product {
  id: string;
  name: string;
  description: string;
  image_url: string;
  is_premium: boolean;
}

export default function App() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .limit(1)
          .single();

        if (error) throw error;
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, []);

  const logInteraction = async (type: string) => {
    if (!product) return;
    try {
      await supabase.from('interactions').insert({
        product_id: product.id,
        interaction_type: type,
        user_agent: navigator.userAgent
      });
      console.log(`Interaction logged: ${type}`);
    } catch (err) {
      console.error('Error logging interaction:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-benfica-dark">
        <Loader2 className="w-10 h-10 text-benfica-red animate-spin" />
      </div>
    );
  }

  // Fallback if no product found or Supabase not configured
  const displayProduct = product || {
    name: "Stitch: O Novo Mascote",
    description: "A união improvável entre o espírito indomável do Stitch e a mística gloriosa do Sport Lisboa e Benfica. Uma colaboração exclusiva que traz a energia do Estádio da Luz para o universo Disney.",
    image_url: "https://images.unsplash.com/photo-1511746015091-16730247c782?q=80&w=1000&auto=format&fit=crop",
    is_premium: true
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stadium-glow">
      {/* Header */}
      <header className="p-4 flex justify-between items-center sticky top-0 z-50 bg-benfica-dark/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-benfica-red rounded-full flex items-center justify-center font-black text-[10px] shadow-lg shadow-benfica-red/20">
            SLB
          </div>
          <span className="font-black tracking-tighter uppercase text-xl italic">Benfica</span>
        </div>
        <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <Menu className="w-8 h-8" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center px-6 py-10 max-w-lg mx-auto w-full">
        
        {/* Mascot Showcase */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full mb-12"
        >
          <div className="absolute -inset-4 bg-benfica-red opacity-10 blur-3xl rounded-full"></div>
          
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 aspect-[4/5]">
            <img 
              alt={displayProduct.name} 
              className="w-full h-full object-cover"
              src={displayProduct.image_url}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-benfica-dark/40 to-transparent"></div>
          </div>

          {displayProduct.is_premium && (
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-3 -right-2 bg-benfica-red text-white px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm shadow-xl z-10"
            >
              Premium Edition
            </motion.div>
          )}
        </motion.section>

        {/* Product Details */}
        <section className="text-center w-full space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter leading-none mb-2">
              {displayProduct.name.split(':')[0]}: <span className="text-benfica-red text-shadow-red">{displayProduct.name.split(':')[1]?.trim() || 'O Novo Mascote'}</span>
            </h1>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-medium px-2">
              {displayProduct.description}
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col gap-4 pt-4"
          >
            <button 
              onClick={() => logInteraction('view_details')}
              className="bg-benfica-red hover:bg-red-600 active:scale-[0.98] text-white font-black py-5 rounded-xl transition-all duration-300 uppercase tracking-[0.15em] text-sm shadow-lg shadow-benfica-red/20"
            >
              Ver Detalhes
            </button>
            <button 
              onClick={() => logInteraction('share')}
              className="bg-transparent border border-white/20 hover:bg-white/5 active:scale-[0.98] text-white font-black py-5 rounded-xl transition-all duration-300 uppercase tracking-[0.15em] text-sm flex items-center justify-center gap-3"
            >
              <Share2 className="w-5 h-5" />
              Partilhar
            </button>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="p-8 border-t border-white/5 text-center mt-auto">
        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em] leading-loose">
          © 2024 Sport Lisboa e Benfica & Disney Collaboration
        </p>
      </footer>
    </div>
  );
}
