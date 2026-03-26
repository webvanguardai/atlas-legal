"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

/* ─── SVG Icons for Practice Areas ─── */
const icons: Record<string, JSX.Element> = {
  corporate: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
  realEstate: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
    </svg>
  ),
  employment: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
    </svg>
  ),
  litigation: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
    </svg>
  ),
  family: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  ip: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  ),
};

const practiceAreas = [
  { key: "corporate", title: "Corporate Law", desc: "Structuring ventures, M&A transactions, and governance frameworks for regional and multinational enterprises." },
  { key: "realEstate", title: "Real Estate & Property", desc: "End-to-end property transactions, development agreements, and landlord-tenant disputes across the UAE." },
  { key: "employment", title: "Employment & HR", desc: "Labour compliance, executive contracts, workforce restructuring, and dispute resolution under UAE and DIFC law." },
  { key: "litigation", title: "Commercial Litigation", desc: "High-stakes commercial disputes, arbitration proceedings, and enforcement across Gulf jurisdictions." },
  { key: "family", title: "Family Law", desc: "Sensitive family matters including divorce, custody, inheritance, and cross-border personal status issues." },
  { key: "ip", title: "Intellectual Property", desc: "Trademark registration, patent strategy, licensing agreements, and IP enforcement across the MENA region." },
];

const partners = [
  {
    name: "Khalid Al Mansouri",
    role: "Managing Partner, Corporate",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "Sarah Chen",
    role: "Partner, Real Estate & Property",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face",
  },
  {
    name: "James O'Brien",
    role: "Senior Associate, Litigation",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
  },
];

const testimonials = [
  {
    quote: "Atlas Legal guided our $200M acquisition with a level of precision and discretion we hadn't experienced before. They understand the Gulf market like no other firm.",
    author: "CEO, GCC-based Holding Group",
  },
  {
    quote: "When our property dispute escalated, Sarah and her team moved with urgency and clarity. The outcome exceeded our expectations.",
    author: "Director, Dubai Real Estate Developer",
  },
  {
    quote: "Their employment law team restructured our entire workforce compliance framework — seamlessly and ahead of schedule.",
    author: "CHRO, Regional Financial Services Firm",
  },
];

const stats = [
  { value: "50+", label: "Attorneys" },
  { value: "3,000+", label: "Cases" },
  { value: "18", label: "Jurisdictions" },
  { value: "15+", label: "Years in Dubai" },
];

