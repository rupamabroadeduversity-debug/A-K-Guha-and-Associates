import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolio } from '../data';
import { Sparkles, LayoutGrid } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  // Derive unique categories from portfolio items
  const categories = ['All', ...new Set(portfolio.map((item) => item.category))];

  const filteredPortfolio = portfolio.filter(
    (item) => activeFilter === 'All' || item.category === activeFilter
  );

  return (
    <section id="portfolio" className="py-24 bg-stone-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-amber-500 font-bold tracking-widest uppercase mb-3 text-xs font-heading">
              OUR COMPLETED SPACES
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white font-heading">
              A Glimpse of Refined Craftsmanship
            </h3>
            <p className="text-stone-400 mt-4 leading-relaxed font-sans">
              Each project represents a custom solution designed and executed by our in-house team. No standard templates, just bespoke styling built around our clients\' functional needs.
            </p>
          </div>
          
          <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-stone-800 border border-stone-700 text-stone-300 text-sm font-semibold self-start lg:self-auto font-heading">
            <LayoutGrid size={16} className="text-amber-500" />
            <span>Kolkata · Salt Lake · VIP Road · Newtown</span>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-stone-850 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold tracking-wide uppercase transition-all duration-300 font-heading cursor-pointer ${
                activeFilter === category
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/10'
                  : 'bg-stone-800 text-stone-400 hover:text-white hover:bg-stone-750'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Filtered Portfolio Cards */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPortfolio.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative rounded-3xl overflow-hidden h-96 w-full shadow-lg border border-stone-800 bg-stone-950"
              >
                {/* Product Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

                {/* Card Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wider mb-2 font-heading">
                    {item.category}
                  </span>
                  
                  <h4 className="text-white font-extrabold text-xl font-heading mb-1">
                    {item.title}
                  </h4>
                  
                  <p className="text-stone-300 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Portfolio;
