import { useState, useEffect } from "react";
import { 
  Check, 
  Heart, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  FileText, 
  ShieldAlert, 
  Video, 
  Phone, 
  Utensils, 
  Activity, 
  Stethoscope, 
  ChevronRight, 
  Sparkle, 
  Facebook, 
  Youtube, 
  Instagram,
  HeartPulse,
  Brain,
  Accessibility
} from "lucide-react";

import Header from "./components/Header";
import StatsCounter from "./components/StatsCounter";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import DonationForm from "./components/DonationForm";
import ContactFormSection from "./components/ContactFormSection";

import { STATS_DATA, TESTIMONIALS_DATA, SERVICES_DATA, FAQ_DATA } from "./data";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll positions to update active navbar links
  useEffect(() => {
    const sections = ["home", "model", "services", "donate", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for nav height and margin buffer

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans select-none bg-cream">
      {/* 50px Top Informational Banner (Premium Experience) */}
      <div className="bg-[#094F4F] text-xs text-brand-gold/90 font-medium py-2 px-4 flex items-center justify-between border-b border-brand-gold/25 relative z-50">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-1">
          <p className="flex items-center gap-1.5 text-center sm:text-left">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold animate-ping"></span>
            Overseas Desk Support: <span className="font-bold underline text-white">Dedicated WhatsApp, Skype & Zoom Updates</span> (US, UK, UAE, Canada)
          </p>
          <div className="flex items-center gap-4 text-white/80 font-semibold">
            <span>📞 +92 311 0411932</span>
            <span className="hidden sm:inline">|</span>
            <span>✉️ nadeem92313@gmail.com</span>
          </div>
        </div>
      </div>

      {/* STICKY NAVIGATION BAR */}
      <Header activeSection={activeSection} />

      {/* MAIN LAYOUT SECTIONS */}
      <main className="flex-1 pt-16">
        
        {/* ========================================================= */}
        {/* SECTION 1: HOME (Hero & Overviews)                        */}
        {/* ========================================================= */}
        <section id="home" className="relative scroll-mt-20">
          
          {/* AESTHETIC HIGH-CONTRAST PHOTO HERO */}
          <div 
            className="relative min-h-[calc(100vh-120px)] lg:min-h-[85vh] flex items-center bg-cover bg-center text-white"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1600&q=80')`
            }}
          >
            {/* Rich Teal gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/92 via-brand-teal-dark/95 to-slate-950/98"></div>
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column Text content */}
              <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
                <div className="inline-flex items-center gap-2 bg-brand-gold/15 text-brand-gold border border-brand-gold/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest leading-none">
                  <Sparkle className="w-4.5 h-4.5 animate-spin-slow" />
                  Lahore's Most Trusted Care Sanctuary
                </div>

                <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                  Compassionate Care for Parents — <span className="text-brand-gold">Close to Home</span>, Even When You're Far Away.
                </h1>

                <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-light">
                  When distance separates you from your family, Nobal Care bridges the gap. World-class round-the-clock nursing and assisted living in Lahore—with real-time daily video check-ins.
                </p>

                {/* Main CTA buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <button
                    onClick={() => handleSmoothScroll("contact")}
                    className="bg-brand-gold hover:bg-brand-gold/90 text-white font-extrabold px-8 py-4 rounded-full text-center shadow-lg shadow-brand-gold/20 hover:shadow-brand-gold/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer sm:text-base"
                  >
                    Book a Free Consultation
                  </button>
                  <button
                    onClick={() => handleSmoothScroll("contact")}
                    className="bg-white/10 hover:bg-white/15 text-white font-bold px-8 py-4 rounded-full text-center border border-white/20 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Our Virtual Tour
                  </button>
                </div>

                {/* Trust bar checklist */}
                <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-y-3 gap-x-4 text-xs sm:text-sm font-medium text-gray-300">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-brand-gold/10 p-1 text-brand-gold"><Check className="w-3.5 h-3.5 stroke-[3]" /></div>
                    Licensed Medical Staff
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-brand-gold/10 p-1 text-brand-gold"><Check className="w-3.5 h-3.5 stroke-[3]" /></div>
                    24/7 Emergency Response
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-brand-gold/10 p-1 text-brand-gold"><Check className="w-3.5 h-3.5 stroke-[3]" /></div>
                    Daily Family Video Updates
                  </div>
                </div>
              </div>

              {/* Right Column illustration photo */}
              <div className="hidden lg:block lg:col-span-5 relative">
                <div className="relative z-10 w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden border-8 border-white/10 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?w=800&q=80"
                    alt="Caregiver holding hand of happy smiling senior resident"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle caption banner on the image */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-left">
                    <p className="text-white font-semibold text-lg">Safe Haven of Love & Healing</p>
                    <p className="text-gray-300 text-xs">Our trained nursing therapists bring medical attention with deep cultural dignity.</p>
                  </div>
                </div>
                {/* Visual backdrops pattern */}
                <div className="absolute -top-6 -left-6 w-full h-full bg-brand-gold/10 rounded-[2.5rem] -z-10 transform -rotate-2"></div>
                <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-brand-teal/30 rounded-full filter blur-3xl -z-10"></div>
              </div>

            </div>
          </div>

          {/* ✅ SECTION: Hero Complete */}

          {/* ========================================================= */}
          {/* SUB-SECTION 2B: DUAL-MODEL HIGHLIGHT STRIP                 */}
          {/* ========================================================= */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Premium Wing details */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-t-4 border-brand-teal flex flex-col justify-between items-start transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="bg-brand-teal/10 text-brand-teal px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 mb-4">
                    <svg className="w-4 h-4 text-brand-gold fill-brand-gold" viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Premium wing
                  </div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mb-2.5">
                    Premium Boarding & Clinical Wing
                  </h3>
                  <p className="text-gray-650 text-sm md:text-base leading-relaxed mb-6">
                    Designed for families seeking luxury private accommodation, customized organic menus, customized physical rehabilitation, and continuous status tracking.
                  </p>
                  <div className="text-xs font-mono text-gray-500 mb-6 bg-slate-50 py-2.5 px-4 rounded-xl border border-slate-100 flex justify-between items-center w-full">
                    <span>Private Room, 24/7 Nurse</span>
                    <span className="font-bold text-gray-900">From PKR 85,000 / mo</span>
                  </div>
                </div>
                <button
                  onClick={() => handleSmoothScroll("services")}
                  className="font-bold text-sm text-brand-teal hover:text-brand-teal-dark inline-flex items-center gap-1.5 group cursor-pointer"
                >
                  Explore Premium Services <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
              </div>

              {/* Charity Wing details */}
              <div className="bg-[#FAF4EB] rounded-3xl p-6 sm:p-8 shadow-xl border-t-4 border-brand-gold flex flex-col justify-between items-start transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="bg-brand-gold/15 text-brand-gold px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 mb-4 border border-brand-gold/10">
                    <Heart className="w-4 h-4 fill-brand-gold" />
                    Sadaqa-e-Jariya Wing
                  </div>
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mb-2.5">
                    Free Welfare Wing — Sadqa Trust
                  </h3>
                  <p className="text-gray-650 text-sm md:text-base leading-relaxed mb-6">
                    A completely free sanctuary funded by surplus earnings from our premium clients and generous givers. Standard-matched boarding with identical respectful meals.
                  </p>
                  <div className="text-xs font-mono text-gray-500 mb-6 bg-white/70 py-2.5 px-4 rounded-xl border border-[#ebd8bc] flex justify-between items-center w-full">
                    <span>100% Shariah Compliant</span>
                    <span className="font-bold text-brand-gold">100% Free Placement</span>
                  </div>
                </div>
                <button
                  onClick={() => handleSmoothScroll("donate")}
                  className="font-bold text-sm text-brand-gold hover:text-amber-700 inline-flex items-center gap-1.5 group cursor-pointer"
                >
                  Sponsor Care or Pay Zakat <span className="transition-transform group-hover:translate-x-1">→</span>
                </button>
              </div>

            </div>
          </div>

          {/* ========================================================= */}
          {/* SUB-SECTION 2C: COUNT STATISTICS BAND                     */}
          {/* ========================================================= */}
          <div className="mt-16 sm:mt-24">
            <StatsCounter stats={STATS_DATA} />
          </div>

          {/* ========================================================= */}
          {/* SUB-SECTION 2D: WHY OVERSEAS PAKISTANIS TRUST US          */}
          {/* ========================================================= */}
          <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-20">
            <span className="text-xs bg-brand-teal/8 text-brand-teal font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
              Worldwide Trust & Accessibility
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 mt-3 mb-4">
              For Families Miles Away — Peace of Mind Has an Address
            </h2>
            <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed mb-12 sm:mb-16">
              We understand the delicate responsibility of supporting elderly parents from overseas. We act as your physical proxy, carrying clinical accountability with deep cultural warmth.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-left">
              
              {/* Card 1 */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="h-12 w-12 bg-brand-teal/5 text-brand-teal rounded-xl flex items-center justify-center mb-6">
                  <Video className="w-6 h-6 text-brand-teal" />
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900 mb-2.5">
                  Scheduled Weekly Video Calls
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  We coordinate structured live high-definition video connections on WhatsApp, Zoom, or Skype between you and your parent, guaranteeing shared family intimacy regardless of distance.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="h-12 w-12 bg-brand-teal/5 text-brand-teal rounded-xl flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-brand-teal" />
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900 mb-2.5">
                  Bilingual Digital Health Summaries
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Every 30 days, we dispatch complete electronic clinical records—detailing vitals, doctor comments, customized diet updates, and rehabilitation progress reports in both English and Urdu.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="h-12 w-12 bg-brand-teal/5 text-brand-teal rounded-xl flex items-center justify-center mb-6">
                  <Phone className="w-6 h-6 text-brand-teal" />
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900 mb-2.5">
                  24/7 Overseas Family Liaison
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Say goodbye to frustrating customer queues. Every family is assigned a single dedicated English-speaking care coordinator reached via WhatsApp and phone 24 hours a day.
                </p>
              </div>

            </div>
          </div>

          {/* ========================================================= */}
          {/* SUB-SECTION 2E: TESTIMONIALS CAROUSEL                     */}
          {/* ========================================================= */}
          <div className="bg-white/80 py-16 md:py-24 border-y border-slate-100 text-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <span className="text-xs bg-brand-gold/10 text-brand-gold font-bold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
                Pure Heartfelt Words
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 mt-2.5 mb-10">
                Words From Families We Serve
              </h2>
              <Testimonials testimonials={TESTIMONIALS_DATA} />
            </div>
          </div>

          {/* ========================================================= */}
          {/* SUB-SECTION 2F: FAQ ACCORDION                             */}
          {/* ========================================================= */}
          <div className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-mt-20">
            <span className="text-xs bg-brand-teal/8 text-brand-teal font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
              Support Directory
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 mt-2 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-12">
              Have specific questions regarding licensing, safety protocols, admissions, or our audit models? Reach us on WhatsApp for specialized support.
            </p>
            <FAQ faqItems={FAQ_DATA} />
          </div>

        </section>

        {/* ========================================================= */}
        {/* SECTION 2: OUR 50/50 MODEL PAGE (id="model")              */}
        {/* ========================================================= */}
        <section id="model" className="bg-slate-50 py-16 md:py-24 border-t border-slate-200/60 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center space-y-3 mb-12">
              <span className="text-xs bg-brand-gold/15 text-brand-gold font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-gold/10 font-mono">
                Social Enterprise Architecture
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
                A Social Enterprise Built on Pure Compassion
              </h2>
              <p className="text-gray-650 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Nobal Care operates on a sustainable 50/50 Cross-Subsidy model. The premium monthly fees paid by local and Overseas families fully fund the clinical space, food, and boarding for senior citizens left with absolutely no support.
              </p>
            </div>

            {/* Photo gallery (3 images) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              
              {/* Garden */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/50 group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=700&q=80"
                    alt="Nobal Care facility gardening paths and beautiful courtyard"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 bg-white">
                  <p className="font-bold text-slate-900 text-sm">Garden & Outdoor Cohort</p>
                  <p className="text-xs text-gray-500 mt-1 leading-snug">Beautiful pathways for walking therapies and outdoor sitting and sunboarding.</p>
                </div>
              </div>

              {/* Prayer Spiritual */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/50 group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=700&q=80"
                    alt="Prayer room and clean quiet facilities for Quran context"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 bg-white">
                  <p className="font-bold text-slate-900 text-sm">Spiritual / Masjid Area</p>
                  <p className="text-xs text-gray-500 mt-1 leading-snug">Calm space with soft prayer mats, audio speakers, and regular Durood recitation gatherings.</p>
                </div>
              </div>

              {/* Social Activity */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200/50 group">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&q=80"
                    alt="Residents in activity and recreation area"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 bg-white">
                  <p className="font-bold text-slate-900 text-sm">Social & Recreation Salon</p>
                  <p className="text-xs text-gray-500 mt-1 leading-snug font-normal">A hub for cognitive activation, group story-sharing, board-games, and library resources.</p>
                </div>
              </div>

            </div>

            {/* Clean SVG Flowchart diagram */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-slate-200/60 mb-16 text-center">
              <h3 className="font-display font-semibold text-lg text-slate-900 mb-6">Financial Cross-Subsidy Flow Diagram</h3>
              <div className="hidden sm:block">
                <svg viewBox="0 0 800 160" className="w-full aspect-[800/160]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Nodes boxes */}
                  <rect x="10" y="25" width="160" height="70" rx="16" fill="#0D6E6E" />
                  <text x="90" y="60" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Premium Client Fee</text>
                  <text x="90" y="78" fill="#C9993F" fontSize="10" fontWeight="semibold" textAnchor="middle">PKR 85,000/mo</text>

                  {/* Arrow 1 */}
                  <path d="M180 60 H210 M 210 60 L 202 55 M 210 60 L 202 65" stroke="#C9993F" strokeWidth="2" />

                  {/* Node 2 */}
                  <rect x="220" y="25" width="170" height="70" rx="16" fill="#094F4F" />
                  <text x="305" y="60" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle">Nobal Care Trust</text>
                  <text x="305" y="78" fill="#E2E8F0" fontSize="10" textAnchor="middle">Clinical & Boarding Mgmt</text>

                  {/* Branch Arrows */}
                  {/* Arrow upper */}
                  <path d="M 400 50 Q 425 20 445 20 H 450 M 450 20 L 442 16 M 450 20 L 442 24" stroke="#0D6E6E" strokeWidth="2" />
                  <text x="430" y="14" fill="#0D6E6E" fontSize="9" fontWeight="bold">50% Operational</text>

                  {/* Arrow lower */}
                  <path d="M 400 70 Q 425 100 445 100 H 450 M 450 100 L 442 96 M 450 100 L 442 104" stroke="#C9993F" strokeWidth="2" />
                  <text x="430" y="114" fill="#C9993F" fontSize="9" fontWeight="bold">50% Charity Allocation</text>

                  {/* Upper Node */}
                  <rect x="460" y="5" width="160" height="40" rx="10" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
                  <text x="540" y="25" fill="#1E293B" fontSize="10.5" fontWeight="bold" textAnchor="middle">Premium Wing Support</text>
                  <text x="540" y="37" fill="#64748B" fontSize="8" textAnchor="middle">Executive Rooms & Amenities</text>

                  {/* Lower Node */}
                  <rect x="460" y="80" width="160" height="40" rx="10" fill="#FAF4EB" stroke="#ebd8bc" strokeWidth="1" />
                  <text x="540" y="100" fill="#C9993F" fontSize="10.5" fontWeight="bold" textAnchor="middle">Charity Wing Free Fund</text>
                  <text x="540" y="112" fill="#7C2D12" fontSize="8" textAnchor="middle">Meals & clinical medicine</text>

                  {/* Converge of Lower Node */}
                  <path d="M 630 100 H660 M 660 100 L 652 96 M 660 100 L 652 104" stroke="#C9993F" strokeWidth="2" />

                  {/* End node */}
                  <rect x="670" y="70" width="120" height="60" rx="14" fill="#0D6E6E" />
                  <text x="730" y="100" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle">Deserving Senior</text>
                  <text x="730" y="115" fill="#FAF4EB" fontSize="9" fontWeight="semibold" textAnchor="middle">Welfare Recipient</text>
                </svg>
              </div>

              {/* Mobile simplified flow indicator */}
              <div className="sm:hidden space-y-4 pt-2">
                <div className="p-4 bg-brand-teal text-white rounded-xl">
                  <p className="font-bold text-xs">Step 1: Premium Fee</p>
                  <p className="text-xs text-brand-gold font-mono mt-0.5">PKR 85,000 / month payment</p>
                </div>
                <div className="text-center text-gray-400">▼</div>
                <div className="p-4 bg-brand-teal-dark text-white rounded-xl">
                  <p className="font-bold text-xs">Step 2: 50% Operational & 50% Charity Split</p>
                  <p className="text-xs text-gray-300 mt-0.5">Funds split directly with strict accounting control.</p>
                </div>
                <div className="text-center text-gray-400">▼</div>
                <div className="p-4 bg-brand-gold text-white rounded-xl">
                  <p className="font-bold text-xs">Step 3: Welfare Sanctuary</p>
                  <p className="text-xs text-white/90 mt-0.5">Directly sustains clinical care for a parent without family in Lahore.</p>
                </div>
              </div>
            </div>

            {/* Comparison card matrix */}
            <h3 className="font-display font-extrabold text-2xl text-slate-900 text-center mb-8">
              A Direct Feature Mapping of Both Wings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              
              {/* Premium Wing details */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/60 space-y-5">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div className="h-10 h-10 w-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                    <Sparkles className="w-5 h-5 text-brand-gold" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg">Premium Wing Resident Experience</h4>
                </div>
                <ul className="space-y-3.5 text-sm text-gray-650">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Accommodation:</strong> Individual premium air-conditioned private en-suite room with personal calling bells.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Dietary Service:</strong> Customized personal meals designed by resident dietitian; specific diabetic/senior-healthy protocols.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Family Updates:</strong> Dedicated WhatsApp manager answering family questions on-demand with weekly HD video calls.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Physical Therapy:</strong> Structured physiotherapy routines in our specialized gym twice a week.</span>
                  </li>
                </ul>
              </div>

              {/* Charity Wing details */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/60 space-y-5">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div className="h-10 h-10 w-10 rounded-full bg-brand-gold/15 flex items-center justify-center text-brand-gold">
                    <Heart className="w-5 h-5 fill-brand-gold" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg">Free Charity Wing Resident Experience</h4>
                </div>
                <ul className="space-y-3.5 text-sm text-gray-650">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Accommodation:</strong> Premium shared ward room (3 beds maximum) with clean climate controls and basic lockers.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Dietary Service:</strong> Nutritious, healthy halal meals prepared at the same central kitchen by state-approved chefs.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Medical Attention:</strong> Fully identical access to local doctors, oxygen lines, medical nurses, and on-premises emergency staff.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 shrink-0 select-none mt-0.5">✔</span>
                    <span><strong className="text-slate-800">Dignity Systems:</strong> Standard religious schedules, spiritual lectures, Quran groups, and identical burial support resources.</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Impact Blockquote Card */}
            <div className="bg-brand-teal text-white rounded-3xl p-8 text-center relative overflow-hidden shadow-lg mb-16">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full filter blur-2xl pointer-events-none"></div>
              <p className="font-display font-bold text-xl md:text-2xl italic leading-relaxed max-w-4xl mx-auto">
                "When you choose Nobal Care for your loved one, you are simultaneously giving a helpless senior citizen a dignified life. Your premium is their salvation."
              </p>
            </div>

            {/* Transparency commitments boxes */}
            <h3 className="font-display font-extrabold text-2xl text-slate-900 text-center mb-8">
              Transparency Commitments — Safe & Managed Sincerity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              
              {/* Box 1 */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm flex flex-col items-center">
                <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-xl mb-4">
                  <FileText className="w-6 h-6 text-brand-teal" />
                </div>
                <h4 className="font-bold text-gray-900 text-base mb-1.5 uppercase font-mono tracking-wide">
                  Annual Audit Reporting
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
                  Transparent financial sheets processed and validated by chartered audit companies. Free copy dispatched to any sponsor on demand.
                </p>
              </div>

              {/* Box 2 */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm flex flex-col items-center">
                <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-xl mb-4">
                  <ShieldCheck className="w-6 h-6 text-brand-teal" />
                </div>
                <h4 className="font-bold text-gray-900 text-base mb-1.5 uppercase font-mono tracking-wide">
                  Zakat Utilization audits
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
                  All Zakat contributions routing occurs through independent audits compliant with strict Sunni/Shariah criteria.
                </p>
              </div>

              {/* Box 3 */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm flex flex-col items-center">
                <div className="p-3 bg-brand-teal/5 text-brand-teal rounded-xl mb-4">
                  <Users className="w-6 h-6 text-brand-teal" />
                </div>
                <h4 className="font-bold text-gray-900 text-base mb-1.5 uppercase font-mono tracking-wide">
                  Board Oversight
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed max-w-[240px]">
                  A dedicated oversight group composed of religious elders, certified physicians, and executive social leaders reviewing our operations.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 3: SERVICES & MEDICAL CARE (id="services")         */}
        {/* ========================================================= */}
        <section id="services" className="bg-white py-16 md:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center space-y-3 mb-16">
              <span className="text-xs bg-brand-teal/8 text-brand-teal font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
                Medical & Care Provisions
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
                Comprehensive Care. Every Hour. Every Need.
              </h2>
              <p className="text-gray-650 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                From emergency medical alerts to dementia memory therapy, we have crafted high-standard physical and emotional facilities inside our Shimla Pahari facility.
              </p>
            </div>

            {/* Service cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {SERVICES_DATA.map((srv) => (
                <article
                  key={srv.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group justify-between"
                >
                  <div>
                    {/* Top image */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      {/* Accent highlight layer */}
                      <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-slate-955/40 via-transparent to-transparent opacity-80"></div>
                    </div>

                    {/* Body content */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3.5">
                        <div className="p-2 bg-brand-teal/5 text-brand-teal rounded-lg shrink-0">
                          {srv.iconName === "Activity" && <Activity className="w-5 h-5 text-brand-teal" />}
                          {srv.iconName === "Stethoscope" && <Stethoscope className="w-5 h-5 text-brand-teal" />}
                          {srv.iconName === "Utensils" && <Utensils className="w-5 h-5 text-brand-teal" />}
                          {srv.iconName === "Accessibility" && <Accessibility className="w-5 h-5 text-brand-teal" />}
                          {srv.iconName === "Brain" && <Brain className="w-5 h-5 text-brand-teal" />}
                          {srv.iconName === "HeartPulse" && <HeartPulse className="w-5 h-5 text-brand-teal" />}
                        </div>
                        <h3 className="font-display font-bold text-lg text-slate-950 group-hover:text-brand-teal transition-colors leading-tight">
                          {srv.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Subtle footer action link inside the service card */}
                  <div className="p-6 border-t border-slate-50 mt-auto">
                    <button
                      onClick={() => handleSmoothScroll("contact")}
                      className="text-xs font-semibold text-brand-teal group-hover:text-brand-teal-dark flex items-center gap-1 cursor-pointer"
                    >
                      Inquire on this service <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Integration timeline */}
            <h3 className="font-display font-extrabold text-2xl text-slate-900 text-center mb-10">
              The Admission Process — Standard 6-Step Journey
            </h3>
            <div className="relative mb-20">
              {/* Horizontal line for desktop */}
              <div className="hidden lg:block absolute top-[52px] left-8 right-8 h-1 bg-slate-200"></div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
                {/* Step 1 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left">
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto lg:mx-0 mb-3.5 outline outline-4 outline-white shadow-md">
                    1
                  </div>
                  <h4 className="font-bold text-gray-950 text-sm leading-snug">Initial Contact</h4>
                  <p className="text-xs text-gray-500 mt-1">Inquire via website form, email, or direct WhatsApp call.</p>
                </div>

                {/* Step 2 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left">
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto lg:mx-0 mb-3.5 outline outline-4 outline-white shadow-md">
                    2
                  </div>
                  <h4 className="font-bold text-gray-950 text-sm leading-snug">Medical Evaluation</h4>
                  <p className="text-xs text-gray-500 mt-1">Our chief physician undergoes video health profiles reviews.</p>
                </div>

                {/* Step 3 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left">
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto lg:mx-0 mb-3.5 outline outline-4 outline-white shadow-md">
                    3
                  </div>
                  <h4 className="font-bold text-gray-950 text-sm leading-snug">Room Customization</h4>
                  <p className="text-xs text-gray-500 mt-1">Sponsors select private room setup configurations.</p>
                </div>

                {/* Step 4 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left">
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto lg:mx-0 mb-3.5 outline outline-4 outline-white shadow-md">
                    4
                  </div>
                  <h4 className="font-bold text-gray-950 text-sm leading-snug">Care Plan Creation</h4>
                  <p className="text-xs text-gray-500 mt-1">Our dietitian & nurse design nutrition and therapy plans.</p>
                </div>

                {/* Step 5 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left">
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto lg:mx-0 mb-3.5 outline outline-4 outline-white shadow-md">
                    5
                  </div>
                  <h4 className="font-bold text-gray-950 text-sm leading-snug">Sponsor E-Onboard</h4>
                  <p className="text-xs text-gray-500 mt-1">Digital contract signoff and secure payment processing.</p>
                </div>

                {/* Step 6 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center lg:text-left">
                  <div className="w-10 h-10 bg-brand-gold text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto lg:mx-0 mb-3.5 outline outline-4 outline-white shadow-md">
                    6
                  </div>
                  <h4 className="font-bold text-gray-950 text-sm leading-snug text-brand-gold">First On-Site Day</h4>
                  <p className="text-xs text-gray-500 mt-1">The resident settles in. First family video check-in begins.</p>
                </div>
              </div>
            </div>

            {/* Facility features grid strip */}
            <h3 className="font-display font-semibold text-base text-slate-800 text-center mb-6 uppercase tracking-wider">
              On-Premises Facility Features
            </h3>
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm text-gray-700 font-semibold leading-none">
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Private En-Suite Rooms
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Garden & Walking Courtyard
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Prayer Room (Masjid)
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Recreational Activity Hall
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Library & Reading Salon
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Physiotherapy Studio
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  24/7 CCTV Monitored
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-teal font-extrabold shrink-0 border border-brand-teal/20 p-0.5 rounded-full bg-brand-teal/5">✔</span>
                  Air Conditioned Rooms
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 4: DONATE / SPONSOR (id="donate")                 */}
        {/* ========================================================= */}
        <section id="donate" className="bg-[#FAF8F4] py-16 md:py-24 border-t border-slate-200/50 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center space-y-3 mb-16">
              <span className="text-xs bg-brand-gold/15 text-brand-gold font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-brand-gold/10 font-mono">
                Continuous Charity Support
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
                Make Your Zakat & Sadaqah Count
              </h2>
              <p className="text-gray-655 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                Every donation is a Sadqa-e-Jariya — a continuous reward. We are fully registered, Zakat-approved, and operate with absolute financial transparency in Lahore.
              </p>
            </div>

            <DonationForm />

          </div>
        </section>

        {/* ========================================================= */}
        {/* SECTION 5: CONTACT & VIRTUAL TOUR (id="contact")          */}
        {/* ========================================================= */}
        <section id="contact" className="bg-white py-16 md:py-24 border-t border-slate-100 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center space-y-3 mb-16">
              <span className="text-xs bg-brand-teal/8 text-brand-teal font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono">
                Get In Touch
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900">
                We're Here — In Lahore, and Always Online for You
              </h2>
              <p className="text-gray-650 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                Connect with our placements coordinator to learn more about the premium residential rates or request charity support eligibility criteria.
              </p>
            </div>

            <ContactFormSection />

          </div>
        </section>

      </main>

      {/* ========================================================= */}
      {/* FOOTER SECTION                                            */}
      {/* ========================================================= */}
      <footer className="bg-brand-teal-dark text-white border-t border-brand-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 lg:gap-12">
            
            {/* Column 1 info brand */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-teal rounded-full flex items-center justify-center text-white shadow-inner">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 fill-brand-gold text-brand-gold"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </div>
                <span className="font-display font-extrabold text-lg text-white tracking-tight">
                  Nobal Care
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed max-w-sm">
                Lahore's premier social enterprise care home operating on a 50/50 model. We provide top-tier professional medical assisted living while subsidizing complete care for destitute elders.
              </p>
              
              {/* Social icons */}
              <div className="flex gap-3.5 pt-1.5">
                <a
                  href="https://facebook.com/amancaredha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-slate-900 text-gray-200 transition-all cursor-pointer"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com/amancaredha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-slate-900 text-gray-200 transition-all cursor-pointer"
                  aria-label="Subscribe to our YouTube channel"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com/amancaredha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-gold hover:text-slate-900 text-gray-200 transition-all cursor-pointer"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Column 2 Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="font-bold text-sm tracking-widest text-brand-gold uppercase font-mono">
                Explore Site
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-300 font-medium">
                <li>
                  <button onClick={() => handleSmoothScroll("home")} className="hover:text-brand-gold transition-colors cursor-pointer">
                    Home Sanctuary
                  </button>
                </li>
                <li>
                  <button onClick={() => handleSmoothScroll("model")} className="hover:text-brand-gold transition-colors cursor-pointer">
                    Our 50/50 Model
                  </button>
                </li>
                <li>
                  <button onClick={() => handleSmoothScroll("services")} className="hover:text-brand-gold transition-colors cursor-pointer">
                    Services & Care
                  </button>
                </li>
                <li>
                  <button onClick={() => handleSmoothScroll("donate")} className="hover:text-brand-gold transition-colors cursor-pointer">
                    Donate & Zakat
                  </button>
                </li>
                <li>
                  <button onClick={() => handleSmoothScroll("contact")} className="hover:text-brand-gold transition-colors cursor-pointer">
                    Contact Admissions
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3 Contact Summary */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-bold text-sm tracking-widest text-brand-gold uppercase font-mono">
                Local Presence
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Near Shimla Pahari, Lahore, Punjab, Pakistan
              </p>
              <ul className="space-y-2 text-xs text-gray-300 font-medium">
                <li>📞 +92 311 0411932</li>
                <li>✉️ nadeem92313@gmail.com</li>
                <li>💬 WhatsApp: +92 311 0411932</li>
              </ul>
            </div>

            {/* Column 4 Certifications */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="font-bold text-sm tracking-widest text-brand-gold uppercase font-mono">
                Certifications
              </h4>
              <ul className="space-y-3.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                  <span>Licensed by Punjab Charity Commission (PCC-424567)</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                  <span>Certified Shariah-Compliant Zakat Auditor Board</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                  <span>Member: Pakistan Healthcare Association (PHA)</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar separator */}
          <div className="border-t border-brand-gold/20 mt-12 pt-6.5 text-center text-xs text-gray-400 font-medium flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Nobal Care Trust. All rights reserved.</p>
            <p className="flex items-center gap-1">Donated & Developed with ❤️ for the dignity of our Pakistani elders.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
