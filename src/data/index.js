import { 
  Palette, 
  Home, 
  Building, 
  Utensils, 
  Sparkles, 
  Hammer, 
  Sofa, 
  ShieldCheck, 
  Award, 
  Users, 
  MapPin, 
  Clock, 
  Heart,
  FileCheck
} from 'lucide-react';

export const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Our Process', href: '#process' },
  { name: 'FAQ', href: '#faq' },
];

export const services = [
  {
    id: 1,
    title: 'Residential Interiors',
    description: 'Bespoke end-to-end luxury home designs, smart space-saving layouts, and turnkey execution tailored to your family\'s lifestyle.',
    icon: Home,
    color: 'from-amber-600 to-amber-850',
  },
  {
    id: 2,
    title: 'Modular Kitchens',
    description: 'Ergonomic, water-resistant, high-gloss modular kitchens designed with top-tier hardware (Hettich/Hafele) for absolute culinary ease.',
    icon: Utensils,
    color: 'from-amber-500 to-amber-700',
  },
  {
    id: 3,
    title: 'Commercial & Offices',
    description: 'Productivity-boosting, modern workspaces, luxury retail interiors, and clinic designs engineered for functional and visual brand impact.',
    icon: Building,
    color: 'from-stone-700 to-stone-900',
  },
  {
    id: 4,
    title: 'Corian Mandir Design',
    description: 'Exquisite, custom spiritual sanctuaries featuring intricate CNC jaali designs, ambient backlit panels, and seamless Corian styling.',
    icon: Sparkles,
    color: 'from-yellow-600 to-amber-700',
  },
  {
    id: 5,
    title: 'Living & Bedroom Makeovers',
    description: 'Transformative designs utilizing modular wardrobes, designer headboards, ambient profile lighting, and premium wallpaper accents.',
    icon: Sofa,
    color: 'from-amber-700 to-amber-900',
  },
  {
    id: 6,
    title: 'Custom Furniture & Woodworking',
    description: 'In-house precision carpentry, premium designer sofas, customized TV units, and long-lasting veneers built to look stunning for decades.',
    icon: Hammer,
    color: 'from-stone-600 to-stone-800',
  },
];

export const features = [
  {
    title: '14+ Years of Legacy',
    description: 'Serving Kolkata families and commercial businesses since 2012 with consistent quality and premium design execution.',
    icon: Award,
  },
  {
    title: 'Turnkey Handover & Integrity',
    description: 'No third-party hassle. From layouts to polishing, we manage materials, carpenters, plumbers, and electricians directly.',
    icon: ShieldCheck,
  },
  {
    title: 'Premium Raw Materials Only',
    description: 'We construct using premium plywood (CenturyPly/Greenply), branded laminates, and Hettich hardware. No compromises.',
    icon: FileCheck,
  },
];

export const portfolio = [
  {
    id: 1,
    title: 'Modern Living Room',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    desc: 'L-shaped custom sofa, premium louvers, and hidden LED profile lighting in Dum Dum.',
  },
  {
    id: 2,
    title: 'High-Gloss Modular Kitchen',
    category: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    desc: 'Acrylic finish shutters with Hafele tandem boxes and customized profile handles.',
  },
  {
    id: 3,
    title: 'Ergonomic Corporate Office',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    desc: 'Clean corporate layout in Salt Lake Sector V featuring glass cabins and collaborative zones.',
  },
  {
    id: 4,
    title: 'Luxury Master Bedroom',
    category: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    desc: 'Tufted headboard, built-in sliding wardrobe, and warm veneer panel highlights.',
  },
  {
    id: 5,
    title: 'CNC Backlit Corian Mandir',
    category: 'Special Projects',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    desc: 'Custom temple layout with glowing jaali designs and marble finish Corian platform.',
  },
  {
    id: 6,
    title: 'Cozy Accent Dining Space',
    category: 'Living Room',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    desc: 'Custom dining set, mirror accents, and contemporary geometric hanging pendants.',
  },
];

