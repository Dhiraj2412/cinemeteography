import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Menu, X } from "lucide-react";

export default function Home() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="w-full overflow-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* SECTION 1: NAVIGATION */}
      <nav className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-foreground/10">
        {/* Desktop nav */}
        <div className="hidden md:flex container mx-auto px-4 lg:px-8 py-4 flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-6 lg:space-x-12 text-sm tracking-widest font-medium uppercase text-foreground/80">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          </div>
          <div className="flex flex-col items-center justify-center -mt-2">
            <h1 className="text-3xl md:text-5xl font-serif tracking-tight text-foreground">CLICKSHOT MEDIA</h1>
            <p className="text-[0.6rem] tracking-[0.3em] font-medium uppercase mt-1 text-foreground/70">Photography & Films</p>
          </div>
          <div className="flex items-center space-x-6 lg:space-x-12 text-sm tracking-widest font-medium uppercase text-foreground/80">
            <Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
            <Link href="/investment" className="hover:text-primary transition-colors">Investment</Link>
            <Link
              href="/inquire"
              className="px-6 py-2 border-2 border-foreground hover:bg-foreground hover:text-background transition-all shadow-sm"
              style={{ borderRadius: "50%" }}
            >Inquire</Link>
          </div>
        </div>

        {/* Mobile nav bar */}
        <div className="flex md:hidden items-center justify-between px-4 py-3">
          <button
            data-testid="button-mobile-nav-toggle"
            onClick={() => setMobileNavOpen(o => !o)}
            className="text-foreground p-1"
            aria-label="Toggle menu"
          >
            {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="flex flex-col items-center">
            <span className="text-xl font-serif tracking-tight text-foreground">CLICKSHOT MEDIA</span>
            <span className="text-[0.5rem] tracking-[0.3em] font-medium uppercase text-foreground/70">Photography & Films</span>
          </div>
          <Link
            href="/inquire"
            className="px-4 py-1.5 text-xs border border-foreground tracking-widest uppercase font-medium"
            style={{ borderRadius: "50%" }}
          >Inquire</Link>
        </div>

        {/* Mobile nav drawer */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden bg-background/98 border-t border-foreground/10"
            >
              <div className="flex flex-col items-center py-4 space-y-4 text-sm tracking-widest font-medium uppercase text-foreground/80">
                <Link href="/" onClick={() => setMobileNavOpen(false)} className="hover:text-primary transition-colors">Home</Link>
                <Link href="/about" onClick={() => setMobileNavOpen(false)} className="hover:text-primary transition-colors">About</Link>
                <Link href="/blog" onClick={() => setMobileNavOpen(false)} className="hover:text-primary transition-colors">Blog</Link>
                <Link href="/portfolio" onClick={() => setMobileNavOpen(false)} className="hover:text-primary transition-colors">Portfolio</Link>
                <Link href="/investment" onClick={() => setMobileNavOpen(false)} className="hover:text-primary transition-colors">Investment</Link>
                <Link
                  href="/inquire"
                  onClick={() => setMobileNavOpen(false)}
                  className="px-8 py-2 border border-foreground hover:bg-foreground hover:text-background transition-all tracking-widest uppercase text-sm font-medium"
                  style={{ borderRadius: "50%" }}
                >Inquire</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SECTION 2: HERO */}
      <section className="relative w-full md:min-h-[90vh] flex flex-col items-center justify-center py-6 md:py-20 bg-background overflow-hidden">
        {/* CSS Noise Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
          <div className="relative w-full max-w-5xl">
            {/* SVG Botanicals */}
            <div className="absolute -left-12 -top-12 w-48 h-48 opacity-60 text-primary hidden md:block">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full rotate-[-15deg]">
                <path d="M50 100 C50 100 45 80 30 70 C15 60 5 65 5 65 C5 65 20 50 35 55 C50 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 55 80 70 70 C85 60 95 65 95 65 C95 65 80 50 65 55 C50 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 40 60 30 40 C20 20 15 10 15 10 C15 10 30 20 45 40 C60 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 60 60 70 40 C80 20 85 10 85 10 C85 10 70 20 55 40 C40 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 48 40 45 10 C42 -10 40 -20 40 -20 C40 -20 50 -5 52 20 C55 40 50 100 50 100 Z" />
              </svg>
            </div>
            
            <div className="absolute -right-12 bottom-12 w-48 h-48 opacity-60 text-primary hidden md:block">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full rotate-[165deg]">
                <path d="M50 100 C50 100 45 80 30 70 C15 60 5 65 5 65 C5 65 20 50 35 55 C50 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 55 80 70 70 C85 60 95 65 95 65 C95 65 80 50 65 55 C50 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 40 60 30 40 C20 20 15 10 15 10 C15 10 30 20 45 40 C60 60 50 100 50 100 Z" />
                <path d="M50 100 C50 100 60 60 70 40 C80 20 85 10 85 10 C85 10 70 20 55 40 C40 60 50 100 50 100 Z" />
              </svg>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="w-full aspect-[16/9] md:aspect-[2/1] rounded-[100px] overflow-hidden shadow-2xl relative z-10"
            >
              <img 
                src="/images/hero.jpg" 
                alt="Romantic couple at golden hour" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Overlaid Polaroid */}
            <motion.div 
              initial={{ opacity: 0, rotate: -20, x: -50 }}
              animate={{ opacity: 1, rotate: -8, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="absolute bottom-0 left-0 md:bottom-8 md:-left-24 bg-white p-3 md:p-4 pb-8 md:pb-12 shadow-xl z-20 w-28 sm:w-36 md:w-64"
            >
              <img 
                src="/images/polaroid1.jpg" 
                alt="Candid moment" 
                className="w-full aspect-square object-cover bg-gray-100"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TAGLINE */}
      <section className="w-full py-12 sm:py-16 md:py-32 bg-background relative z-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            <div className="md:col-span-5 relative h-[280px] sm:h-[360px] md:h-[500px]">
              <motion.div 
                whileInView={{ opacity: 1, rotate: 6, x: 0 }}
                initial={{ opacity: 0, rotate: 0, x: -30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="absolute top-2 right-2 md:top-10 md:right-10 bg-white p-3 md:p-4 pb-8 md:pb-16 shadow-xl w-28 sm:w-40 md:w-64 z-10"
              >
                <img src="/images/polaroid2.jpg" alt="Candid couple" className="w-full aspect-square object-cover" />
              </motion.div>
              
              <motion.div 
                whileInView={{ opacity: 1, rotate: -4, x: 0 }}
                initial={{ opacity: 0, rotate: -10, x: -30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute bottom-2 left-2 md:bottom-10 md:left-10 bg-white p-3 md:p-4 pb-8 md:pb-16 shadow-xl w-28 sm:w-40 md:w-64 z-20"
              >
                <img src="/images/polaroid1.jpg" alt="Candid couple" className="w-full aspect-square object-cover" />
              </motion.div>
            </div>

            <div className="md:col-span-7 flex flex-col items-start space-y-8">
              <motion.h2 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.1] text-foreground tracking-tight"
              >
                YOU NEVER KNOW WHAT MOMENT YOU'LL MISS MOST UNTIL IT'S GONE.
              </motion.h2>
              
              <p className="text-xl md:text-2xl font-serif italic text-primary">
                Clean frames. Real connection. Premium storytelling.
              </p>
              
              <p className="text-base md:text-lg text-foreground/80 max-w-2xl leading-relaxed">
                At Clickshot Media, every frame is built around emotion, elegance, and atmosphere. From intimate portraits to wedding rituals, we preserve the expressions, details, movement, and quiet pauses that make your story personal.
              </p>
              
              <Link 
                href="/portfolio" 
                className="inline-block mt-4 px-10 py-4 border border-foreground hover:bg-foreground hover:text-background transition-all tracking-widest uppercase text-sm font-medium"
                style={{ borderRadius: "50% / 100%" }}
              >
                View Portfolio
              </Link>
            </div>
          </div>
          
          <div className="mt-24 text-center">
            <motion.p 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              className="font-script text-5xl md:text-7xl text-primary"
            >
              Wedding, engagement, baptism & portrait photographer
            </motion.p>
          </div>
        </div>
      </section>

      {/* SECTION 4: OLIVE AUTHENTICITY SECTION */}
      <section className="relative w-full py-14 sm:py-20 md:py-32 bg-primary text-primary-foreground overflow-hidden">
        {/* Subtle canvas texture */}
        <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'1.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
        
        {/* Giant watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden flex justify-center pointer-events-none opacity-5">
          <h2 className="font-display font-black text-[15vw] leading-none whitespace-nowrap">
            AUTHENTICITY
          </h2>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative h-[320px] sm:h-[420px] md:h-[600px] w-full flex justify-center items-center">
              <motion.div 
                whileInView={{ opacity: 1, rotate: -5, scale: 1 }}
                initial={{ opacity: 0, rotate: -15, scale: 0.9 }}
                viewport={{ once: true }}
                className="absolute z-10 w-36 sm:w-52 md:w-80 left-0 md:left-10 top-6 md:top-10 shadow-2xl"
              >
                <img src="/images/auth1.jpg" alt="Candid laughter" className="w-full h-auto object-cover rounded-sm border-4 border-white/10" />
                <p className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-12 font-script text-2xl md:text-4xl text-primary-foreground drop-shadow-md rotate-[-10deg]">
                  Documenting the in-between
                </p>
              </motion.div>
              
              <motion.div 
                whileInView={{ opacity: 1, rotate: 6, scale: 1 }}
                initial={{ opacity: 0, rotate: 15, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="absolute z-20 w-32 sm:w-48 md:w-72 right-0 md:right-10 bottom-6 md:bottom-10 shadow-2xl"
              >
                <img src="/images/auth2.jpg" alt="Candid reception" className="w-full h-auto object-cover rounded-sm border-4 border-white/10" />
                <p className="absolute -top-8 -left-8 md:-top-12 md:-left-16 font-script text-2xl md:text-4xl text-primary-foreground drop-shadow-md rotate-[5deg]">
                  Photos that feel like YOU
                </p>
              </motion.div>
            </div>

            <div className="flex flex-col items-start space-y-6">
              <p className="text-sm font-medium tracking-[0.2em] uppercase border-b border-primary-foreground/30 pb-2">
                Elegant Wedding & Engagement Stories
              </p>
              
              <h2 className="font-display text-5xl md:text-7xl font-bold leading-[1.1]">
                NATURAL MOMENTS. EDITORIAL FEEL. REAL EMOTION.
              </h2>
              
              <p className="text-lg text-primary-foreground/90 leading-relaxed font-sans max-w-xl">
                Our sessions are directed without making the visuals look forced. We guide posture, movement, light, and mood while keeping the final photographs honest and cinematic. The result is a portfolio that feels premium, personal, and natural.
              </p>
              
              <Link 
                href="/about" 
                className="inline-block mt-8 px-10 py-4 border border-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all tracking-widest uppercase text-sm font-medium"
                style={{ borderRadius: "50% / 100%" }}
              >
                Explore Style
              </Link>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 5: DARK TESTIMONIAL — REAL WEDDING MOMENTS */}
      <section className="w-full bg-secondary text-secondary-foreground py-14 sm:py-20 md:py-32 relative overflow-hidden">
        {/* Giant watermark */}
        <div className="absolute top-20 right-0 overflow-hidden pointer-events-none opacity-5">
          <h2 className="font-serif font-bold text-[12vw] leading-none whitespace-nowrap">
            KIND WORDS
          </h2>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="flex flex-col items-start space-y-10 lg:pr-12">
              <p className="text-2xl md:text-4xl font-serif italic leading-relaxed text-secondary-foreground/90">
                "The photographs felt elegant, emotional, and very personal. Every important ritual, smile, detail, and candid moment was captured beautifully. The gallery looked premium without losing the real feeling of the day."
              </p>
              
              <div className="flex items-center space-x-6">
                <div className="w-16 h-[1px] bg-secondary-foreground/50"></div>
                <div>
                  <p className="text-xl font-serif font-bold tracking-widest uppercase">REAL WEDDING MOMENTS</p>
                  <p className="text-sm font-sans text-secondary-foreground/60 mt-1 uppercase tracking-wider">Wedding Story</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center lg:justify-end">
              <div className="flex flex-row space-x-4 md:space-x-8">
                <motion.div 
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 50 }}
                  viewport={{ once: true }}
                  className="w-40 md:w-56 mt-20"
                >
                  <img src="/images/rita1.jpg" alt="Bride on stairs" className="w-full h-auto object-cover rounded-sm shadow-2xl" />
                </motion.div>
                <motion.div 
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 50 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="w-40 md:w-56"
                >
                  <img src="/images/rita2.jpg" alt="Bride on stairs" className="w-full h-auto object-cover rounded-sm shadow-2xl" />
                </motion.div>
                <motion.div 
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 50 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="w-40 md:w-56 mt-10 hidden md:block"
                >
                  <img src="/images/rita1.jpg" alt="Bride on stairs" className="w-full h-auto object-cover rounded-sm shadow-2xl" />
                </motion.div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 6: ABOUT — HI THERE I'M KATE */}
      <section className="w-full py-14 sm:py-20 md:py-32 bg-background relative overflow-hidden">
        {/* CSS Noise Texture */}
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative flex justify-center">
              {/* Ornate Frame SVG */}
              <div className="absolute inset-0 z-20 flex justify-center items-center pointer-events-none scale-110">
                <svg viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[260px] sm:max-w-[320px] md:max-w-[400px] h-auto text-yellow-600/60 drop-shadow-xl">
                  <rect x="20" y="20" width="360" height="460" rx="180" stroke="currentColor" strokeWidth="8"/>
                  <rect x="30" y="30" width="340" height="440" rx="170" stroke="currentColor" strokeWidth="2"/>
                  <path d="M 200 5 L 210 20 L 200 35 L 190 20 Z" fill="currentColor" />
                  <path d="M 200 495 L 210 480 L 200 465 L 190 480 Z" fill="currentColor" />
                  <circle cx="200" cy="20" r="10" fill="currentColor" />
                  <circle cx="200" cy="480" r="10" fill="currentColor" />
                </svg>
              </div>
              
              <div className="relative z-10 w-[220px] h-[300px] sm:w-[260px] sm:h-[350px] md:w-[360px] md:h-[460px] rounded-[120px] md:rounded-[180px] overflow-hidden shadow-2xl">
                <img src="/images/about.jpg" alt="Clickshot Media Photographer" className="w-full h-full object-cover" />
              </div>
              
              {/* Overlapping botanical */}
              <div className="absolute -bottom-10 -right-10 z-30 w-48 h-48 opacity-70 text-primary">
                <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full rotate-[45deg]">
                  <path d="M50 100 C50 100 45 80 30 70 C15 60 5 65 5 65 C5 65 20 50 35 55 C50 60 50 100 50 100 Z" />
                  <path d="M50 100 C50 100 55 80 70 70 C85 60 95 65 95 65 C95 65 80 50 65 55 C50 60 50 100 50 100 Z" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col items-start space-y-8 lg:pl-12">
              <p className="text-sm font-medium tracking-[0.2em] uppercase border-b border-foreground/30 pb-2 text-foreground/80">
                A Documentary Photographer For The Sentimental
              </p>
              
              <h2 className="font-serif text-5xl md:text-7xl font-bold leading-[1.1] text-primary">
                HI THERE, I'M KATE!
              </h2>
              
              <div className="space-y-4 text-base md:text-lg text-foreground/80 leading-relaxed font-sans max-w-xl">
                <p>
                  Clickshot Media creates wedding, engagement, ceremony, fashion, portrait, and lifestyle visuals with a refined editorial style and a strong focus on emotion.
                </p>
                <p>
                  Every shoot is planned around light, styling, composition, and timing. The work blends documentary coverage with posed portraits so the final gallery feels complete, stylish, and deeply personal.
                </p>
              </div>
              
              <Link 
                href="/about" 
                className="inline-block mt-8 px-10 py-4 border border-foreground hover:bg-foreground hover:text-background transition-all tracking-widest uppercase text-sm font-medium"
                style={{ borderRadius: "50% / 100%" }}
              >
                Contact Clickshot Media
              </Link>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 7: EXPERIENCE & INVESTMENT */}
      <section className="w-full py-14 sm:py-20 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Subtle canvas texture */}
        <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-multiply" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'1.5\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative h-[600px] w-full hidden md:block">
              <motion.div 
                whileInView={{ opacity: 1, rotate: -4 }}
                initial={{ opacity: 0, rotate: -10 }}
                viewport={{ once: true }}
                className="absolute z-10 w-48 top-10 left-0 shadow-2xl"
              >
                <img src="/images/hero.jpg" alt="Wedding details" className="w-full h-auto object-cover rounded-sm border-4 border-white/10" />
              </motion.div>
              
              <motion.div 
                whileInView={{ opacity: 1, rotate: 2 }}
                initial={{ opacity: 0, rotate: 10 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="absolute z-20 w-64 top-0 right-10 shadow-2xl"
              >
                <img src="/images/auth1.jpg" alt="Couple hugging" className="w-full h-auto object-cover rounded-sm border-4 border-white/10" />
              </motion.div>
              
              <motion.div 
                whileInView={{ opacity: 1, rotate: 5 }}
                initial={{ opacity: 0, rotate: 15 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="absolute z-30 w-56 bottom-20 left-10 shadow-2xl"
              >
                <img src="/images/auth2.jpg" alt="Reception table" className="w-full h-auto object-cover rounded-sm border-4 border-white/10" />
              </motion.div>

              <motion.div 
                whileInView={{ opacity: 1, rotate: -3 }}
                initial={{ opacity: 0, rotate: -10 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute z-40 w-56 bottom-0 right-0 shadow-2xl"
              >
                <img src="/images/polaroid2.jpg" alt="Portrait" className="w-full h-auto object-cover rounded-sm border-4 border-white/10" />
              </motion.div>
            </div>

            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-16">
              
              <Link href="/experience" className="group cursor-pointer">
                <p className="font-script text-4xl md:text-5xl text-primary-foreground/90 group-hover:text-primary-foreground transition-colors ml-4 md:ml-12 mb-[-20px] relative z-10">
                  Learn about the
                </p>
                <h2 className="font-display text-6xl md:text-[5rem] lg:text-[6rem] font-bold leading-none tracking-tight">
                  EXPERIENCE
                </h2>
              </Link>
              
              <div className="w-full max-w-md h-[1px] bg-primary-foreground/30"></div>
              
              <Link href="/investment" className="group cursor-pointer relative">
                <p className="font-script text-4xl md:text-5xl text-primary-foreground/90 group-hover:text-primary-foreground transition-colors ml-4 md:ml-12 mb-[-20px] relative z-10">
                  Get the details
                </p>
                <h2 className="font-display text-6xl md:text-[5rem] lg:text-[6rem] font-bold leading-none tracking-tight">
                  INVESTMENT
                </h2>
                
                {/* Decorative wave SVG */}
                <div className="absolute -bottom-8 -right-12 w-24 h-8 text-primary-foreground/50">
                  <svg viewBox="0 0 100 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M0,10 Q12.5,20 25,10 T50,10 T75,10 T100,10" />
                  </svg>
                </div>
              </Link>

            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 8: DARK ARGYLE TESTIMONIAL — CLIENT LOVE */}
      <section className="w-full py-14 sm:py-20 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
        {/* CSS Argyle Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(45deg, transparent 49%, rgba(255,255,255,1) 49%, rgba(255,255,255,1) 51%, transparent 51%), linear-gradient(-45deg, transparent 49%, rgba(255,255,255,1) 49%, rgba(255,255,255,1) 51%, transparent 51%)',
          backgroundSize: '60px 60px'
        }}></div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
          
          <motion.div 
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            viewport={{ once: true }}
            className="w-48 h-64 md:w-56 md:h-72 rounded-[100px] overflow-hidden border-4 border-secondary-foreground/20 p-1 mb-12 shadow-2xl bg-secondary"
          >
            <img src="/images/lexi.jpg" alt="Lexi and Nick" className="w-full h-full object-cover rounded-[90px]" />
          </motion.div>
          
          <div className="max-w-4xl text-center space-y-8">
            <p className="text-2xl md:text-4xl font-serif italic leading-relaxed text-secondary-foreground/90">
              "The team made us feel comfortable from the first frame. The portraits, couple shots, and event moments were delivered with a polished editorial look while still feeling natural and emotional."
            </p>
            
            <div className="flex flex-col items-center pt-8">
              <p className="text-xl font-serif font-bold tracking-widest uppercase">CLIENT LOVE</p>
              <p className="text-sm font-sans text-secondary-foreground/60 mt-2 uppercase tracking-wider">Wedding Story</p>
            </div>
          </div>
          
        </div>
      </section>

      {/* SECTION 9: CTA BOOKING SECTION */}
      <section className="w-full py-14 sm:py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            
            <div className="flex justify-center order-2 lg:order-1">
              <motion.div 
                whileInView={{ opacity: 1, rotate: -4 }}
                initial={{ opacity: 0, rotate: -10 }}
                viewport={{ once: true }}
                className="relative p-6 bg-white shadow-xl"
              >
                {/* Scalloped border effect */}
                <div className="absolute inset-2 border-[1px] border-foreground border-dashed opacity-30 pointer-events-none"></div>
                <img src="/images/cta.jpg" alt="Wedding celebration" className="w-72 md:w-96 h-auto object-cover grayscale sepia-[0.2]" />
              </motion.div>
            </div>

            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 order-1 lg:order-2">
              <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary">
                Booking weddings, engagements, portraits, films & events
              </p>
              
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-foreground tracking-tight">
                READY TO CREATE YOUR NEXT TIMELESS STORY?
              </h2>
              
              <Link href="/inquire" className="group inline-flex items-center space-x-2 mt-4 hover:opacity-80 transition-opacity">
                <span className="font-script text-5xl md:text-6xl text-primary">Book now</span>
                <span className="text-primary text-3xl font-serif">›</span>
              </Link>
            </div>
            
          </div>
        </div>
      </section>


      {/* SECTION 9B: EDITORIAL IMAGE SHOWCASE */}
      <section className="w-full py-14 sm:py-20 md:py-28 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-12 space-y-4">
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary">Featured Stories</p>
            <h2 className="font-display text-5xl md:text-7xl font-bold leading-[1.05]">WEDDING STORIES WITH A SOFT EDITORIAL MOOD</h2>
            <p className="text-secondary-foreground/75 max-w-2xl mx-auto leading-relaxed">A small selection of engagement, wedding, and portrait frames added without changing the original layout rhythm.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[1, 2, 3, 4].map((image) => (
              <motion.div
                key={image}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: image * 0.06 }}
                className="group relative overflow-hidden rounded-[36px] border border-secondary-foreground/15 shadow-2xl bg-secondary-foreground/5"
              >
                <img
                  src={`/images/film-${image}.jpg`}
                  alt={`Clickshot Media editorial story ${image}`}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-secondary/80 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: FOOTER PHOTO STRIP */}
      <div className="w-full flex overflow-hidden h-32 md:h-48 lg:h-64 relative">
        {/* Repeating photos in a row */}
        {Array.from({ length: 10 }).map((_, i) => (
          <img 
            key={i}
            src={`/images/${['hero', 'polaroid1', 'polaroid2', 'auth1', 'auth2', 'exp1', 'exp2', 'exp3', 'rita1', 'rita2'][i % 10]}.jpg`}
            alt={`Footer strip image ${i}`}
            className="h-full w-auto object-cover flex-shrink-0"
          />
        ))}
        
        {/* Centered Headshot */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-background overflow-hidden shadow-xl">
            <img src="/images/about.jpg" alt="Clickshot Media" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* SECTION 11: FOOTER */}
      <footer className="w-full bg-primary text-primary-foreground py-12 sm:py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10 flex flex-col items-center">
          
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight mb-10 md:mb-20 text-center w-full">
            CLICKSHOT MEDIA PHOTOGRAPHY
          </h2>
          
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 justify-between max-w-5xl border-t border-primary-foreground/20 pt-16">
            
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              <h3 className="font-script text-4xl">About</h3>
              <p className="text-primary-foreground/80 font-sans max-w-sm leading-relaxed">
                Premium photography and films for weddings, engagements, ceremonies, portraits, events, and lifestyle stories. Call or WhatsApp: +49 172 709 6666.
              </p>
              <div className="flex space-x-6 pt-4">
                <a href="https://wa.me/491727096666" target="_blank" rel="noreferrer" className="hover:text-primary-foreground/70 transition-colors" aria-label="WhatsApp"><FaWhatsapp size={22} /></a>
                <a href="https://www.instagram.com/kheechmeriphotooo/" target="_blank" rel="noreferrer" className="hover:text-primary-foreground/70 transition-colors" aria-label="Instagram"><FaInstagram size={22} /></a>
                <a href="mailto:kheechmeriphotooo@gmail.com" target="_blank" rel="noreferrer" className="hover:text-primary-foreground/70 transition-colors" aria-label="Email"><FaEnvelope size={22} /></a>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-6">
              <h3 className="font-script text-4xl">Navigate</h3>
              <div className="flex flex-col space-y-3 text-sm tracking-widest font-medium uppercase text-primary-foreground/90">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <Link href="/about" className="hover:text-white transition-colors">About</Link>
                <Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
                <Link href="/investment" className="hover:text-white transition-colors">Investment</Link>
                <a href="mailto:kheechmeriphotooo@gmail.com" className="hover:text-white transition-colors">Email</a>
              </div>
              <div className="pt-6">
                <Link 
                  href="/inquire" 
                  className="inline-block px-10 py-3 border border-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all tracking-widest uppercase text-sm font-medium"
                  style={{ borderRadius: "50% / 100%" }}
                >
                  Inquire
                </Link>
              </div>
            </div>
            
          </div>
          
          <div className="w-full text-center mt-20 pt-8 border-t border-primary-foreground/10 text-xs text-primary-foreground/50 tracking-wider uppercase">
            © {new Date().getFullYear()} Clickshot Media. All rights reserved. | +49 172 709 6666
          </div>
          
        </div>
      </footer>
    </div>
  );
}
