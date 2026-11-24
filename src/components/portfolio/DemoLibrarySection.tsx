import React, { useState } from 'react';
import { DEMO_WORKFLOW_LIBRARY, DemoWorkflowItem } from '../../data/portfolioData';
import { Layers, Play, Sparkles, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';

interface DemoLibrarySectionProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const DemoLibrarySection: React.FC<DemoLibrarySectionProps> = ({ onRequestDemo }) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<DemoWorkflowItem>(DEMO_WORKFLOW_LIBRARY[0]);

  return (
    <section id="demos" className="py-24 bg-[#0F1115] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161920] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>DEMO LIBRARY & WORKFLOW PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
            See How Raw Photos Become Market-Ready Media
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Select a service workflow below to inspect the original input, AI process, and final polished deliverable formats.
          </p>
        </div>

        {/* Workflow Grid + Inspector Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 8 Workflow Selector Buttons (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block px-1">
              SELECT DEMO WORKFLOW:
            </span>

            <div className="space-y-2">
              {DEMO_WORKFLOW_LIBRARY.map((item) => {
                const isSelected = selectedWorkflow.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedWorkflow(item)}
                    className={`w-full p-4 rounded-2xl text-left transition-all duration-200 border cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#161920] border-[#D4AF37] text-white shadow-xl shadow-[#D4AF37]/10'
                        : 'bg-[#0B0D10] border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider block">
                        {item.category}
                      </span>
                      <h4 className="text-sm font-bold text-white font-serif mt-0.5">
                        {item.title}
                      </h4>
                    </div>
                    <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${isSelected ? 'translate-x-1 text-[#D4AF37]' : 'text-gray-600'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Workflow Detail & Input -> Output Pipeline (7 cols) */}
          <div className="lg:col-span-7 bg-[#161920] rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-2xl space-y-6">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="px-2.5 py-1 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase">
                  {selectedWorkflow.category}
                </span>
                <h3 className="text-2xl font-bold text-white font-serif mt-2">
                  {selectedWorkflow.title}
                </h3>
              </div>

              <div className="text-xs text-gray-400">
                Format: <strong className="text-white">{selectedWorkflow.format}</strong>
              </div>
            </div>

            {/* Thumbnail / Video */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10">
              <img
                src={selectedWorkflow.thumbnail}
                alt={selectedWorkflow.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 text-[#D4AF37] text-[10px] font-bold uppercase border border-[#D4AF37]/30">
                Demo Process
              </div>
            </div>

            {/* Input -> Transformation -> Output Pipeline Breakdown */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                PRODUCTION PIPELINE STEPS:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {/* Step 1: Input */}
                <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/10 space-y-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">01. ORIGINAL INPUT</span>
                  <p className="text-gray-200 font-semibold">{selectedWorkflow.originalInput}</p>
                </div>

                {/* Step 2: AI Process */}
                <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/30 space-y-1">
                  <span className="text-[10px] font-bold text-[#D4AF37] uppercase">02. AI + CREATIVE SYNTHESIS</span>
                  <p className="text-gray-200 font-semibold">{selectedWorkflow.aiProcess}</p>
                </div>

                {/* Step 3: Output */}
                <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/10 space-y-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">03. FINAL DELIVERABLE</span>
                  <p className="text-gray-200 font-semibold">{selectedWorkflow.finalOutput}</p>
                </div>
              </div>
            </div>

            {/* Potential Use Cases */}
            <div className="space-y-2 border-t border-white/10 pt-4">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                Potential Marketing Use Cases:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedWorkflow.potentialUseCases.map((uc, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-[#0B0D10] border border-white/10 text-gray-300 text-xs font-semibold">
                    {uc}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2 border-t border-white/10 flex justify-end">
              <button
                onClick={() => onRequestDemo(selectedWorkflow.serviceName)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E6C687] to-[#B89225] text-black font-extrabold text-xs hover:brightness-110 transition shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Request Similar Demo for Your Property</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