export const processSteps = [
  {
    id: 1,
    title: 'Design Consultation & Briefing',
    description: 'We meet at your space to discuss layout options, functionality needs, aesthetic tastes, and budget configurations.',
  },
  {
    id: 2,
    title: 'Photorealistic 3D Renders',
    description: 'Our designers prepare detailed layouts and 3D visual previews so you can experience colors and lighting before we start work.',
  },
  {
    id: 3,
    title: 'In-House Woodworking',
    description: 'To avoid onsite dust and delay, modular cabinetry, kitchen carcasses, and wardrobes are fabricated in our workshop under strict supervision.',
  },
  {
    id: 4,
    title: 'Turnkey Handover',
    description: 'Our expert team installs everything—including lighting, plumbing, and paint updates—leaving your space clean, polished, and ready to enjoy.',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Anirban Sen',
    role: 'Homeowner, Dum Dum',
    content: 'We hired A K Guha and Associates for our 3BHK flat in Dum Dum. Mr. Guha and his team handled everything — electrical work, modular wardrobes, false ceilings, and the kitchen. Absolutely transparent, no hidden costs, and they delivered exactly on time.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Dr. Sharmila Banerjee',
    role: 'Clinic Owner, Salt Lake',
    content: 'A K Guha and Associates renovated our medical clinic. They designed an ergonomic reception and optimized the cabin space. Since they have been operating in Kolkata since 2012, their local network and design execution quality are unmatched.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Rajesh & Swati Das',
    role: 'Modular Kitchen Client, Lake Town',
    content: 'The modular kitchen they installed is spectacular. Swati loves the soft-closing cabinets and corner carousel units. Guha da guided us personally on choosing high-quality waterproof BWR plywood. Highly recommended!',
    rating: 5,
  },
];

export const faqs = [
  {
    question: 'Where is the A K Guha and Associates office based?',
    answer: 'Our office is located in Dum Dum, Kolkata. We execute premium residential and commercial projects across Dum Dum, Salt Lake, Newtown, Lake Town, and surrounding regions in West Bengal.',
  },
  {
    question: 'How long has A K Guha and Associates been in business?',
    answer: 'We have been delivering professional interior decoration and execution services in Kolkata since 2012. Our tenure is built on premium materials, transparent pricing, and direct client trust.',
  },
  {
    question: 'Do you charge for the initial site visit and design consultation?',
    answer: 'The initial consultation is completely free of charge. We will visit your site, understand your layout requirements, and provide a basic layout suggestion and cost estimation.',
  },
  {
    question: 'What materials do you use for kitchens and wardrobes?',
    answer: 'We exclusively use BWR/BWP (Waterproof/Boiling Water Resistant) plywood for kitchens and wet areas, and premium MR-grade plywood for wardrobes and cabinets. We style these with high-quality laminates or acrylics and utilize branded soft-close hardware from Hettich, Hafele, or Ebco.',
  },
  {
    question: 'Do you customize Corian Mandirs and CNC jaalis?',
    answer: 'Yes! Custom-designed, backlit Corian Mandirs and CNC jaali partitions are one of our core specialties. We design them custom-fit to your wall space and layout preferences.',
  },
  {
    question: 'What does "turnkey execution" mean?',
    answer: 'Turnkey means we manage the entire project from start to finish. You do not have to hire separate plumbers, painters, false ceiling technicians, or electricians. We coordinate everything and hand over a finished, clean, and ready-to-move-in space.',
  },
];

export const businessDetails = {
  name: 'A K Guha and Associates',
  founder: 'A. K. Guha',
  role: 'Founder & Principal Consultant',
  tagline: 'Premium Residential & Commercial Interior Decoration',
  address: 'Dum Dum',
  city: 'Kolkata, West Bengal',
  phone: '+91 98304 90940',
  whatsapp: '919830490940',
  email: 'info@akguhaandassociates.com',
  hours: 'Mon – Sat: 10:00 AM – 7:30 PM',
  established: 2012,
};
