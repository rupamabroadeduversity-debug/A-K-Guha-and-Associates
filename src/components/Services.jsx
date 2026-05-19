import { motion } from 'framer-motion';
import { services } from '../data';

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-amber-700 font-bold tracking-widest uppercase mb-3 text-xs font-heading">
            WHAT WE SPECIALIZE IN
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-6 font-heading">
            Exquisite End-to-End Interior Execution
          </h3>
          <p className="text-stone-600 leading-relaxed font-sans max-w-2xl mx-auto">
            From modern space-saving modular kitchens to custom lighting layouts and spiritual Mandir designs, we deliver complete turnkey luxury on time and on budget.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group p-8 rounded-3xl bg-stone-50 hover:bg-[#FAF8F5] border border-stone-200/60 hover:border-amber-300/80 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300"
              >
                {/* Icon Container */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} />
                </div>
                
                <h4 className="text-xl font-bold text-stone-900 mb-3 font-heading tracking-tight">
                  {service.title}
                </h4>
                
                <p className="text-stone-600 text-sm leading-relaxed font-sans">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Service CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            id="services-consultation-cta"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-stone-900 text-white font-bold hover:bg-amber-600 transition-all duration-300 shadow-lg hover:shadow-stone-900/10 text-base font-heading"
          >
            Start Your Free consultation
          </a>
        </div>

      </div>
    </section>
  );
};

export default Services;
