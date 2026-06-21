import { useState, FormEvent } from "react";
import { MoveUpRight, Pin, Phone, Mail, Clock, MessageSquare, ShieldAlert, Play, Video, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ContactFormSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "Premium Admission",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isZoomModalSubmitting, setIsZoomModalSubmitting] = useState(false);
  const [isZoomSubmitted, setIsZoomSubmitted] = useState(false);
  const [zoomForm, setZoomForm] = useState({ name: "", email: "", parentName: "", offsetTime: "Standard Slot" });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Full Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email Address is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!form.phone.trim()) newErrors.phone = "Phone/WhatsApp number is required";
    if (!form.message.trim()) newErrors.message = "Message statement is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
    }
  };

  const handleZoomSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (zoomForm.name && zoomForm.email) {
      setIsZoomSubmitted(true);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT COLUMN: Contact Details & Info Cards */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-6">
          <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 border-b border-gray-100 pb-4">
            Direct Office Info
          </h3>

          <ul className="space-y-5">
            {/* Address */}
            <li className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center text-brand-teal shrink-0">
                <Pin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">Our Physical Facility</h4>
                <p className="text-gray-600 text-sm mt-0.5 leading-relaxed">
                  Near Shimla Pahari, Lahore, Punjab, Pakistan
                </p>
              </div>
            </li>

            {/* Phone */}
            <li className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center text-brand-teal shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">Direct Phone Line</h4>
                <a
                  href="tel:+923110411932"
                  className="font-medium text-brand-teal hover:underline text-sm md:text-base mt-0.5 block"
                >
                  +92 311 0411932
                </a>
                <p className="text-xs text-gray-400 mt-0.5">Clickable mobile number</p>
              </div>
            </li>

            {/* WhatsApp */}
            <li className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-100">
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">24/7 WhatsApp Coordination</h4>
                <a
                  href="https://wa.me/923110411932"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-600 hover:underline text-sm md:text-base mt-0.5 block"
                >
                  +92 311 0411932
                </a>
                <p className="text-xs text-gray-400 mt-0.5">Quick responses for Overseas families</p>
              </div>
            </li>

            {/* Email */}
            <li className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center text-brand-teal shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">Official Email</h4>
                <a
                  href="mailto:nadeem92313@gmail.com"
                  className="font-medium text-brand-teal hover:underline text-sm md:text-base mt-0.5 block"
                >
                  nadeem92313@gmail.com
                </a>
              </div>
            </li>

            {/* Hours */}
            <li className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-brand-teal/10 rounded-xl flex items-center justify-center text-brand-teal shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">Visiting & Office Hours</h4>
                <p className="text-gray-600 text-sm mt-0.5 leading-relaxed">
                  <span className="font-semibold text-gray-800">Families:</span> 24/7 Support access<br />
                  <span className="font-semibold text-gray-800">Admin Office:</span> Mon–Sat, 9:00 AM – 6:00 PM
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Static Map Placeholder Card */}
        <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm">
          <div className="bg-slate-100 rounded-2xl h-60 relative overflow-hidden flex flex-col items-center justify-center text-center p-6 border border-gray-200">
            {/* Aesthetic map background grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#0D6E6E_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="w-12 h-12 bg-rose-50 border border-rose-200 text-rose-500 rounded-full flex items-center justify-center shadow-md mb-3 animate-bounce relative z-10">
              <Pin className="w-6 h-6 fill-rose-500" />
            </div>
            <p className="font-bold text-gray-900 text-sm relative z-10">Interactive Map — Shimla Pahari, Lahore</p>
            <p className="text-xs text-gray-500 mt-1 max-w-xs relative z-10">Centrally located near Shimla Pahari Lahore, highly active, clean and convenient residential and business zone.</p>
            <a
              href="https://maps.google.com/?q=Shimla+Pahari+Lahore+Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-teal bg-brand-teal/5 hover:bg-brand-teal/10 px-3.5 py-1.5 rounded-full border border-brand-teal/10 transition-colors z-10"
            >
              Open in Google Maps <MoveUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Medical Emergency Alert banner */}
        <div className="bg-rose-50/85 border border-rose-100 rounded-2xl p-4.5 flex gap-3.5 items-start">
          <div className="p-2 bg-rose-500 text-white rounded-xl">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-rose-950 text-sm uppercase font-mono tracking-wider">Medical Emergency?</h4>
            <p className="text-xs text-rose-800 leading-relaxed mt-1">
              For immediate clinical admissions, life assistance ambulance dispatch and emergency coordination, please dial our red phone-line:
            </p>
            <a
              href="tel:+923110411932"
              className="font-bold text-rose-600 hover:underline text-sm sm:text-base mt-1.5 block inline-flex items-center gap-1.5"
            >
              📞 +92 311 0411932
            </a>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Facility Entrance Photo, Contact Form & Live Zoom Tour */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Facility Exterior Welcome Image */}
        <div className="relative rounded-3xl overflow-hidden h-56 shadow-sm border border-gray-150">
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80"
            alt="Nobal Care facility entrance, Lahore"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent flex items-end p-5">
            <span className="text-xs font-bold text-white bg-slate-900/65 px-3 py-1.5 rounded-full uppercase tracking-wider backdrop-blur-sm">
              ✨ Modern secure infrastructure block
            </span>
          </div>
        </div>

        {/* Interactive Main Consultation Form */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-md">
          <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 mb-1">
            Send a Consultation Request
          </h3>
          <p className="text-xs text-gray-500 mb-6 font-medium">
            Are you researching care option plans? Fill below and our chief coordinator will contact inside 4 hours.
          </p>

          {isSubmitted ? (
            <div className="p-8 text-center bg-brand-teal/5 rounded-2xl border border-brand-teal/10 space-y-4 animate-fade-in">
              <div className="w-14 h-14 bg-brand-teal text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-gray-900">Thank You!</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-sm mx-auto mt-2">
                  Our care placement director will contact you on your provided WhatsApp number and email address within <span className="font-bold text-brand-teal">4 hours</span>.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setForm({ name: "", email: "", phone: "", inquiryType: "Premium Admission", message: "" });
                }}
                className="font-bold text-xs text-brand-teal uppercase tracking-wider hover:underline mt-4 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Asif Raza"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all ${
                      errors.name ? "border-red-400 bg-red-50/20" : "border-slate-200"
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. asif@raza.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all ${
                      errors.email ? "border-red-400 bg-red-50/20" : "border-slate-200"
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +92 321 XXX XXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all ${
                      errors.phone ? "border-red-400 bg-red-50/20" : "border-slate-200"
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Dropdown Inquiry */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Select Inquiry Type
                  </label>
                  <select
                    value={form.inquiryType}
                    onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal bg-white"
                  >
                    <option value="Premium Admission">Premium Admission (Paid Wing)</option>
                    <option value="Charity Admission">Charity Admission (Free Wing)</option>
                    <option value="Donation">Donating / Sadaqah / Zakat</option>
                    <option value="General">General Questions</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Parent medical condition & questions *
                </label>
                <textarea
                  rows={4}
                  placeholder="Share any special physical dependencies, mobility state, or queries you've got..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal transition-all resize-none ${
                    errors.message ? "border-red-400 bg-red-50/20" : "border-slate-200"
                  }`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full bg-brand-gold hover:bg-brand-gold/90 text-white font-bold py-3 px-6 rounded-full shadow-md hover:shadow-lg flex items-center justify-center gap-2 transition-transform duration-200 active:scale-95 cursor-pointer text-sm"
              >
                <MessageSquare className="w-5 h-5" />
                Send Inquiry Form
              </button>
            </form>
          )}
        </div>

        {/* Video Tour Embed and Zoom live tour coordinator block */}
        <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-lg">
          {/* Aesthetic grid overlay */}
          <div className="absolute inset-x-0 bottom-0 top-0 opacity-5 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center">
            {/* Play Button visual card */}
            <div className="w-full md:w-44 h-28 shrink-0 bg-slate-800 rounded-2xl flex flex-col items-center justify-center border border-slate-700 cursor-pointer hover:bg-slate-700/80 active:scale-95 transition-all group relative">
              <div className="w-12 h-12 bg-white/10 group-hover:bg-brand-gold/20 text-white group-hover:text-brand-gold rounded-full flex items-center justify-center shadow-inner transition-colors">
                <Play className="w-6 h-6 fill-current stroke-none translate-x-0.5" />
              </div>
              <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-400 mt-2">
                Watch facility reel
              </span>
            </div>

            <div className="flex-1 text-center md:text-left space-y-2">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs text-brand-gold font-bold tracking-widest font-mono uppercase">
                  Overseas Specialized Onboarding
                </span>
              </div>
              <h4 className="font-display font-bold text-lg text-white">
                Live Zoom Guided Video Tour
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Can't visit in person? Our care placement coordinator takes you through our rooms, gardening paths and meeting halls on a scheduled LIVE Zoom connection.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-6 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[11px] text-gray-500 font-mono text-center sm:text-left">
              Includes interactive Q&A and immediate medical reviews.
            </span>

            {isZoomSubmitted ? (
              <span className="text-xs text-brand-gold font-bold bg-brand-gold/10 px-3 py-1.5 rounded-full border border-brand-gold/20 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Scheduled! We will email details.
              </span>
            ) : isZoomModalSubmitting ? (
              <form onSubmit={handleZoomSubmit} className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="px-3 py-1.5 rounded-xl text-xs bg-slate-800 border border-slate-755 text-white max-w-[140px]"
                  value={zoomForm.name}
                  onChange={(e) => setZoomForm({ ...zoomForm, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="px-3 py-1.5 rounded-xl text-xs bg-slate-800 border border-slate-755 text-white max-w-[180px]"
                  value={zoomForm.email}
                  onChange={(e) => setZoomForm({ ...zoomForm, email: e.target.value })}
                  required
                />
                <button
                  type="submit"
                  className="bg-brand-gold hover:bg-brand-gold/90 text-slate-900 font-bold px-4 py-1.5 rounded-xl text-xs flex items-center gap-1"
                >
                  Send <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setIsZoomModalSubmitting(true)}
                className="bg-brand-teal hover:bg-brand-teal-dark text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-2 transition-all cursor-pointer shadow hover:shadow-brand-teal/20"
              >
                <Video className="w-4 h-4" />
                Book Live Tour on Zoom
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
