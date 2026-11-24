import React, { useState } from 'react';
import { PROPERTY_TYPES_DATA } from '../data/mockData';
import { PropertyTypeItem } from '../types';
import { Home, Crown, Sparkles, MapPin, Building, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';

interface PropertyTypesSectionProps {
  onRequestDemoWithContext: (propertyTypeTitle: string) => void;
}

export const PropertyTypesSection: React.FC<PropertyTypesSectionProps> = ({ onRequestDemoWithContext }) => {
  const [activeTypeId, setActiveTypeId] = useState<string>(PROPERTY_TYPES_DATA[0].id);

  const activeType = PROPERTY_TYPES_DATA.find((item) => item.id === activeTypeId) || PROPERTY_TYPES_DATA[0];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown':
        return <Crown className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5" />;
      case 'Building':
        return <Building className="w-5 h-5" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      default:
        return <Home className="w-5 h-5" />;
    }
  };

  return (
    <section className="py-24 bg-slate-900 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Home className="w-3.5 h-3.5" />
            <span>Tailored Solutions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Built for Different Types of Properties
          </h2>
          <p className="text-slate-400 text-lg">
            Every property category has unique marketing demands. EstateMotion builds visual media kits specifically tailored to your property class and audience.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {PROPERTY_TYPES_DATA.map((typeItem) => {
            const isActive = typeItem.id === activeTypeId;
            return (
              <button
                key={typeItem.id}
                onClick={() => setActiveTypeId(typeItem.id)}
                className={`p-4 rounded-xl border text-left transition flex flex-col gap-3 cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/10 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <div className={`p-2.5 rounded-lg w-fit ${isActive ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'}`}>
                  {getIcon(typeItem.iconName)}
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider line-clamp-1">{typeItem.title.split('&')[0]}</h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Property Card Highlight */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          
          {/* Image Side */}
          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[460px]">
            <img
              src={activeType.image}
              alt={activeType.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950" />
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-amber-300 text-xs font-semibold flex items-center gap-2">
              {getIcon(activeType.iconName)}
              <span>{activeType.title}</span>
            </div>
          </div>

          {/* Details Side */}
          <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest block">
                {activeType.subtitle}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {activeType.title}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {activeType.description}
              </p>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Recommended Deliverables for this Property
                </h4>
                <ul className="space-y-2">
                  {activeType.recommendedDeliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onRequestDemoWithContext(activeType.title)}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 transition flex items-center gap-2 cursor-pointer text-sm"
              >
                <span>Request {activeType.title.split(' ')[0]} Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
