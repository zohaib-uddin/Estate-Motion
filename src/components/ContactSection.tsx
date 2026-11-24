import React, { useState } from 'react';
import { Mail, Clock, ShieldCheck, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'Residential Listing',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0F1115] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Agency Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-wider">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>DIRECT AGENCY CONTACT</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let's Discuss Your <span className="text-[#D4AF37]">Property</span>
            </h2>

            <p className="text-gray-300 text-sm leading-relaxed">
              Have an active listing, upcoming luxury build, or short-term rental property? Contact EstateMotion directly to speak with a property media specialist.
            </p>

            <div className="space-y-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#161920] border border-white/5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block font-semibold">Direct Agency Email</span>
                  <span className="text-sm font-bold text-white">contact@estatemotion.com</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#161920] border border-white/5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block font-semibold">Turnaround Guarantee</span>
                  <span className="text-sm font-bold text-white">24 to 48 Hours Nationwide</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#161920] border border-white/5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block font-semibold">Commercial Rights</span>
                  <span className="text-sm font-bold text-white">Full MLS, Zillow & Social License</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Direct Inquiry Form */}
          <div className="lg:col-span-7 bg-[#161920] rounded-3xl border border-white/10 p-8 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Sent Successfully</h3>
                <p className="text-gray-300 text-sm max-w-md mx-auto">
                  Thank you for reaching out to EstateMotion. An agency media producer will respond to your inquiry shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#0B0D10] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold hover:bg-[#D4AF37] hover:text-black transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-white mb-2">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Michael Thorne"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="michael@brokerage.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 000-0000"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Property Focus</label>
                    <select
                      value={formData.propertyType}
                      onChange={e => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                    >
                      <option value="Residential Listing">Residential Listing</option>
                      <option value="Luxury Estate">Luxury Estate ($1M+)</option>
                      <option value="Airbnb / Vacation Rental">Airbnb / Vacation Rental</option>
                      <option value="Land / Acreage">Land / Acreage</option>
                      <option value="Brokerage Partner">Brokerage Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">How can we help your property? *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide property details, location, or specific visual media required..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Send className="w-3.5 h-3.5 fill-black" />
                  <span>Send Message to EstateMotion</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
