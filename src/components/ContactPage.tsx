import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Send,
  CheckCircle2,
  UploadCloud,
  Mail,
  MessageSquare,
  Clock,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { NavTab } from '../types';
import { SEOHead } from './SEOHead';
import {
  validateFullName,
  validateEmail,
  validatePhone,
  validateOptionalUrl,
  validateRequiredText,
  submitLeadToServer,
} from '../utils/validation';

interface ContactPageProps {
  onNavigate: (tab: NavTab) => void;
  preselectedPackage?: string;
  preselectedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  preselectedPackage = '',
  preselectedService = '',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    userRole: 'Real Estate Agent',
    propertyType: 'Home',
    selectedServices: preselectedService ? [preselectedService] : ([] as string[]),
    selectedPackage: preselectedPackage || 'Property Walkthrough ($200/property)',
    propertyUrl: '',
    projectDetails: '',
    honeypot: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{ recordId: string; sheetTarget: string } | null>(null);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData((prev) => ({ ...prev, selectedPackage: preselectedPackage }));
    }
    if (preselectedService && !formData.selectedServices.includes(preselectedService)) {
      setFormData((prev) => ({
        ...prev,
        selectedServices: [...prev.selectedServices, preselectedService],
      }));
    }
  }, [preselectedPackage, preselectedService]);

  const serviceOptions = [
    'Walkthrough Video ($200)',
    'AI Property Video',
    'Land Tour',
    '3D Visualization',
    'AI Property Images',
    'Virtual Staging',
    'Social Media Reels',
    'Custom Package',
  ];

  const roleOptions = [
    'Real Estate Agent',
    'Property Owner',
    'Airbnb Host',
    'Property Manager',
    'Land Seller',
    'Investor',
    'Developer',
    'Other',
  ];

  const propertyTypeOptions = [
    'Home',
    'Luxury Property',
    'Airbnb',
    'Land',
    'Apartment',
    'Rental',
    'Development',
    'Multiple Properties',
  ];

  const packageOptions = [
    'Property Walkthrough ($200/property)',
    'Cinematic Showcase ($350/property)',
    'Full Estate Suite ($550/property)',
    'Custom Package',
    'Not Sure Yet',
  ];

  const toggleService = (service: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(service);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== service)
          : [...prev.selectedServices, service],
      };
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    const nameErr = validateFullName(formData.fullName);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone, false); // Optional on general contact, strictly checked if entered
    const urlErr = validateOptionalUrl(formData.propertyUrl);
    const detailsErr = validateRequiredText(formData.projectDetails, 'Project details', 10);

    if (nameErr) newErrors.fullName = nameErr;
    if (emailErr) newErrors.email = emailErr;
    if (phoneErr) newErrors.phone = phoneErr;
    if (urlErr) newErrors.propertyUrl = urlErr;
    if (detailsErr) newErrors.projectDetails = detailsErr;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (formData.honeypot) return;
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await submitLeadToServer({
        formType: 'contact_inquiry',
        sourcePage: 'contact',
        sourceButton: 'Contact Page Inquiry Form',
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        userRole: formData.userRole,
        propertyType: formData.propertyType,
        propertyAddressOrUrl: formData.propertyUrl.trim(),
        selectedPackage: formData.selectedPackage,
        selectedServices: formData.selectedServices,
        projectDetails: formData.projectDetails.trim(),
        attachments: uploadedFiles.map((f) => f.name),
      });

      setSubmittedRecord({
        recordId: res.recordId,
        sheetTarget: res.sheetTarget,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-20 pb-14 sm:pt-24 sm:pb-20 bg-[#0B0D10]/78 text-[#F3F4F6] min-h-screen">
      <SEOHead
        title="Contact EstateMotion | Request Property Media & Custom Quote"
        description="Contact EstateMotion to book 4K property walkthroughs starting at $200/property, virtual staging, 3D floor plans, or aerial land tours."
        canonicalUrl="https://estatemotion.com/contact"
      />

      {/* HERO */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-4 sm:pt-10 pb-6 sm:pb-12 text-center">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-3.5 sm:mb-6">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <span>Let's Talk Property Media</span>
        </div>

        <h1 className="text-2xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-2.5 sm:mb-6 max-w-4xl mx-auto leading-tight">
          Tell Us About Your <span className="text-[#D4AF37]">Property.</span>
        </h1>

        <p className="text-xs sm:text-lg text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
          Share your listing details below and our production team will deliver or reply within 12 to 15 hours.
        </p>
      </section>

      {/* FORM OR SUCCESS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mb-14 sm:mb-20">
        {submittedRecord ? (
          <div className="bg-[#13161C] rounded-2xl sm:rounded-3xl p-6 sm:p-14 border border-[#D4AF37]/40 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 bg-[#D4AF37]/15 rounded-full flex items-center justify-center text-[#D4AF37] mx-auto border border-[#D4AF37]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-3xl font-bold text-white">Inquiry Received</h2>
            <p className="text-[#9CA3AF] text-base max-w-xl mx-auto leading-relaxed">
              Thanks for reaching out to EstateMotion. Reference ID:{' '}
              <span className="text-white font-mono">{submittedRecord.recordId}</span>.
            </p>

            <div className="bg-[#0B0D10] p-6 rounded-2xl border border-white/10 text-left text-sm max-w-md mx-auto space-y-2">
              <div className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-2">
                Submission Summary
              </div>
              <div className="text-white">
                <strong className="text-[#9CA3AF]">Name:</strong> {formData.fullName}
              </div>
              <div className="text-white">
                <strong className="text-[#9CA3AF]">Email:</strong> {formData.email}
              </div>
              <div className="text-white">
                <strong className="text-[#9CA3AF]">Property Type:</strong> {formData.propertyType}
              </div>
              <div className="text-[#D4AF37]">
                <strong>Package:</strong> {formData.selectedPackage}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onNavigate('portfolio')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#D4AF37] text-[#0B0D10] font-semibold text-sm hover:bg-[#E5C158] transition-colors cursor-pointer"
              >
                Explore Portfolio
              </button>
              <button
                onClick={() => setSubmittedRecord(null)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0B0D10] border border-white/15 text-white font-medium text-sm hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#13161C] rounded-xl sm:rounded-3xl p-4 sm:p-10 lg:p-12 border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit} noValidate className="space-y-6 sm:space-y-8">
              <input
                type="text"
                name="website_honeypot"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {submitError && (
                <div className="p-3.5 sm:p-4 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* 1. Contact Details */}
              <div>
                <h2 className="text-sm sm:text-lg font-bold text-white mb-3 sm:mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                  <span>1. Contact Details</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-1.5 sm:mb-2">
                      Full Name <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: '' });
                      }}
                      className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-lg sm:rounded-xl bg-[#0B0D10] border text-white text-xs sm:text-sm focus:outline-none transition-colors ${
                        errors.fullName ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.fullName && (
                      <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                      Email Address <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="jane@realty.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border text-white text-sm focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                      Phone Number <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 234-5678"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border text-white text-sm focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                      I Am A
                    </label>
                    <select
                      value={formData.userRole}
                      onChange={(e) => setFormData({ ...formData, userRole: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    >
                      {roleOptions.map((role) => (
                        <option key={role} value={role} className="bg-[#13161C] text-white">
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 2. Property & Services */}
              <div>
                <h2 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  <span>2. Property & Package</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                      Property Type
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    >
                      {propertyTypeOptions.map((pt) => (
                        <option key={pt} value={pt} className="bg-[#13161C] text-white">
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                      Per-Property Package <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.selectedPackage}
                      onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/40 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    >
                      {packageOptions.map((pkg) => (
                        <option key={pkg} value={pkg} className="bg-[#13161C] text-white">
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                    Services Interested In
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service) => {
                      const isSelected = formData.selectedServices.includes(service);
                      return (
                        <button
                          type="button"
                          key={service}
                          onClick={() => toggleService(service)}
                          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#D4AF37] text-[#0B0D10] font-semibold'
                              : 'bg-[#0B0D10] border border-white/10 text-[#9CA3AF] hover:text-white hover:border-white/30'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '} {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                    Property Listing URL <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.zillow.com/homedetails/..."
                    value={formData.propertyUrl}
                    onChange={(e) => {
                      setFormData({ ...formData, propertyUrl: e.target.value });
                      if (errors.propertyUrl) setErrors({ ...errors, propertyUrl: '' });
                    }}
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border text-white text-sm focus:outline-none ${
                      errors.propertyUrl ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.propertyUrl && (
                    <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.propertyUrl}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                    Project Details <span className="text-[#D4AF37]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your property, timeline, and where you plan to publish the video..."
                    value={formData.projectDetails}
                    onChange={(e) => {
                      setFormData({ ...formData, projectDetails: e.target.value });
                      if (errors.projectDetails) setErrors({ ...errors, projectDetails: '' });
                    }}
                    className={`w-full p-4 rounded-xl bg-[#0B0D10] border text-white text-sm focus:outline-none transition-colors ${
                      errors.projectDetails ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.projectDetails && (
                    <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.projectDetails}
                    </span>
                  )}
                </div>
              </div>

              {/* Attachments */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#F3F4F6] mb-2">
                  Property Photos or Floor Plan PDFs <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                </label>
                <div className="border border-dashed border-white/15 hover:border-[#D4AF37]/50 rounded-2xl p-6 text-center bg-[#0B0D10] transition-colors cursor-pointer relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*,.pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
                  <p className="text-sm text-[#F3F4F6] font-medium">Click to attach property files</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Images, clips, or floor plan PDFs</p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {uploadedFiles.map((file, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-lg bg-[#0B0D10] border border-white/10 text-[#F3F4F6]"
                      >
                        {file.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-[#0B0D10] border-t-transparent rounded-full animate-spin" />
                      Submitting Inquiry...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Property Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </section>

      {/* CONTACT CARDS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          <div className="bg-[#13161C] px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl border border-white/10 flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider block">
                Email
              </span>
              <a
                href="mailto:contact@estatemotion.com"
                className="text-white font-semibold text-xs lg:text-[13px] hover:text-[#D4AF37] transition-colors whitespace-nowrap block"
              >
                contact@estatemotion.com
              </a>
            </div>
          </div>

          <div className="bg-[#13161C] px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl border border-white/10 flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider block">
                Social
              </span>
              <span className="text-white font-semibold text-xs lg:text-[13px] whitespace-nowrap block">
                @EstateMotionMedia
              </span>
            </div>
          </div>

          <div className="bg-[#13161C] px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl border border-white/10 flex items-center gap-3 min-w-0 sm:col-span-2 lg:col-span-1">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#0B0D10] border border-white/10 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] sm:text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider block">
                Turnaround
              </span>
              <span className="text-white font-semibold text-xs lg:text-[13px] whitespace-nowrap block">
                12 to 15 Hours
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
