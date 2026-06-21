import { useState, FormEvent } from "react";
import { ShieldCheck, Heart, FileText, Landmark, Users, Building, Send, Sparkles } from "lucide-react";

export default function DonationForm() {
  const [activeTab, setActiveTab] = useState<"zakat" | "sadaqah" | "csr">("zakat");
  const [presetAmount, setPresetAmount] = useState<number | null>(25000);
  const [customAmount, setCustomAmount] = useState<string>("25000");
  
  // Zakat Form State
  const [zakatForm, setZakatForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isZakatSubmitted, setIsZakatSubmitted] = useState(false);

  // CSR Form State
  const [csrForm, setCsrForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isCsrSubmitted, setIsCsrSubmitted] = useState(false);

  const presets = [10000, 25000, 50000];

  const handlePresetClick = (amount: number) => {
    setPresetAmount(amount);
    setCustomAmount(amount.toString());
  };

  const handleCustomAmountChange = (val: string) => {
    setCustomAmount(val);
    const parsed = parseInt(val);
    if (!isNaN(parsed) && presets.includes(parsed)) {
      setPresetAmount(parsed);
    } else {
      setPresetAmount(null);
    }
  };

  const submitZakat = (e: FormEvent) => {
    e.preventDefault();
    if (!customAmount || parseFloat(customAmount) <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }
    setIsZakatSubmitted(true);
  };

  const submitCsr = (e: FormEvent) => {
    e.preventDefault();
    setIsCsrSubmitted(true);
  };

  const selectSponsorshipTier = (tierName: string, amount: number) => {
    setActiveTab("zakat");
    setPresetAmount(null);
    setCustomAmount(amount.toString());
    const targetElement = document.getElementById("donate-form-anchor");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* LEFT COLUMN: Emotional / Impact Photo */}
      <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-xl min-h-[400px] lg:min-h-full group">
        <img
          src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=800&q=80"
          alt="Elderly person smiling in dignity"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-dark via-brand-teal-dark/70 to-brand-teal/30 flex flex-col justify-end p-8 md:p-10">
          <div className="w-12 h-12 bg-brand-gold rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
            <Heart className="w-6 h-6 fill-white" />
          </div>
          <p className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold mb-2">
            Sadqa-e-Jariya
          </p>
          <blockquote className="text-white text-2xl md:text-3xl font-display font-bold leading-tight mb-4">
            "Your generosity today is someone's dignity tomorrow."
          </blockquote>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            By funding our cross-subsidy wing, you sustain medical care, healthy meals, and high-respect accommodation for senior citizens left with absolutely no support.
          </p>
          <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-4 text-xs font-mono text-gray-400">
            <span>Verified 100% Transparency</span>
            <span>•</span>
            <span>Shariah Certified</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive Tab Switcher & Forms */}
      <div id="donate-form-anchor" className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-md flex flex-col justify-between">
        <div>
          {/* Tab buttons */}
          <div className="flex border-b border-gray-100 mb-8 overflow-x-auto gap-2">
            <button
              onClick={() => setActiveTab("zakat")}
              className={`flex items-center gap-2 pb-4 px-2 font-semibold text-sm sm:text-base transition-colors relative cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "zakat" ? "text-brand-teal" : "text-gray-500 hover:text-brand-teal"
              }`}
            >
              <Heart className="w-5 h-5" />
              Zakat Donation
              {activeTab === "zakat" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("sadaqah")}
              className={`flex items-center gap-2 pb-4 px-2 font-semibold text-sm sm:text-base transition-colors relative cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "sadaqah" ? "text-brand-teal" : "text-gray-500 hover:text-brand-teal"
              }`}
            >
              <Users className="w-5 h-5" />
              Sadaqah & Sponsorship
              {activeTab === "sadaqah" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("csr")}
              className={`flex items-center gap-2 pb-4 px-2 font-semibold text-sm sm:text-base transition-colors relative cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "csr" ? "text-brand-teal" : "text-gray-500 hover:text-brand-teal"
              }`}
            >
              <Building className="w-5 h-5" />
              Corporate CSR
              {activeTab === "csr" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
              )}
            </button>
          </div>

          {/* TAB 1: ZAKAT */}
          {activeTab === "zakat" && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-4 bg-brand-teal/5 border border-brand-teal/10 rounded-2xl flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-brand-teal text-sm sm:text-base">Shariah-Compliant Zakat System</h4>
                  <p className="text-xs text-gray-600 leading-relaxed mt-1">
                    Your Zakat is routed strictly to the Free wing. We maintain a completely separate ledger, audited accounts, and ensure transfers directly cover eligible (Mustahiq) senior citizens, keeping transparency at 100%.
                  </p>
                </div>
              </div>

              {isZakatSubmitted ? (
                <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-100 space-y-4">
                  <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-emerald-900">JazakAllah Khair!</h3>
                    <p className="text-sm text-emerald-700 leading-relaxed max-w-md mx-auto mt-2">
                      Inward pledge recorded. We've emailed you the details. Generosity like yours directly ensures that helpless elders run their life in Lahore with high dignity.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsZakatSubmitted(false);
                      setZakatForm({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="font-semibold text-sm text-brand-teal hover:underline mt-2 cursor-pointer"
                  >
                    Send another pledge
                  </button>
                </div>
              ) : (
                <form onSubmit={submitZakat} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Select Zakat Pledge Amount (PKR)
                    </label>
                    <div className="grid grid-cols-4 gap-2.5 mb-3">
                      {presets.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => handlePresetClick(amount)}
                          className={`py-2 px-1 text-center font-bold text-xs sm:text-sm rounded-xl border transition-all cursor-pointer ${
                            presetAmount === amount
                              ? "bg-brand-gold border-brand-gold text-white shadow-md shadow-brand-gold/10"
                              : "border-slate-200 bg-white text-gray-600 hover:border-brand-gold/50 hover:text-brand-gold"
                          }`}
                        >
                          Rs {amount.toLocaleString()}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handlePresetClick(0)}
                        className={`py-2 px-1 text-center font-bold text-xs sm:text-sm rounded-xl border transition-all cursor-pointer ${
                          presetAmount === null
                            ? "bg-brand-gold border-brand-gold text-white"
                            : "border-slate-200 bg-white text-gray-600 hover:border-brand-gold/50"
                        }`}
                      >
                        Custom
                      </button>
                    </div>

                    <div className="relative">
                      <span className="absolute left-4 top-3.5 text-gray-400 text-sm font-semibold">PKR</span>
                      <input
                        type="number"
                        placeholder="Enter customized amount"
                        value={customAmount}
                        onChange={(e) => handleCustomAmountChange(e.target.value)}
                        className="w-full pl-14 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal text-base font-semibold text-gray-900"
                        required
                        min="1"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Tariq Mehmood"
                        value={zakatForm.name}
                        onChange={(e) => setZakatForm({ ...zakatForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. tariq@gmail.com"
                        value={zakatForm.email}
                        onChange={(e) => setZakatForm({ ...zakatForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +92 300 1234567 (with country code)"
                      value={zakatForm.phone}
                      onChange={(e) => setZakatForm({ ...zakatForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Prayer / Personal Message (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share a message or a request for special prayers for your parents..."
                      value={zakatForm.message}
                      onChange={(e) => setZakatForm({ ...zakatForm, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20 focus:border-brand-teal text-sm resize-none"
                    />
                  </div>

                  {/* Bank Transfer Box */}
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-2">
                    <div className="flex items-center gap-2 text-brand-teal font-semibold text-xs uppercase tracking-wider">
                      <Landmark className="w-4 h-4" />
                      Nobal Care Dedicated Bank Account
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-700 font-medium">
                      <div><span className="text-slate-400">Account:</span> Nobal Care Trust</div>
                      <div><span className="text-slate-400">Bank:</span> Habib Bank Limited (HBL)</div>
                      <div><span className="text-slate-400">Branch:</span> Shimla Pahari, Lahore</div>
                      <div className="sm:col-span-2"><span className="text-slate-400">IBAN:</span> PK33HABB0000424567891234</div>
                    </div>
                  </div>

                  <p className="text-[11px] font-mono text-slate-500 text-center">
                    ✓ An official electronic Zakat tax-utilization receipt will be emailed within 24 hours of confirmation.
                  </p>

                  <button
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-brand-gold/90 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-brand-gold/20 flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-base"
                  >
                    <Send className="w-5 h-5" />
                    Submit Zakat Pledge
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: SADAQAH / SPONSORSHIP */}
          {activeTab === "sadaqah" && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center max-w-md mx-auto mb-2">
                <span className="text-xs bg-brand-gold/10 text-brand-gold font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Ongoing Monthly Support
                </span>
                <h4 className="font-display font-bold text-lg text-gray-900 mt-2">
                  Direct Resident Sponsorship
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  Sponsor care for an elder with absolutely no support. You will receive quarterly medical reports and video check-ins as their primary sponsor.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Tier 1 */}
                <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50 flex flex-col justify-between hover:shadow-md hover:border-slate-200 transition-all">
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">Sustain a Senior</h5>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">MEALS & WELFARE</p>
                    <div className="text-lg font-bold text-brand-teal mt-3">
                      PKR 15,000<span className="text-xs text-gray-500 font-normal"> /mo</span>
                    </div>
                    <ul className="text-[11px] text-slate-600 mt-4 space-y-1.5 border-t border-slate-200/50 pt-3">
                      <li className="flex items-center gap-1">✓ 3 Halal meals daily</li>
                      <li className="flex items-center gap-1">✓ Basic toiletries & care</li>
                      <li className="flex items-center gap-1">✓ High dignity boarding</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => selectSponsorshipTier("Sustain a Senior", 15000)}
                    className="w-full bg-brand-teal text-white hover:bg-brand-teal-dark font-semibold text-xs py-2 rounded-lg mt-5 transition-colors cursor-pointer"
                  >
                    Sponsor Rs 15k
                  </button>
                </div>

                {/* Tier 2 */}
                <div className="border border-brand-gold/20 rounded-2xl p-5 bg-brand-gold/5 flex flex-col justify-between relative hover:shadow-md transition-all">
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[9px] bg-brand-gold text-white font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Most Urgent
                  </span>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">Medical Guardian</h5>
                    <p className="text-[10px] text-brand-gold font-mono mt-0.5">MEDICATION & DOCTOR</p>
                    <div className="text-lg font-bold text-brand-teal mt-3">
                      PKR 30,000<span className="text-xs text-gray-500 font-normal"> /mo</span>
                    </div>
                    <ul className="text-[11px] text-slate-600 mt-4 space-y-1.5 border-t border-slate-200/50 pt-3">
                      <li className="flex items-center gap-1">✓ Sustain daily medications</li>
                      <li className="flex items-center gap-1">✓ Regular physician checkups</li>
                      <li className="flex items-center gap-1">✓ Physiotherapy & rehabilitation</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => selectSponsorshipTier("Medical Guardian", 30000)}
                    className="w-full bg-brand-gold text-white hover:bg-brand-gold/90 font-semibold text-xs py-2 rounded-lg mt-5 transition-colors cursor-pointer"
                  >
                    Sponsor Rs 30k
                  </button>
                </div>

                {/* Tier 3 */}
                <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50 flex flex-col justify-between hover:shadow-md hover:border-slate-200 transition-all">
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">Full Benefactor</h5>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">COMPLETE SANCTUARY</p>
                    <div className="text-lg font-bold text-brand-teal mt-3">
                      PKR 60,000<span className="text-xs text-gray-500 font-normal"> /mo</span>
                    </div>
                    <ul className="text-[11px] text-slate-600 mt-4 space-y-1.5 border-t border-slate-200/50 pt-3">
                      <li className="flex items-center gap-1">✓ Full boarding & en-suite room</li>
                      <li className="flex items-center gap-1">✓ Advanced memory & clinical care</li>
                      <li className="flex items-center gap-1">✓ dedicated family tracking</li>
                    </ul>
                  </div>
                  <button
                    onClick={() => selectSponsorshipTier("Full Benefactor", 60000)}
                    className="w-full bg-brand-teal text-white hover:bg-brand-teal-dark font-semibold text-xs py-2 rounded-lg mt-5 transition-colors cursor-pointer"
                  >
                    Sponsor Rs 60k
                  </button>
                </div>
              </div>

              {/* Direct Link to Zakat Form */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                  <span className="text-xs font-semibold text-slate-700">Need to make a custom one-time Sadaqah transfer?</span>
                </div>
                <button
                  onClick={() => setActiveTab("zakat")}
                  className="text-xs text-brand-teal hover:underline font-bold cursor-pointer"
                >
                  Use Form →
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: CORPORATE CSR */}
          {activeTab === "csr" && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-4 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl">
                <h4 className="font-semibold text-brand-gold text-sm sm:text-base">Institutional Partnerships</h4>
                <p className="text-xs text-slate-700 leading-relaxed mt-1">
                  We coordinate custom ESG and Corporate Social Responsibility (CSR) models with premium corporate organizations in Pakistan and multinational networks. You can sponsor full wards, specialized physical labs, or purchase ambulance transport assets.
                </p>
              </div>

              {isCsrSubmitted ? (
                <div className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-100 space-y-4">
                  <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-emerald-900">CSR Inquiry Received</h3>
                    <p className="text-sm text-emerald-700 leading-relaxed max-w-md mx-auto mt-2">
                      Our institutional sponsorship director will contact you via email and scheduled conference call within 1 business day. Thank you for your leadership in community corporate welfare.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsCsrSubmitted(false);
                      setCsrForm({ companyName: "", contactName: "", email: "", phone: "", message: "" });
                    }}
                    className="font-semibold text-sm text-brand-teal hover:underline mt-2 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submitCsr} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Pakistan Petroleum Limited"
                      value={csrForm.companyName}
                      onChange={(e) => setCsrForm({ ...csrForm, companyName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Contact Person
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Asma Khan (HR Lead)"
                        value={csrForm.contactName}
                        onChange={(e) => setCsrForm({ ...csrForm, contactName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                        Business Email
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. csr@corporation.com"
                        value={csrForm.email}
                        onChange={(e) => setCsrForm({ ...csrForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Direct contact phone
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +92 321 XXX XXXX"
                      value={csrForm.phone}
                      onChange={(e) => setCsrForm({ ...csrForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Outline Partnership Goals
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Could we sponsor a full ward? We want details on tax benefits..."
                      value={csrForm.message}
                      onChange={(e) => setCsrForm({ ...csrForm, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none resize-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-teal hover:bg-brand-teal/95 text-white font-bold py-3 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer text-sm"
                  >
                    <Send className="w-4 h-4" />
                    Submit CSR Proposal Request
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Financial Transparency Trust metrics */}
        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-6 mt-8 text-center bg-slate-50/50 p-2.5 rounded-2xl">
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-brand-teal mb-1" />
            <span className="font-bold text-[10px] text-gray-900 block uppercase font-mono">Registered Trust</span>
            <span className="text-[9px] text-gray-500 font-mono">Govt. Lahore License</span>
          </div>
          <div className="flex flex-col items-center border-x border-slate-200 px-1">
            <FileText className="w-5 h-5 text-brand-teal mb-1" />
            <span className="font-bold text-[10px] text-gray-900 block uppercase font-mono">Annual Audits</span>
            <span className="text-[9px] text-gray-500 font-mono">Full Ledger Available</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-brand-gold mb-1" />
            <span className="font-bold text-[10px] text-gray-900 block uppercase font-mono">Shariah Audited</span>
            <span className="text-[9px] text-gray-500 font-mono">Pure Zakat Channels</span>
          </div>
        </div>
      </div>
    </div>
  );
}
