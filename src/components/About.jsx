import { motion } from 'framer-motion';
import { features, businessDetails } from '../data';
import { Award, ShieldCheck, Home } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-stone-900 text-white relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-amber-500/10 blur-[120px]"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-stone-500/10 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text & Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-amber-500 font-bold tracking-widest uppercase mb-3 text-xs font-heading">
              CRAFTING SINCE {businessDetails.established}
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight font-heading">
              Our Legacy of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
                Honest Craftsmanship
              </span>
            </h3>

            <p className="text-stone-300 text-base md:text-lg mb-6 leading-relaxed">
              Founder <strong className="text-white">{businessDetails.founder}</strong> started {businessDetails.name} in {businessDetails.address}, Kolkata, with a single promise: to offer premium, durable residential and commercial interior solutions with absolute material honesty.
            </p>

            <p className="text-stone-400 text-sm md:text-base mb-8 leading-relaxed">
              We operate an independent, specialized execution team. Rather than outsourcing your home carpentry to transient third-party contractors, we build everything in our dedicated local workshop. This keeps costs down, speeds up installation, and guarantees perfect joints and alignments on every cabinet.
            </p>

            {/* Features from data */}
            <div className="space-y-6">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-amber-500 border border-white/10">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1 text-white font-heading">{feature.title}</h4>
                      <p className="text-stone-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Graphic / Stats Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual Image (Premium Room design) */}
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative">
              <img 
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Luxury kitchen execution details"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-stone-950/30"></div>
            </div>

            {/* Stats Card */}
            <div className="absolute -bottom-8 -left-6 rounded-2xl p-6 hidden md:block bg-amber-600 shadow-2xl border border-amber-500">
              <div className="text-white font-black text-4xl mb-1 font-heading">14+ <span className="text-lg font-bold block md:inline">Years</span></div>
              <div className="text-amber-100 text-xs font-semibold uppercase tracking-wider">Trusted in Kolkata</div>
            </div>

            {/* Second accent card */}
            <div className="absolute -top-6 -right-4 rounded-2xl p-4 hidden md:block bg-stone-900/90 backdrop-blur border border-white/10 shadow-xl">
              <div className="text-amber-500 text-xs font-bold uppercase tracking-wider">In-House Manufacturing</div>
              <div className="text-white font-bold text-base font-heading mt-1">{businessDetails.address} Workshop</div>
              <div className="text-stone-400 text-xs mt-0.5">Custom woodworking, sizing &amp; polishing</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
