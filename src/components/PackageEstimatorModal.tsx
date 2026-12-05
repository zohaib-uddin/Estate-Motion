import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, Send, AlertCircle } from 'lucide-react';
import { DemoRequestState } from '../types';
import {
  validateFullName,
  validateEmail,
  validatePhone,
  validateOptionalUrl,
  submitLeadToServer,
} from '../utils/validation';

interface PackageEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const PackageEstimatorModal: React.FC<PackageEstimatorModalProps> = ({
  isOpen,
  onClose,
  initialService,
}) => {
  const [formData, setFormData] = useState<DemoRequestState>({
    name: '',
    email: '',
    phone: '',
    role: 'Real Estate Agent',
    propertyType: 'Single Family Home',
    propertyAddress: '',
    listingUrl: '',
    sqft: 'Under 3,000 sq ft',
    selectedServices: ['Property Walkthrough ($200/property)'],
    timeline: 'Standard (12–15 Hours)',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    recordId: string;
    sheetTarget: string;
  } | null>(null);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({
        ...prev,
        selectedServices: prev.selectedServices.includes(initialService)
          ? prev.selectedServices
          : [initialService, ...prev.selectedServices.filter((s) => s !== initialService)],
      }));
    }
    if (isOpen) {
      setErrors({});
      setSubmitError(null);
      setSubmittedResult(null);
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const roles = [
    'Real Estate Agent',
    'Realtor / Broker',
    'Property Owner',
    'Airbnb / Short-Term Host',
    'Property Manager',
    'Land Seller / Developer',
  ];

  const propertyTypes = [
    'Single Family Home',
    'Luxury Estate ($1M+)',
    'Airbnb / Short-Term Rental',
    'Land & Acreage',
    'Condo / Penthouse',
    'Commercial Property',
  ];

  const availableServices = [
    'Property Walkthrough ($200/property)',
    'Cinematic Pro Showcase ($350/property)',
    'Full Estate Suite ($550/property)',
    'AI Virtual Staging (+$75)',
    'Day-to-Dusk Twilight (+$50)',
    'Aerial Land Boundary Tour (+$100)',
    '3D Isometric Floor Plan (+$80)',
    'Vertical Social Reels 9:16 (+$50)',
  ];

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(service)
        ? prev.selectedServices.filter((s) => s !== service)
        : [...prev.selectedServices, service],
    }));
  };

  const calculateEstimate = () => {
    const services = formData.selectedServices;
    let total = 200;

    if (services.some((s) => s.includes('$550') || s.toLowerCase().includes('estate suite'))) {
      total = 550;
    } else if (
      services.some(
        (s) => s.includes('$350') || s.toLowerCase().includes('cinematic pro') || s.toLowerCase().includes('showcase')
      )
    ) {
      total = 350;
    } else {
      total = 200;
    }

    if (services.includes('AI Virtual Staging (+$75)')) total += 75;
    if (services.includes('Day-to-Dusk Twilight (+$50)')) total += 50;
    if (services.includes('Aerial Land Boundary Tour (+$100)')) total += 100;
    if (services.includes('3D Isometric Floor Plan (+$80)')) total += 80;
    if (services.includes('Vertical Social Reels 9:16 (+$50)')) total += 50;

    if (formData.sqft === '3,000 – 6,000 sq ft') total += 50;
    if (formData.sqft === '6,000+ sq ft / Acreage') total += 100;

    return total;
  };

  const estimatedPerProperty = calculateEstimate();

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    const nameErr = validateFullName(formData.name);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone, true);
    const urlErr =
      formData.listingUrl && formData.listingUrl.trim().startsWith('http')
        ? validateOptionalUrl(formData.listingUrl)
        : null;

    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (phoneErr) nextErrors.phone = phoneErr;
    if (urlErr) nextErrors.listingUrl = urlErr;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      return;
    }

    const isPackageBooking =
      Boolean(initialService) ||
      formData.selectedServices.some(
        (s) => s.includes('$200') || s.includes('$350') || s.includes('$550') || s.toLowerCase().includes('walkthrough')
      );

    setIsSubmitting(true);
    try {
      const response = await submitLeadToServer({
        formType: isPackageBooking ? 'video_booking' : 'demo_request',
        sourcePage: window.location.pathname || '/',
        sourceButton: initialService ? `Package/Service (${initialService})` : 'Get a Demo Modal',
        fullName: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        userRole: formData.role,
        propertyType: formData.propertyType,
        propertySize: formData.sqft,
        propertyAddressOrUrl: formData.listingUrl?.trim() || '',
        selectedPackage: initialService || `Estimated $${estimatedPerProperty}/property`,
        selectedServices: formData.selectedServices,
        estimatedPriceUsd: `$${estimatedPerProperty} / property`,
        timeline: formData.timeline,
        projectDetails: formData.notes?.trim() || '',
      });

      setSubmittedResult({
        recordId: response.recordId,
        sheetTarget: response.sheetTarget,
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-3 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-6 bg-[#0B0D10]/92 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-full flex flex-col bg-[#13161C] rounded-2xl sm:rounded-3xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="shrink-0 p-3 sm:p-6 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-white text-xs sm:text-xl font-bold truncate">
                Book Property Media &amp; Custom Demo
              </h3>
              <p className="text-[#9CA3AF] text-[10px] sm:text-xs truncate">
                Flat per-property pricing starting at $200 — 12–15h turnaround.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-[#F3F4F6] hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Body */}
        {submittedResult ? (
          <div className="flex-1 overflow-y-auto em-modal-scroll p-6 sm:p-10 text-center space-y-6 bg-[#0B0D10]">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-extrabold text-white">Request Confirmed</h4>
              <p className="text-[#9CA3AF] text-sm max-w-md mx-auto">
                Thank you, <span className="text-[#D4AF37] font-semibold">{formData.name}</span>. Your project details have been logged under reference{' '}
                <span className="text-white font-mono">{submittedResult.recordId}</span>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#13161C] border border-white/10 text-left max-w-lg mx-auto text-xs space-y-1.5 text-[#F3F4F6]">
              <div className="font-bold text-[#D4AF37] uppercase tracking-wider mb-2">Booking Summary</div>
              <div><span className="text-[#9CA3AF]">Reference ID:</span> <span className="font-mono">{submittedResult.recordId}</span></div>
              <div><span className="text-[#9CA3AF]">Pipeline:</span> {submittedResult.sheetTarget}</div>
              <div><span className="text-[#9CA3AF]">Property Type:</span> {formData.propertyType} ({formData.sqft})</div>
              <div><span className="text-[#9CA3AF]">Services:</span> {formData.selectedServices.join(', ')}</div>
              <div><span className="text-[#9CA3AF]">Per-Property Estimate:</span> <span className="text-[#D4AF37] font-bold tabular-nums">${estimatedPerProperty} / property</span></div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-[#D4AF37] text-[#0B0D10] font-bold text-sm hover:bg-[#E5C158] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto em-modal-scroll p-3.5 sm:p-7 space-y-4 sm:space-y-6">
            {submitError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-[11px] sm:text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Step 1: Contact & Role */}
            <div className="space-y-3 sm:space-y-4">
              <div className="text-[11px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                1. Contact & Role
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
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
                    placeholder="e.g. Sarah Jenkins"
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
                    placeholder="sarah@luxuryrealty.com"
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

                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Phone Number <span className="text-[#D4AF37]">*</span>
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
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-semibold text-[#F3F4F6] mb-1.5">I am a...</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
                  {roles.map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setFormData({ ...formData, role: r })}
                      className={`px-2.5 py-2 sm:px-3 sm:py-2.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-medium text-left transition-all border cursor-pointer leading-tight ${
                        formData.role === r
                          ? 'bg-[#D4AF37] text-[#0B0D10] font-bold border-[#D4AF37]'
                          : 'bg-[#0B0D10] text-[#9CA3AF] border-white/10 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 2: Property Details */}
            <div className="space-y-3 sm:space-y-4 pt-3.5 sm:pt-4 border-t border-white/10">
              <div className="text-[11px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                2. Property Details
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">Property Type</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  >
                    {propertyTypes.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">Property Size</label>
                  <select
                    value={formData.sqft}
                    onChange={(e) => setFormData({ ...formData, sqft: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="Under 3,000 sq ft">Under 3,000 sq ft</option>
                    <option value="3,000 – 6,000 sq ft">3,000 – 6,000 sq ft (+$50)</option>
                    <option value="6,000+ sq ft / Acreage">6,000+ sq ft / Land Parcel (+$100)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Property Address or Listing Link <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.listingUrl}
                    onChange={(e) => {
                      setFormData({ ...formData, listingUrl: e.target.value });
                      if (errors.listingUrl) setErrors({ ...errors, listingUrl: '' });
                    }}
                    placeholder="Address or https://zillow.com/..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border text-white text-xs focus:outline-none ${
                      errors.listingUrl ? 'border-red-500' : 'border-white/10 focus:border-[#D4AF37]'
                    }`}
                  />
                  {errors.listingUrl && (
                    <span className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {errors.listingUrl}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F3F4F6] mb-1">
                    Additional Notes <span className="text-[#9CA3AF] font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Specific rooms, branding, or deadline"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Services */}
            <div className="space-y-2.5 sm:space-y-3 pt-3.5 sm:pt-4 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-[11px] sm:text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                  3. Select Per-Property Media Services
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#9CA3AF]">Select all that apply</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                {availableServices.map((srv) => {
                  const selected = formData.selectedServices.includes(srv);
                  return (
                    <button
                      type="button"
                      key={srv}
                      onClick={() => toggleService(srv)}
                      className={`p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-left text-[11px] sm:text-xs font-medium transition-all border flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white font-semibold'
                          : 'bg-[#0B0D10] border-white/10 text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      <span>{srv}</span>
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                          selected ? 'bg-[#D4AF37] border-[#D4AF37] text-[#0B0D10]' : 'border-white/20'
                        }`}
                      >
                        {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Estimate & Submit */}
            <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#0B0D10] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider block">
                  Estimated Per-Property Rate
                </span>
                <div className="text-xl sm:text-2xl font-extrabold text-white mt-0.5 tabular-nums">
                  ${estimatedPerProperty}{' '}
                  <span className="text-[11px] sm:text-xs font-normal text-[#9CA3AF]">/ property</span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#9CA3AF]">12–15h delivery & full commercial rights.</p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-[#0B0D10] border-t-transparent rounded-full animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Request</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
