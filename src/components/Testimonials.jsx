import { motion } from 'framer-motion';
import { testimonials } from '../data';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-amber-700 font-bold tracking-widest uppercase mb-3 text-xs font-heading">
            REVIEWS FROM CLIENTS
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-6 font-heading">
            Trusted by Kolkata Families
          </h3>
          <p className="text-stone-600 leading-relaxed font-sans max-w-xl mx-auto">
            Read the direct feedback from homeowners and commercial property clients in Dum Dum, Salt Lake, Newtown, and nearby areas.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white text-stone-800 rounded-3xl p-8 shadow-sm hover:shadow-xl border border-stone-200/80 relative group hover:-translate-y-2 transition-all duration-300"
            >
              {/* Quote Mark Accent */}
              <div className="absolute top-8 right-8 text-stone-100 group-hover:text-amber-50 transition-colors duration-300">
                <Quote size={48} className="fill-current" />
              </div>

              {/* Star Rating */}
              <div className="flex gap-1 mb-6 relative z-10">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-550 text-amber-550" />
                ))}
              </div>

              {/* Testimonial Quote */}
              <p className="text-stone-650 mb-8 relative z-10 text-sm italic leading-relaxed font-sans">
                "{testimonial.content}"
              </p>

              {/* Author Details */}
              <div className="flex items-center gap-4 relative z-10 border-t border-stone-100 pt-5">
                <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center font-bold text-sm font-heading">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-stone-900 text-sm font-heading">{testimonial.name}</h5>
                  <p className="text-xs text-stone-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