/* ─── Geometric pattern SVG for hero ─── */
const GeometricPattern = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
        <path d="M 0 0 L 60 60" fill="none" stroke="#C9A84C" strokeWidth="0.3" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* ═══ NAVIGATION ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <a href="#" className="font-serif text-2xl font-semibold tracking-wide text-white">
            Atlas <span className="text-gold">Legal</span> Group
          </a>
          <div className="hidden md:flex items-center gap-8">
            {[
              ["Practice", "#practice"],
              ["About", "#about"],
              ["Team", "#team"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-white/70 hover:text-gold transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href="#consultation"
              className="px-6 py-2.5 bg-gold text-navy text-sm font-semibold rounded hover:bg-gold-light transition-colors"
            >
              Book Consultation
            </a>
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-navy border-t border-white/5 px-6 py-4 space-y-3">
            {[
              ["Practice", "#practice"],
              ["About", "#about"],
              ["Team", "#team"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="block text-sm text-white/70 hover:text-gold"
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#consultation"
              className="block px-6 py-2.5 bg-gold text-navy text-sm font-semibold rounded text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Consultation
            </a>
          </div>
        )}
      </nav>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <GeometricPattern />
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy" />
        <motion.div
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-block text-gold text-xs tracking-[0.3em] uppercase font-medium mb-6">
              DIFC-Licensed Legal Counsel
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] mb-8 text-balance"
          >
            Where Counsel
            <br />
            Meets <span className="text-gold">Conviction.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            DIFC-licensed legal counsel serving corporations, families, and investors across the Gulf
            and beyond.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#consultation"
              className="px-8 py-4 bg-gold text-navy font-semibold rounded hover:bg-gold-light transition-colors text-sm tracking-wide"
            >
              Book a Consultation
            </a>
            <a
              href="#practice"
              className="px-8 py-4 border border-white/20 text-white font-medium rounded hover:border-gold hover:text-gold transition-colors text-sm tracking-wide"
            >
              Our Practice Areas
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ PRACTICE AREAS ═══ */}
      <section id="practice" className="py-24 md:py-32 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              What We Do
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-semibold mt-4 mb-16">
              Practice Areas
            </motion.h2>
            <motion.div variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {practiceAreas.map((area) => (
                <motion.div
                  key={area.key}
                  variants={fadeUp}
                  className="group p-8 rounded-lg border border-white/5 bg-navy-light/30 hover:border-gold/30 transition-all duration-300"
                >
                  <div className="text-gold mb-5">{icons[area.key]}</div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{area.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{area.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ THE FIRM ═══ */}
      <section id="about" className="py-24 md:py-32 bg-navy-light">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid lg:grid-cols-2 gap-16 items-start"
          >
            <motion.div variants={fadeUp}>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">The Firm</span>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold mt-4 leading-tight">
                Trusted by corporations, investors, and families since 2009.
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="space-y-6">
              <p className="text-white/60 leading-relaxed">
                Atlas Legal Group was founded in the Dubai International Financial Centre with a singular
                vision: to deliver legal counsel of the highest calibre to clients navigating the
                complexities of Gulf commerce and regulation.
              </p>
              <p className="text-white/60 leading-relaxed">
                Over fifteen years, we have grown from a boutique advisory practice into a
                full-service firm with deep expertise across corporate structuring, real estate
                transactions, employment law, commercial litigation, family matters, and intellectual
                property. Our team of over fifty lawyers, drawn from leading international firms,
                brings a rare combination of local insight and global perspective.
              </p>
              <p className="text-white/60 leading-relaxed">
                We do not measure success by volume. We measure it by the trust our clients place in
                us — and the outcomes we deliver.
              </p>
            </motion.div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-white/10"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <div className="font-serif text-4xl md:text-5xl font-semibold text-gold">{stat.value}</div>
                <div className="text-white/40 text-sm mt-2 tracking-wide uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ KEY PARTNERS ═══ */}
      <section id="team" className="py-24 md:py-32 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Leadership
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-semibold mt-4 mb-16">
              Key Partners
            </motion.h2>
            <motion.div variants={stagger} className="grid md:grid-cols-3 gap-8">
              {partners.map((partner) => (
                <motion.div key={partner.name} variants={fadeUp} className="group">
                  <div className="relative aspect-[4/5] rounded-lg overflow-hidden mb-6">
                    <Image
                      src={partner.image}
                      alt={partner.name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold">{partner.name}</h3>
                  <p className="text-gold/80 text-sm mt-1">{partner.role}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-24 md:py-32 bg-navy-light">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Client Voices
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-semibold mt-4 mb-16">
              What Our Clients Say
            </motion.h2>
            <motion.div variants={stagger} className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="p-8 rounded-lg border border-white/5 bg-navy/50"
                >
                  <svg className="w-8 h-8 text-gold/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                  </svg>
                  <p className="text-white/60 leading-relaxed mb-6 text-sm italic">&ldquo;{t.quote}&rdquo;</p>
                  <p className="text-gold text-sm font-medium">{t.author}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CONSULTATION CTA ═══ */}
      <section id="consultation" className="py-24 md:py-32 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]">
          <GeometricPattern />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid lg:grid-cols-2 gap-16"
          >
            <motion.div variants={fadeUp}>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Get In Touch</span>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold mt-4 mb-6 leading-tight">
                Your first consultation is confidential.
              </h2>
              <p className="text-white/60 leading-relaxed mb-8 text-lg">
                We take on cases where precision matters. Share the details of your matter, and a
                partner will respond within 24 hours.
              </p>
              <a
                href="https://wa.me/971585324519"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white font-semibold rounded hover:bg-[#20BD5A] transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Message on WhatsApp
              </a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <form
                action="https://formspree.io/f/xqabpnvw"
                method="POST"
                className="space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="w-full px-4 py-3 bg-navy-light border border-white/10 rounded text-white text-sm placeholder:text-white/30 focus:border-gold focus:outline-none transition-colors"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 bg-navy-light border border-white/10 rounded text-white text-sm placeholder:text-white/30 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-navy-light border border-white/10 rounded text-white text-sm placeholder:text-white/30 focus:border-gold focus:outline-none transition-colors"
                />
                <select
                  name="practice_area"
                  className="w-full px-4 py-3 bg-navy-light border border-white/10 rounded text-white/50 text-sm focus:border-gold focus:outline-none transition-colors"
                >
                  <option value="">Select Practice Area</option>
                  <option value="corporate">Corporate Law</option>
                  <option value="real-estate">Real Estate & Property</option>
                  <option value="employment">Employment & HR</option>
                  <option value="litigation">Commercial Litigation</option>
                  <option value="family">Family Law</option>
                  <option value="ip">Intellectual Property</option>
                </select>
                <textarea
                  name="message"
                  placeholder="Tell us about your matter..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-navy-light border border-white/10 rounded text-white text-sm placeholder:text-white/30 focus:border-gold focus:outline-none transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gold text-navy font-semibold rounded hover:bg-gold-light transition-colors text-sm tracking-wide"
                >
                  Send Enquiry
                </button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="py-24 md:py-32 bg-navy-light">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid lg:grid-cols-2 gap-16"
          >
            <motion.div variants={fadeUp}>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Contact</span>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold mt-4 mb-10">Find Us</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gold tracking-wide uppercase mb-2">Address</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    Gate Building, Level 15<br />
                    Dubai International Financial Centre<br />
                    Dubai, United Arab Emirates
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gold tracking-wide uppercase mb-2">Telephone</h3>
                  <a href="tel:+97140000000" className="text-white/60 text-sm hover:text-gold transition-colors">
                    +971 4 XXX XXXX
                  </a>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gold tracking-wide uppercase mb-2">Email</h3>
                  <a
                    href="mailto:info@atlaslegalgroup.ae"
                    className="text-white/60 text-sm hover:text-gold transition-colors"
                  >
                    info@atlaslegalgroup.ae
                  </a>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gold tracking-wide uppercase mb-2">Hours</h3>
                  <p className="text-white/60 text-sm">Sunday — Thursday: 9:00 AM — 6:00 PM</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-lg overflow-hidden h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178510693098!2d55.27709741544425!3d25.21311138389019!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f428daa8e2001%3A0x9d2b91e5a2b91b1b!2sThe%20Gate%20Building!5e0!3m2!1sen!2sae!4v1690000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Atlas Legal Group — DIFC Location"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-16 bg-navy border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <a href="#" className="font-serif text-2xl font-semibold tracking-wide">
                Atlas <span className="text-gold">Legal</span> Group
              </a>
              <p className="text-white/30 text-sm mt-2">Licensed by the DIFC Courts.</p>
            </div>
            <div className="flex flex-wrap gap-6">
              {[
                ["Practice Areas", "#practice"],
                ["The Firm", "#about"],
                ["Our Team", "#team"],
                ["Contact", "#contact"],
                ["Book Consultation", "#consultation"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm text-white/40 hover:text-gold transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-white/20 text-sm">
              © 2026 Atlas Legal Group. Licensed by the DIFC Courts. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* ═══ WHATSAPP FLOATING BUTTON ═══ */}
      <a
        href="https://wa.me/971585324519"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
