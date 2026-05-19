import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { businessDetails } from '../data';

const Hero = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-stone-100 via-white to-amber-50/20">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl opacity-60"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-stone-200/20 blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Column: Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-stone-200 mb-6 text-xs font-bold text-amber-700 tracking-wider uppercase font-heading">
              <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>Celebrating 14+ Years of Design Excellence</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-tight mb-6 font-heading">
              Kolkata Interiors Designed with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-800">
                Elegance, Clarity
              </span>{' '}
              &amp; Turnkey Execution
            </h1>

            <p className="text-base md:text-lg text-stone-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Since {businessDetails.established}, {businessDetails.founder} and the team at <strong>{businessDetails.name}</strong> have transformed residential flats and commercial offices in {businessDetails.address}, Kolkata into refined, custom-built sanctuaries.
            </p>

            {/* Hyperlocal Trust Triggers */}
            <div className="space-y-3 mb-8 max-w-md mx-auto lg:mx-0 text-stone-700 text-sm font-semibold flex flex-col items-start justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>Custom Modular Kitchens &amp; Backlit Corian Mandirs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>BWP Waterproof Plywood &amp; Branded Hardware Only</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <span>Direct Turnkey Execution — No Third-Party Carpenter Markup</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                id="hero-consultation-cta"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-stone-900 hover:bg-amber-600 text-white font-bold text-base transition-all duration-300 shadow-lg hover:shadow-amber-500/20 flex items-center justify-center gap-2 font-heading"
              >
                Book Free Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                id="hero-portfolio-link"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-stone-850 border border-stone-200 hover:border-amber-400 font-bold text-base transition-all hover:bg-stone-50 flex items-center justify-center font-heading shadow-sm"
              >
                Explore Portfolio
              </a>
            </div>

            {/* Trust rating */}
            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start text-xs text-stone-500 font-medium">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 font-bold text-stone-700">5.0 Star Rated</span>
              </div>
              <span className="text-stone-300">|</span>
              <span>Kolkata &amp; {businessDetails.address} Specialist</span>
              <span className="text-stone-300">|</span>
              <span>Est. {businessDetails.established}</span>
            </div>
          </motion.div>

          {/* Right Column: Premium Video Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-stone-100">
              <video 
                src="/remove_the_person_only_the_roo.mp4" 
                autoPlay 
                loop 
                muted 
                playsInline
                className="w-full h-full object-cover pointer-events-none"
              ></video>
              
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>

              {/* Floating glassmorphic info badge */}
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl p-4 flex items-center gap-4 bg-white/90 backdrop-blur-md shadow-xl border border-white/20">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Star className="w-5 h-5 text-amber-600 fill-amber-600" />
                </div>
                <div>
                  <p className="font-bold text-stone-900 text-sm font-heading">Turnkey Craftsmanship</p>
                  <p className="text-xs text-amber-700 font-semibold uppercase tracking-wider">Flawless design integration from start to finish</p>
                </div>
              </div>
            </div>

            {/* Floating decoration badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -top-6 -right-4 bg-amber-600 text-white rounded-2xl p-4 shadow-xl hidden md:block border-2 border-white"
            >
              <p className="text-xl font-extrabold font-heading">14+ Years</p>
              <p className="text-xs font-semibold opacity-90">Design Excellence</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
