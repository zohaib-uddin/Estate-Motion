import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Clock, ShieldCheck, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  validateFullName,
  validateEmail,
  validatePhone,
  validateRequiredText,
  submitLeadToServer,
} from '../utils/validation';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'Residential Listing',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    const nameErr = validateFullName(formData.name);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone, false);
    const msgErr = validateRequiredText(formData.message, 'Project message', 10);

    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (phoneErr) nextErrors.phone = phoneErr;
    if (msgErr) nextErrors.message = msgErr;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await submitLeadToServer({
        formType: 'contact_inquiry',
        sourcePage: window.location.pathname || '/',
        sourceButton: 'Homepage Direct Contact Form',
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        propertyType: formData.propertyType,
        projectDetails: formData.message.trim(),
      });
      setSubmittedId(response.recordId);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-20 lg:py-24 bg-[#0B0D10]/82 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12">
          {/* Left Agency Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4 sm:space-y-6"
          >
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
              Direct Agency Contact
            </span>

            <h2 className="text-xl sm:text-4xl font-extrabold text-white tracking-tight">
              Let&apos;s Discuss Your <span className="text-[#D4AF37]">Property</span>
            </h2>

            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              Have an active listing, upcoming luxury build, or short-term rental? Message our production team directly for a custom walkthrough quote starting at $200/property.
            </p>

            <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-white/10 flex items-center gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] sm:text-xs text-gray-400 block font-semibold">Direct Agency Email</span>
                  <span className="text-xs sm:text-sm font-bold text-white">contact@estatemotion.com</span>
                </div>
              </div>

              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-white/10 flex items-center gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs text-gray-400 block font-semibold">Turnaround Guarantee</span>
                  <span className="text-xs sm:text-sm font-bold text-white">24 to 48 Hours Nationwide</span>
                </div>
              </div>

              <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#13161C]/95 border border-white/10 flex items-center gap-3 sm:gap-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <span className="text-[11px] sm:text-xs text-gray-400 block font-semibold">Commercial Rights</span>
                  <span className="text-xs sm:text-sm font-bold text-white">Full MLS, Zillow &amp; Social License</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#13161C]/95 rounded-2xl sm:rounded-3xl border border-white/10 p-4 sm:p-8 shadow-2xl"
          >
            {submittedId ? (
              <div className="py-10 sm:py-12 text-center space-y-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Message Sent Successfully</h3>
                <p className="text-gray-300 text-xs sm:text-sm max-w-md mx-auto">
                  Thank you for contacting EstateMotion. Reference ID:{' '}
                  <span className="text-white font-mono">{submittedId}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedId(null);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      propertyType: 'Residential Listing',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0B0D10] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">Send a Direct Message</h3>

                {submitError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                      Full Name <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="e.g. Michael Thorne"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                        errors.name ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                      Email Address <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="michael@brokerage.com"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                      Phone Number <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="+1 (555) 234-5678"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">Property Focus</label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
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
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    How can we help your property? <span className="text-[#D4AF37]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder="Provide property details, location, or specific visual media required..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                      errors.message ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-[#0B0D10] border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Message to EstateMotion</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
