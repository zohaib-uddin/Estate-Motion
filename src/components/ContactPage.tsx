import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  CheckCircle2, 
  UploadCloud, 
  Mail, 
  MessageSquare, 
  PhoneCall, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  FileText,
  AlertCircle
} from 'lucide-react';
import { NavTab } from '../types';

interface ContactPageProps {
  onNavigate: (tab: NavTab) => void;
  preselectedPackage?: string;
  preselectedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  preselectedPackage = '',
  preselectedService = ''
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    userRole: 'Real Estate Agent',
    propertyType: 'Home',
    selectedServices: preselectedService ? [preselectedService] : [] as string[],
    selectedPackage: preselectedPackage || 'Not Sure',
    propertyUrl: '',
    projectDetails: '',
    honeypot: '' // Spam protection
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData(prev => ({ ...prev, selectedPackage: preselectedPackage }));
    }
    if (preselectedService && !formData.selectedServices.includes(preselectedService)) {
      setFormData(prev => ({ ...prev, selectedServices: [...prev.selectedServices, preselectedService] }));
    }
  }, [preselectedPackage, preselectedService]);

  const serviceOptions = [
    'Walkthrough Video',
    'AI Property Video',
    'Land Tour',
    '3D Visualization',
    'AI Property Images',
    'Virtual Staging',
    'Social Media Reels',
    'Custom Package'
  ];

  const roleOptions = [
    'Real Estate Agent',
    'Property Owner',
    'Airbnb Host',
    'Property Manager',
    'Land Seller',
    'Investor',
    'Developer',
    'Other'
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
    'Other'
  ];

  const packageOptions = [
    'Starter Package',
    'Pro Package',
    'Studio Package',
    'Custom Package',
    'Not Sure'
  ];

  const toggleService = (service: string) => {
    setFormData(prev => {
      const exists = prev.selectedServices.includes(service);
      if (exists) {
        return { ...prev, selectedServices: prev.selectedServices.filter(s => s !== service) };
      } else {
        return { ...prev, selectedServices: [...prev.selectedServices, service] };
      }
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setUploadedFiles(prev => [...prev, ...filesArray]);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter a valid full name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.projectDetails.trim()) {
      newErrors.projectDetails = 'Project details help us understand your property needs';
    } else if (formData.projectDetails.trim().length < 10) {
      newErrors.projectDetails = 'Please provide a few details about your property (minimum 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check for spam protection
    if (formData.honeypot) {
      console.warn('Spam submission detected');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate server submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  return (
    <div className="pt-24 pb-20 bg-[#0B0D10] text-gray-100 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-10 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Let's Talk Property Media</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight">
          Tell Us About Your <span className="text-[#D4AF37]">Property.</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-6 leading-relaxed font-light">
          Send a few details about your property or project and we'll discuss the right visual content for your needs.
        </p>
      </section>

      {/* 2. FORM OR SUCCESS STATE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mb-20">
        {isSubmitted ? (
          <div className="bg-[#12151C] rounded-3xl p-10 sm:p-16 border border-[#D4AF37]/40 text-center space-y-6 shadow-2xl animate-in fade-in duration-300">
            <div className="w-20 h-20 bg-[#D4AF37]/10 rounded-full flex items-center justify-center text-[#D4AF37] mx-auto border border-[#D4AF37]/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <h2 className="text-3xl font-bold text-white">Request Received.</h2>
            
            <p className="text-gray-300 text-lg max-w-xl mx-auto leading-relaxed">
              Thanks for reaching out to EstateMotion. We've received your project details and will review them before getting back to you.
            </p>

            <div className="bg-[#0B0D10] p-6 rounded-2xl border border-white/10 text-left text-sm max-w-md mx-auto space-y-2">
              <div className="text-gray-400">Request Summary:</div>
              <div className="text-white font-medium"><strong>Name:</strong> {formData.fullName}</div>
              <div className="text-white font-medium"><strong>Email:</strong> {formData.email}</div>
              <div className="text-white font-medium"><strong>Role:</strong> {formData.userRole}</div>
              <div className="text-white font-medium"><strong>Property Type:</strong> {formData.propertyType}</div>
              {formData.selectedPackage && (
                <div className="text-[#D4AF37] font-medium"><strong>Selected Package:</strong> {formData.selectedPackage}</div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <button
                onClick={() => onNavigate('portfolio')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D4AF37] text-black font-semibold text-sm shadow-lg hover:scale-105 transition-all"
              >
                Back to Portfolio
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#161920] border border-white/10 text-white font-medium text-sm hover:bg-white/10 transition-colors"
              >
                Explore Services
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-[#12151C] rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Spam Protection Honeypot */}
              <input
                type="text"
                name="website_honeypot"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* SECTION: BASIC CONTACT INFO */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#D4AF37]" />
                  <span>1. Contact Details</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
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
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border text-white text-sm focus:outline-none transition-colors ${
                        errors.fullName ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.fullName && (
                      <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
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
                        errors.email ? 'border-red-500 focus:border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Phone (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Phone Number <span className="text-gray-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  {/* I Am A (Role Dropdown) */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      I Am A
                    </label>
                    <select
                      value={formData.userRole}
                      onChange={(e) => setFormData({ ...formData, userRole: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    >
                      {roleOptions.map((role, idx) => (
                        <option key={idx} value={role} className="bg-[#12151C] text-white">
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION: PROPERTY & SERVICE SELECTOR */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-white/10 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  <span>2. Property & Service Requirements</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  {/* Property Type Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Property Type
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    >
                      {propertyTypeOptions.map((pt, idx) => (
                        <option key={idx} value={pt} className="bg-[#12151C] text-white">
                          {pt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Package Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      Preferred Package <span className="text-[#D4AF37] font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.selectedPackage}
                      onChange={(e) => setFormData({ ...formData, selectedPackage: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/40 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                    >
                      {packageOptions.map((pkg, idx) => (
                        <option key={idx} value={pkg} className="bg-[#12151C] text-white">
                          {pkg}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Services Interested In (Multi-Select Pills) */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Services Interested In
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {serviceOptions.map((service, idx) => {
                      const isSelected = formData.selectedServices.includes(service);
                      return (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => toggleService(service)}
                          className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                            isSelected
                              ? 'bg-[#D4AF37] text-black shadow-md font-semibold'
                              : 'bg-[#0B0D10] border border-white/10 text-gray-300 hover:border-white/30'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '} {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Property Listing URL (Optional) */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Property Listing or Zillow/MLS Link <span className="text-gray-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.zillow.com/homedetails/... or property website"
                    value={formData.propertyUrl}
                    onChange={(e) => setFormData({ ...formData, propertyUrl: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Project Details Textarea */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                    Project Details <span className="text-[#D4AF37]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about the property, what you want to create and where you plan to use the content."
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
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.projectDetails}
                    </span>
                  )}
                </div>
              </div>

              {/* FILE UPLOAD DROPZONE SIMULATION */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-2">
                  Upload Property Photos or Attachments <span className="text-gray-500 font-normal">(Optional)</span>
                </label>
                <div className="border-2 border-dashed border-white/15 hover:border-[#D4AF37]/50 rounded-2xl p-6 text-center bg-[#0B0D10]/50 transition-colors cursor-pointer relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*,.pdf"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
                  <p className="text-sm text-gray-300 font-medium">Click to upload or drag files here</p>
                  <p className="text-xs text-gray-500 mt-1">Accepts images, videos, floor plan PDFs (Max 25MB each)</p>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {uploadedFiles.map((file, i) => (
                      <span key={i} className="text-xs px-3 py-1 rounded-lg bg-[#161920] border border-white/10 text-gray-300 flex items-center gap-2">
                        <span>📎 {file.name}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B89225] text-black font-bold text-base shadow-xl shadow-[#D4AF37]/20 hover:scale-101 active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      Processing Request...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Request My Property Demo</span>
                    </>
                  )}
                </button>
                <span className="block text-center text-xs text-gray-400 mt-3">
                  No online checkout required. We confirm scope and deliverables with you directly.
                </span>
              </div>

            </form>
          </div>
        )}
      </section>

      {/* 3. CONTACT OPTIONS CARDS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#12151C] p-6 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#161920] flex items-center justify-center text-[#D4AF37] shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Direct Email</span>
              <a href="mailto:contact@estatemotion.com" className="text-white font-semibold text-sm hover:text-[#D4AF37] transition-colors">
                contact@estatemotion.com
              </a>
            </div>
          </div>

          <div className="bg-[#12151C] p-6 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#161920] flex items-center justify-center text-[#D4AF37] shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Social Direct Message</span>
              <span className="text-white font-semibold text-sm">@EstateMotionMedia</span>
            </div>
          </div>

          <div className="bg-[#12151C] p-6 rounded-2xl border border-white/10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#161920] flex items-center justify-center text-[#D4AF37] shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Response Time</span>
              <span className="text-white font-semibold text-sm">Within 24 Business Hours</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRUST SECTION: "WHAT HAPPENS NEXT?" */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-20">
        <div className="bg-[#12151C] rounded-3xl p-8 sm:p-12 border border-white/10">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block mb-2">Clear Onboarding</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">What Happens Next?</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: '01', title: 'We Review Your Request', desc: 'Our creative team reviews your property details and media requirements.' },
              { step: '02', title: 'We Discuss Your Property', desc: 'We clarify property goals, target channels, and formatting.' },
              { step: '03', title: 'We Recommend Content', desc: 'We propose the best service combination or package.' },
              { step: '04', title: 'Scope & Pricing Confirmed', desc: 'Scope, turnaround, and pricing are confirmed directly before work begins.' },
              { step: '05', title: 'Production Begins', desc: 'Our AI motion engine and editors craft your deliverables.' }
            ].map((st, i) => (
              <div key={i} className="bg-[#161920] p-6 rounded-2xl border border-white/5 space-y-2 relative">
                <span className="text-xs font-bold text-[#D4AF37] tracking-widest block">{st.step}</span>
                <h3 className="text-sm font-bold text-white">{st.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-light">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
