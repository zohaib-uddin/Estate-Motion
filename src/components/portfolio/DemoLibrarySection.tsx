import React, { useState } from 'react';
import { DEMO_WORKFLOW_LIBRARY, DemoWorkflowItem } from '../../data/portfolioData';
import { getCachedVideoUrl } from '../../utils/videoCache';
import { Layers, Sparkles, ChevronRight, X } from 'lucide-react';
import { CinematicVideoPlayer } from '../CinematicVideoPlayer';
import { LOCAL_ASSETS } from '../../data/assets';

interface DemoLibrarySectionProps {
  onRequestDemo: (serviceName?: string) => void;
}

export const DemoLibrarySection: React.FC<DemoLibrarySectionProps> = ({ onRequestDemo }) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<DemoWorkflowItem>(
    DEMO_WORKFLOW_LIBRARY[0]
  );
  const [userStartedWorkflow, setUserStartedWorkflow] = useState(false);
  const [theaterOpen, setTheaterOpen] = useState(false);

  const resolvedVideoUrl = getCachedVideoUrl(
    selectedWorkflow.id,
    selectedWorkflow.videoUrl,
    false
  );

  return (
    <section
      id="demos"
      onContextMenu={(e) => e.preventDefault()}
      className="py-16 sm:py-20 bg-[#0B0D10]/74 border-t border-white/10 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161C] border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Production Workflows</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            How Raw Assets Become Market-Ready Video
          </h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base">
            Select a workflow to preview the live motion output and transformation steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-bold text-[#9CA3AF] uppercase tracking-wider block px-1">
              Select Workflow
            </span>
            <div className="flex lg:flex-col gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {DEMO_WORKFLOW_LIBRARY.map((item) => {
                const isSelected = selectedWorkflow.id === item.id;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => {
                      setUserStartedWorkflow(true);
                      setSelectedWorkflow(item);
                    }}
                    className={`shrink-0 w-[240px] sm:w-[270px] lg:w-full p-3.5 sm:p-4 rounded-2xl text-left transition-all border cursor-pointer flex items-center justify-between gap-3 sm:gap-4 ${
                      isSelected
                        ? 'bg-[#13161C] border-[#D4AF37] text-white'
                        : 'bg-[#13161C]/50 border-white/10 text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider block truncate">
                        {item.category}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-white mt-0.5 line-clamp-1">
                        {item.title}
                      </h4>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'translate-x-1 text-[#D4AF37]' : 'text-white/30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 bg-[#13161C] rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10 shadow-2xl space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-bold text-[#D4AF37] uppercase">
                  {selectedWorkflow.category}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold text-white mt-1">
                  {selectedWorkflow.title}
                </h3>
              </div>
              <div className="text-xs text-[#9CA3AF]">
                Format: <strong className="text-white">{selectedWorkflow.format}</strong>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D10]">
              <CinematicVideoPlayer
                title={selectedWorkflow.title}
                poster={selectedWorkflow.thumbnail}
                videoUrl={resolvedVideoUrl}
                slides={[
                  selectedWorkflow.thumbnail,
                  LOCAL_ASSETS.luxuryVillaTwilight,
                  LOCAL_ASSETS.modernLivingStaged,
                ]}
                autoPlay={userStartedWorkflow}
                initialMuted={false}
                onExpandClick={() => setTheaterOpen(true)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/10 space-y-1">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">01. Input</span>
                <p className="text-white font-semibold">{selectedWorkflow.originalInput}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-[#D4AF37]/30 space-y-1">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase">
                  02. AI Synthesis
                </span>
                <p className="text-white font-semibold">{selectedWorkflow.aiProcess}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/10 space-y-1">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">
                  03. Deliverable
                </span>
                <p className="text-white font-semibold">{selectedWorkflow.finalOutput}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => onRequestDemo(selectedWorkflow.serviceName)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0D10] font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Request Similar Package</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Theater Modal — Strictly Below Navbar & Above Footer */}
      {theaterOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 backdrop-blur-md flex items-center justify-center px-3 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-6"
          onClick={() => setTheaterOpen(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="max-w-4xl w-full max-h-full flex flex-col bg-[#13161C] rounded-2xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 px-4 sm:px-5 py-3 bg-[#0B0D10] border-b border-white/10 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-white truncate">
                {selectedWorkflow.title}
              </span>
              <button
                type="button"
                onClick={() => setTheaterOpen(false)}
                className="p-1.5 sm:p-2 rounded-lg bg-white/10 text-gray-200 hover:bg-[#D4AF37] hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close workflow modal"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto em-modal-scroll p-2 sm:p-4 bg-[#0B0D10]">
              <CinematicVideoPlayer
                title={selectedWorkflow.title}
                poster={selectedWorkflow.thumbnail}
                videoUrl={resolvedVideoUrl}
                slides={[
                  selectedWorkflow.thumbnail,
                  LOCAL_ASSETS.luxuryVillaTwilight,
                  LOCAL_ASSETS.modernLivingStaged,
                ]}
                autoPlay
                initialMuted={false}
                isExpandedModal
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
