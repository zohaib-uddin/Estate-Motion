import React, { useState, useEffect } from 'react';
import { X, Sparkles, CheckCircle2, ArrowRight, Building, FileText, Send } from 'lucide-react';
import { DemoRequestState } from '../types';

interface PackageEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const PackageEstimatorModal: React.FC<PackageEstimatorModalProps> = ({
  isOpen,
  onClose,
  initialService
}) => {
  const [formData, setFormData] = useState<DemoRequestState>({
    name: '',
    email: '',
    phone: '',
    role: 'Real Estate Agent',
    propertyType: 'Single Family Home',
    propertyAddress: '',
    listingUrl: '',
    sqft: '2,000 – 4,000 sq ft',
    selectedServices: ['4K AI Walkthrough Video', 'Virtual Staging (3 rooms)'],
    timeline: 'Standard (24–48 Hours)',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({
        ...prev,
        selectedServices: prev.selectedServices.includes(initialService)
          ? prev.selectedServices
          : [...prev.selectedServices, initialService]
      }));
    }
  }, [initialService]);

  if (!isOpen) return null;

  const roles = [
    'Real Estate Agent',
    'Realtor / Broker',
    'Property Owner',
    'Airbnb / Short-Term Host',
    'Property Manager',
    'Land Seller / Developer'
  ];

  const propertyTypes = [
    'Single Family Home',
    'Luxury Estate ($1M+)',
    'Airbnb / Short-Term Rental',
    'Land & Acreage',
    'Condo / Penthouse',
    'Commercial Property'
  ];

  const availableServices = [
    '4K AI Walkthrough Video',
    'Virtual Staging (3 rooms)',
    'Cinematic Property Film',
    'Drone Aerial & Land Boundary',
    'Day-to-Dusk Twilight Conversion',
    '3D Floor Plan Model',
    'Social Media Reels (Vertical 9:16)',
    'Airbnb Listing Media Kit'
  ];

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(service)
        ? prev.selectedServices.filter(s => s !== service)
        : [...prev.selectedServices, service]
    }));
  };

  const calculateEstimate = () => {
    let base = 399;
    if (formData.sqft === '4,000 – 8,000 sq ft') base += 200;
    if (formData.sqft === '8,000+ sq ft / Acreage') base += 400;

    const count = formData.selectedServices.length;
    let serviceAddon = count * 150;
    if (count >= 4) serviceAddon *= 0.8; // discount

    const totalMin = Math.round((base + serviceAddon) / 10) * 10;
    const totalMax = totalMin + 250;

    return { min: totalMin, max: totalMax };
  };

  const estimate = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-[#161920] rounded-3xl border border-white/15 overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="p-6 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[#FFFFFF] text-lg sm:text-xl font-bold">
                Get a Property Demo & Custom Estimate
              </h3>
              <p className="text-gray-400 text-xs">
                Tell us about your property to receive a tailored visual demo & project quote.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {submitted ? (
          <div className="p-10 text-center space-y-6 bg-[#0F1115]">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto shadow-xl shadow-[#D4AF37]/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-extrabold text-white">Demo Request Received!</h4>
              <p className="text-gray-300 text-sm max-w-md mx-auto">
                Thank you, <span className="text-[#D4AF37] font-semibold">{formData.name || 'Valued Client'}</span>. An EstateMotion visual media producer is reviewing your property details and will reach out with a sample walkthrough preview.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#161920] border border-white/10 text-left max-w-lg mx-auto text-xs space-y-1.5 text-gray-300">
              <div className="font-bold text-[#D4AF37] uppercase tracking-wider mb-2">Request Summary</div>
              <div>• <span className="font-semibold text-white">Role:</span> {formData.role}</div>
              <div>• <span className="font-semibold text-white">Property Type:</span> {formData.propertyType} ({formData.sqft})</div>
              <div>• <span className="font-semibold text-white">Selected Media:</span> {formData.selectedServices.join(', ')}</div>
              <div>• <span className="font-semibold text-white">Estimated Package Range:</span> ${estimate.min} – ${estimate.max}</div>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-[#D4AF37] text-black font-bold text-sm hover:bg-[#E5C158] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* Step 1: Your Role & Contact */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                1. Contact & Role
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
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
                    placeholder="sarah@luxuryrealty.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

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
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">I am a...</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {roles.map(r => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setFormData({ ...formData, role: r })}
                      className={`px-3 py-2 rounded-xl text-xs font-medium text-left transition-all border cursor-pointer ${
                        formData.role === r
                          ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                          : 'bg-[#0B0D10] text-gray-300 border-white/10 hover:border-white/20'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 2: Property Specifications */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                2. Property Details
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Property Type</label>
                  <select
                    value={formData.propertyType}
                    onChange={e => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  >
                    {propertyTypes.map(pt => (
                      <option key={pt} value={pt}>{pt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Property Size / Sq Ft</label>
                  <select
                    value={formData.sqft}
                    onChange={e => setFormData({ ...formData, sqft: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="Under 2,000 sq ft">Under 2,000 sq ft</option>
                    <option value="2,000 – 4,000 sq ft">2,000 – 4,000 sq ft</option>
                    <option value="4,000 – 8,000 sq ft">4,000 – 8,000 sq ft</option>
                    <option value="8,000+ sq ft / Acreage">8,000+ sq ft / Land Parcel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Property Address or Listing / Zillow Link (Optional)</label>
                <input
                  type="text"
                  value={formData.listingUrl}
                  onChange={e => setFormData({ ...formData, listingUrl: e.target.value })}
                  placeholder="e.g. 1042 Ocean Drive, Malibu, CA or Zillow URL"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0D10] border border-white/10 text-white text-xs focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            {/* Step 3: Desired Visual Media Services */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                  3. Select Visual Services Needed
                </span>
                <span className="text-[11px] text-gray-400">Select all that apply</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {availableServices.map(srv => {
                  const selected = formData.selectedServices.includes(srv);
                  return (
                    <button
                      type="button"
                      key={srv}
                      onClick={() => toggleService(srv)}
                      className={`p-3 rounded-xl text-left text-xs font-medium transition-all border flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white font-semibold'
                          : 'bg-[#0B0D10] border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      <span>{srv}</span>
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${selected ? 'bg-[#D4AF37] border-[#D4AF37] text-black' : 'border-white/20'}`}>
                        {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Realtime Estimate Summary Bar */}
            <div className="p-4 rounded-2xl bg-[#0B0D10] border border-[#D4AF37]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider block">
                  Estimated Agency Package Range
                </span>
                <div className="text-2xl font-extrabold text-white mt-0.5">
                  ${estimate.min} – ${estimate.max}
                </div>
                <p className="text-[11px] text-gray-400">Includes 24–48h delivery & full commercial usage rights.</p>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-black font-extrabold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5 fill-black" />
                <span>Submit Demo Request</span>
              </button>
            </div>

            <p className="text-[10px] text-gray-500 text-center">
              No credit card required. EstateMotion will prepare an initial visual demo preview & custom estimate for your review.
            </p>

          </form>
        )}

      </div>
    </div>
  );
};
