import { motion } from 'framer-motion';
import { processSteps } from '../data';
import { Sparkles, Calendar, PenTool, Hammer, Key } from 'lucide-react';

const Process = () => {
  const getIcon = (id) => {
    switch (id) {
      case 1:
        return <Calendar className="w-6 h-6 text-amber-600" />;
      case 2:
        return <PenTool className="w-6 h-6 text-amber-600" />;
      case 3:
        return <Hammer className="w-6 h-6 text-amber-600" />;
      case 4:
        return <Key className="w-6 h-6 text-amber-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-amber-700 font-bold tracking-widest uppercase mb-3 text-xs font-heading">
            HOW WE WORK
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-6 font-heading">
            Our Flawless 4-Step Journey
          </h3>
          <p className="text-stone-600 leading-relaxed font-sans max-w-xl mx-auto">
            From your initial thought to physical handover, we make the interior transformation process completely transparent, prompt, and stress-free.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-stone-200 -translate-y-12 -z-10"></div>

          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative p-8 rounded-3xl bg-white border border-stone-200 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Step number badge */}
              <div className="absolute -top-4 left-6 px-3 py-1 rounded-full bg-stone-900 text-white font-bold text-xs font-heading">
                0{step.id}
              </div>

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center border border-amber-100 mb-6 group-hover:scale-110 transition-transform duration-300">
                {getIcon(step.id)}
              </div>

              <h4 className="text-lg font-bold text-stone-900 mb-3 font-heading tracking-tight">
                {step.title}
              </h4>
              
              <p className="text-stone-600 text-xs leading-relaxed font-sans">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
