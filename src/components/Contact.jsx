import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, MessageSquare, Check, Sparkles, Send } from 'lucide-react';
import { businessDetails } from '../data';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: 'Residential',
    budget: 'Under 3 Lakhs',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Phone number.');
      return;
    }

    // Format WhatsApp message text
    const waText = encodeURIComponent(
      `Hi ${businessDetails.name},\n\n` +
      `I would like to book a free design consultation. Here are my details:\n` +
      `• Name: ${formData.name}\n` +
      `• Phone: ${formData.phone}\n` +
      `• Project Type: ${formData.projectType}\n` +
      `• Estimated Budget: ${formData.budget}\n` +
      `• Additional Details: ${formData.message || 'None'}\n\n` +
      `Please let me know when you are available for a call.`
    );

    // Open WhatsApp URL
    window.open(`https://wa.me/${businessDetails.whatsapp}?text=${waText}`, '_blank');
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-amber-700 font-bold tracking-widest uppercase mb-3 text-xs font-heading">
            GET IN TOUCH
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-4 font-heading">
            Book a Free Design Consultation
          </h3>
          <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base max-w-xl mx-auto">
            Ready to remodel your space? Fill out the form to lock in a consultation with founder {businessDetails.founder}.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Side: Contact Information & Map (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact Details */}
            <div className="bg-stone-50 rounded-3xl p-8 border border-stone-200/60 space-y-6">
              
              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-900 font-heading mb-0.5">Call &amp; WhatsApp</h4>
                  <a
                    href={`tel:${businessDetails.phone}`}
                    className="text-stone-700 hover:text-amber-700 font-bold text-base transition-colors"
                  >
                    {businessDetails.phone}
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">Reach {businessDetails.founder} directly for inquiries.</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-900 font-heading mb-0.5">Email Support</h4>
                  <a
                    href={`mailto:${businessDetails.email}`}
                    className="text-stone-700 hover:text-amber-700 font-semibold text-sm transition-colors"
                  >
                    {businessDetails.email}
                  </a>
                  <p className="text-xs text-stone-500 mt-0.5">Get a formal quotation or reply in 24 hours.</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-900 font-heading mb-0.5">Our Location</h4>
                  <p className="text-stone-700 text-sm font-semibold">{businessDetails.address}</p>
                  <p className="text-stone-600 text-xs">{businessDetails.city}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{businessDetails.address} area, Kolkata</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-900 font-heading mb-0.5">Office Hours</h4>
                  <p className="text-stone-700 text-sm font-semibold">{businessDetails.hours}</p>
                  <p className="text-xs text-stone-500 mt-0.5">Closed on Sundays.</p>
                </div>
              </div>

            </div>

            {/* Map Embed */}
            <div className="h-64 rounded-3xl overflow-hidden shadow-md border border-stone-200 bg-stone-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14728.329864273294!2d88.41113038676239!3d22.641398863640277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89e248b17adab%3A0x6b6c0e5a8fb48398!2sDum%20Dum%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${businessDetails.name}, ${businessDetails.address}, Kolkata`}
              ></iframe>
            </div>

          </div>

          {/* Right Side: Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-stone-900 text-white rounded-3xl p-8 lg:p-10 shadow-xl border border-stone-850 relative overflow-hidden">
              
              {/* Form background accents */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-amber-500/10 blur-2xl"></div>
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 relative z-10"
                  >
                    <div className="mb-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2 font-heading">
                        <Sparkles size={12} />
                        <span>Free 3D Design Offer included</span>
                      </div>
                      <h4 className="text-xl font-bold font-heading">Request Call Back</h4>
                      <p className="text-stone-400 text-xs mt-1">Get custom layouts and transparent material costing suggestions.</p>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-stone-300 text-xs font-bold uppercase mb-2 tracking-wider font-heading">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Anirban Sen"
                        className="w-full px-5 py-3.5 rounded-xl bg-stone-850 border border-stone-800 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm font-sans"
                      />
                    </div>

                    {/* Phone & Project Type Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div>
                        <label className="block text-stone-300 text-xs font-bold uppercase mb-2 tracking-wider font-heading">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-5 py-3.5 rounded-xl bg-stone-850 border border-stone-800 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm font-sans"
                        />
                      </div>

                      {/* Project Type */}
                      <div>
                        <label className="block text-stone-300 text-xs font-bold uppercase mb-2 tracking-wider font-heading">
                          Space / Project Type
                        </label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="w-full px-5 py-3.5 rounded-xl bg-stone-850 border border-stone-800 text-white focus:outline-none focus:border-amber-500 text-sm font-sans cursor-pointer"
                        >
                          <option value="Residential">Full Home Interior (Flats)</option>
                          <option value="Modular Kitchen">Modular Kitchen</option>
                          <option value="Commercial">Office / Commercial Space</option>
                          <option value="Corian Mandir">Custom Corian Mandir</option>
                          <option value="Living Room">Living &amp; Bedroom Makeover</option>
                        </select>
                      </div>
                    </div>

                    {/* Estimated Budget */}
                    <div>
                      <label className="block text-stone-300 text-xs font-bold uppercase mb-2 tracking-wider font-heading">
                        Estimated Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-5 py-3.5 rounded-xl bg-stone-850 border border-stone-800 text-white focus:outline-none focus:border-amber-500 text-sm font-sans cursor-pointer"
                      >
                        <option value="Under 3 Lakhs">Under ₹3 Lakhs</option>
                        <option value="3 to 6 Lakhs">₹3 Lakhs – ₹6 Lakhs</option>
                        <option value="6 to 10 Lakhs">₹6 Lakhs – ₹10 Lakhs</option>
                        <option value="Above 10 Lakhs">Above ₹10 Lakhs</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-stone-300 text-xs font-bold uppercase mb-2 tracking-wider font-heading">
                        Project Details / Specific Requests
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="4"
                        placeholder="Briefly describe your requirements (e.g. 3BHK flat modular kitchen and sliding wardrobes in master bedroom...)"
                        className="w-full px-5 py-3.5 rounded-xl bg-stone-850 border border-stone-800 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm font-sans resize-none"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold transition-all duration-300 flex items-center justify-center gap-2 font-heading cursor-pointer shadow-lg shadow-amber-600/10 text-base"
                    >
                      <Send size={18} />
                      Send Inquiry via WhatsApp
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center space-y-6 relative z-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Check size={36} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-bold font-heading text-white">Consultation Request Prepared!</h4>
                      <p className="text-stone-400 text-sm max-w-sm mx-auto leading-relaxed">
                        We have opened WhatsApp to draft your design briefing. Send the message directly to {businessDetails.founder} to get your free layout suggestion!
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-stone-800 hover:bg-stone-750 text-white text-xs font-bold uppercase tracking-wider font-heading cursor-pointer transition-colors"
                    >
                      Fill Form Again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
