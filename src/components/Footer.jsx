import { Sparkles } from 'lucide-react';
import { businessDetails, navLinks } from '../data';

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-stone-900 pb-12">
          
          {/* Brand Intro Column */}
          <div className="md:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white shadow-md">
                <Sparkles size={20} />
              </div>
              <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                A K GUHA <span className="text-amber-500">&amp; ASSOCIATES</span>
              </span>
            </div>
            <p className="text-stone-400 mb-6 max-w-sm text-sm leading-relaxed">
              Delivering premium turnkey residential flats, corporate offices, modular kitchens, and custom space execution across Kolkata since {businessDetails.established}.
            </p>
            
            {/* WhatsApp Contact Link */}
            <div className="flex gap-4">
              <a 
                href={`https://wa.me/${businessDetails.whatsapp}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors border border-stone-800 text-stone-300 shadow-sm"
                aria-label="Contact us on WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs font-heading">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-amber-500 transition-colors duration-250">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs font-heading">
              Contact Detail
            </h4>
            <ul className="space-y-3 text-stone-400 text-sm">
              <li className="font-bold text-white text-base">{businessDetails.phone}</li>
              <li className="text-xs text-stone-400">{businessDetails.email}</li>
              <li className="pt-2">{businessDetails.address}</li>
              <li className="text-xs">{businessDetails.city}</li>
              <li className="mt-4 pt-4 border-t border-stone-900 text-amber-500 font-bold text-xs uppercase tracking-wider font-heading">
                {businessDetails.hours}
              </li>
            </ul>
          </div>
          
        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 gap-4">
          <p>&copy; {new Date().getFullYear()} {businessDetails.name}. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Concept Mockup by</span>
            <span className="font-bold text-stone-300">Pantechsoft</span>
          </div>
        </div>
        
        <div className="mt-6 text-center text-[10px] text-stone-600 max-w-2xl mx-auto">
          Disclaimer: This is a premium design concept mockup built for {businessDetails.name} to demonstrate modern digital layout opportunities. All branding represents the client brief.
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
