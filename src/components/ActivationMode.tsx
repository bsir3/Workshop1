import { useState } from "react";
import { X, Check, ArrowRight } from "lucide-react";
import { Checkbox } from "./ui/checkbox";

interface SelectedSegment {
  id: string;
  name: string;
  count: string;
}

interface ActivationModeProps {
  selectedSegments: SelectedSegment[];
  includeEntireAudience: boolean;
  onToggleEntireAudience: (value: boolean) => void;
  onRemoveSegment: (id: string) => void;
  onBackToLineage: () => void;
}

type ChannelType = "meta" | "google" | "linkedin" | "csv";

interface ChannelConfig {
  enabled: boolean;
  account?: string;
  audienceType?: string;
  syncType?: "one-time" | "daily";
  name?: string;
}

export function ActivationMode({
  selectedSegments,
  includeEntireAudience,
  onToggleEntireAudience,
  onRemoveSegment,
  onBackToLineage,
}: ActivationModeProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(2);
  const [hashEmails, setHashEmails] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isActivating, setIsActivating] = useState(false);
  
  const [channels, setChannels] = useState<Record<ChannelType, ChannelConfig>>({
    meta: { 
      enabled: true, 
      account: "Acme Performance", 
      audienceType: "customer-list", 
      syncType: "daily", 
      name: "Q4 High-Intent Value-First VPs" 
    },
    google: { 
      enabled: true, 
      account: "Acme SEA", 
      audienceType: "customer-match", 
      syncType: "one-time", 
      name: "Q4 Finance VPs in CA" 
    },
    linkedin: { 
      enabled: false, 
      account: "Acme B2B", 
      audienceType: "matched-audience", 
      syncType: "one-time", 
      name: "Q4 Test Cohort" 
    },
    csv: { 
      enabled: false, 
      syncType: "one-time" 
    },
  });

  const toggleChannel = (channel: ChannelType) => {
    setChannels(prev => ({
      ...prev,
      [channel]: { ...prev[channel], enabled: !prev[channel].enabled }
    }));
  };

  const updateChannel = (channel: ChannelType, updates: Partial<ChannelConfig>) => {
    setChannels(prev => ({
      ...prev,
      [channel]: { ...prev[channel], ...updates }
    }));
  };

  const handleStartActivation = () => {
    setIsActivating(true);
    setTimeout(() => {
      setShowSuccess(true);
      setIsActivating(false);
      setTimeout(() => {
        onBackToLineage();
      }, 2000);
    }, 1500);
  };

  const enabledChannels = Object.entries(channels).filter(([_, config]) => config.enabled);
  const totalNodes = selectedSegments.length + (includeEntireAudience ? 1 : 0);

  return (
    <div className="flex h-full overflow-hidden bg-[#FAFAFA]">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 bg-white border border-green-300 rounded-lg shadow-lg p-4 max-w-sm">
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900 mb-1">Activation started</div>
              <div className="text-xs text-gray-600">
                Meta Ads and Google Ads will begin syncing this audience. View status in Destinations.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LEFT SIDEBAR */}
      <div className="w-[300px] bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
        <div className="px-6 pt-6 pb-6 space-y-6">
          {/* Back to Lineage Control */}
          <button
            onClick={onBackToLineage}
            className="flex items-center gap-2 w-full px-3 py-2 -mx-3 text-xs text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors group"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            <span className="group-hover:underline">Back to lineage</span>
          </button>

          {/* A. This Activation Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-[11px] font-medium text-gray-500 mb-3">This activation</div>
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-gray-900 mb-2 leading-tight">
                Q4 – Finance VPs in CA (Email {'>'} 0.95)
              </h4>
              <div className="flex items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-gray-50 text-gray-700 text-[10px] font-medium rounded-full border border-gray-300">
                  Audience
                </div>
                <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-medium rounded-full border border-green-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  Live
                </div>
              </div>
            </div>
            <p className="text-[11px] text-gray-600 mb-3 leading-relaxed">
              You're activating segments from this audience into external channels.
            </p>
            <button 
              onClick={onBackToLineage}
              className="text-xs text-blue-600 hover:text-blue-700 hover:underline"
            >
              View in Workshop
            </button>
          </div>

          {/* B. What Will Be Synced */}
          <div>
            <h4 className="text-xs font-semibold text-gray-900 mb-3">Selection</h4>
            <p className="text-[11px] text-gray-600 mb-3">
              Choose which audience and segments you want to activate.
            </p>
            
            <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
              {/* Include Entire Audience */}
              <div className="flex items-start gap-2 pb-3 border-b border-gray-100">
                <Checkbox 
                  checked={includeEntireAudience}
                  onCheckedChange={(checked) => onToggleEntireAudience(checked as boolean)}
                />
                <div className="flex-1">
                  <label className="text-xs font-medium text-gray-900 cursor-pointer">
                    Include entire audience
                  </label>
                  <div className="text-[11px] text-gray-500 mt-0.5">42,318 people</div>
                </div>
              </div>

              {/* Selected Segments */}
              <div>
                <div className="text-[11px] font-medium text-gray-700 mb-2">Selected segments</div>
                {selectedSegments.length === 0 ? (
                  <div className="text-[11px] text-gray-500 italic">No segments selected</div>
                ) : (
                  <div className="space-y-2">
                    {selectedSegments.map((segment) => (
                      <div key={segment.id} className="flex items-center gap-2 px-2 py-1.5 bg-blue-50 border border-blue-200 rounded-md">
                        <div className="text-[10px] text-blue-700 font-medium">Segment</div>
                        <div className="flex-1 text-xs text-gray-900 truncate">{segment.name}</div>
                        <button
                          onClick={() => onRemoveSegment(segment.id)}
                          className="p-0.5 hover:bg-blue-100 rounded transition-colors"
                        >
                          <X className="w-3 h-3 text-blue-700" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Helper Text */}
              <div className="pt-2 border-t border-gray-100">
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  <span className="font-medium text-gray-700">Tip:</span> Multi-select segments in the canvas to add them here.
                </p>
              </div>
            </div>
          </div>

          {/* C. Legend */}
          <div>
            <h4 className="text-xs font-semibold text-gray-900 mb-3">Legend</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                <span className="text-[10px] text-gray-600">Source</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                <span className="text-[10px] text-gray-600">Audience</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-[10px] text-gray-600">Segment</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-[10px] text-gray-600">Destination</span>
              </div>
            </div>
          </div>

          {/* D. Primary Actions */}
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={handleStartActivation}
              disabled={isActivating}
              className={`w-full px-4 py-2.5 text-sm font-semibold rounded-lg transition-opacity mb-2 ${
                isActivating ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
              }`}
              style={{ background: 'linear-gradient(to right, #2563EB, #4F46E5)', color: 'white' }}
            >
              {isActivating ? "Starting..." : "Activate in channels"}
            </button>

            <button 
              className="w-full text-xs text-gray-600 hover:text-gray-900 hover:underline transition-colors"
            >
              Create new audience from selection
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">
          {/* Stepper */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-green-100 border-2 border-green-500 flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">Select nodes</span>
              </div>
              <div className="w-12 h-0.5 bg-blue-500"></div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-blue-600 border-2 border-blue-600 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">2</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">Choose channels</span>
              </div>
              <div className="w-12 h-0.5 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-500">3</span>
                </div>
                <span className="text-sm text-gray-500">Review & start</span>
              </div>
            </div>
          </div>

          {/* SECTION 1: What do you want to activate? */}
          <div className="mb-8">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-semibold">1</span>
              <h3 className="text-base font-semibold text-gray-900">What do you want to activate?</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4 ml-8">
              Segments and audiences that will be synced to external channels.
            </p>

            <div className="ml-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex flex-wrap gap-2">
                {selectedSegments.map((segment) => (
                  <div key={segment.id} className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-blue-300 rounded-full">
                    <span className="text-xs font-medium text-gray-900">{segment.name}</span>
                    <span className="text-xs text-gray-600">·</span>
                    <span className="text-xs text-gray-600">{segment.count}</span>
                  </div>
                ))}
                {includeEntireAudience && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-400 rounded-full">
                    <span className="text-xs font-medium text-gray-900">Entire audience</span>
                    <span className="text-xs text-gray-600">·</span>
                    <span className="text-xs text-gray-600">42,318 people</span>
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-3">
                To edit, adjust your selection in the left panel.
              </p>
            </div>
          </div>

          {/* SECTION 2: Choose Channels */}
          <div className="mb-8">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">2</span>
              <h3 className="text-base font-semibold text-gray-900">Choose channels</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4 ml-8">
              Select one or more channels and configure how this audience syncs.
            </p>

            <div className="ml-8 grid grid-cols-2 gap-4">
              {/* Meta Ads Channel */}
              <ChannelCard
                logo="M"
                name="Meta Ads"
                status="New"
                isEnabled={channels.meta.enabled}
                onToggle={() => toggleChannel("meta")}
              >
                {channels.meta.enabled && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Ad account</label>
                      <select 
                        value={channels.meta.account}
                        onChange={(e) => updateChannel("meta", { account: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Acme Performance">Acme Performance</option>
                        <option value="Acme Brand">Acme Brand</option>
                        <option value="Acme Retargeting">Acme Retargeting</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Audience type</label>
                      <select 
                        value={channels.meta.audienceType}
                        onChange={(e) => updateChannel("meta", { audienceType: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="customer-list">Customer list</option>
                        <option value="lookalike-seed">Lookalike seed</option>
                        <option value="website-audience">Website audience</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Sync type</label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateChannel("meta", { syncType: "one-time" })}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                            channels.meta.syncType === "one-time"
                              ? "bg-blue-50 border-blue-400 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          One-time export
                        </button>
                        <button
                          onClick={() => updateChannel("meta", { syncType: "daily" })}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                            channels.meta.syncType === "daily"
                              ? "bg-blue-50 border-blue-400 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          Ongoing sync (daily)
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Name in Meta</label>
                      <input
                        type="text"
                        value={channels.meta.name}
                        onChange={(e) => updateChannel("meta", { name: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-[10px] text-gray-500 mt-1">We'll create or update this audience in Meta.</p>
                    </div>
                  </div>
                )}
              </ChannelCard>

              {/* Google Ads Channel */}
              <ChannelCard
                logo="G"
                name="Google Ads"
                status="New"
                isEnabled={channels.google.enabled}
                onToggle={() => toggleChannel("google")}
              >
                {channels.google.enabled && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Google Ads account</label>
                      <select 
                        value={channels.google.account}
                        onChange={(e) => updateChannel("google", { account: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Acme SEA">Acme SEA</option>
                        <option value="Acme Display">Acme Display</option>
                        <option value="Acme Shopping">Acme Shopping</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Audience type</label>
                      <select 
                        value={channels.google.audienceType}
                        onChange={(e) => updateChannel("google", { audienceType: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="customer-match">Customer match</option>
                        <option value="remarketing-list">Remarketing list</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Sync type</label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateChannel("google", { syncType: "one-time" })}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                            channels.google.syncType === "one-time"
                              ? "bg-blue-50 border-blue-400 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          One-time export
                        </button>
                        <button
                          onClick={() => updateChannel("google", { syncType: "daily" })}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                            channels.google.syncType === "daily"
                              ? "bg-blue-50 border-blue-400 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          Ongoing sync (daily)
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Name in Google Ads</label>
                      <input
                        type="text"
                        value={channels.google.name}
                        onChange={(e) => updateChannel("google", { name: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-[10px] text-gray-500 mt-1">We'll create or update this audience in Google Ads.</p>
                    </div>
                  </div>
                )}
              </ChannelCard>

              {/* LinkedIn Ads Channel */}
              <ChannelCard
                logo="in"
                name="LinkedIn Ads"
                status="Active"
                isEnabled={channels.linkedin.enabled}
                onToggle={() => toggleChannel("linkedin")}
              >
                {channels.linkedin.enabled && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">LinkedIn Ads account</label>
                      <select 
                        value={channels.linkedin.account}
                        onChange={(e) => updateChannel("linkedin", { account: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Acme B2B">Acme B2B</option>
                        <option value="Acme Enterprise">Acme Enterprise</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Audience type</label>
                      <select 
                        value={channels.linkedin.audienceType}
                        onChange={(e) => updateChannel("linkedin", { audienceType: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="matched-audience">Matched audience</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Sync type</label>
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateChannel("linkedin", { syncType: "one-time" })}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                            channels.linkedin.syncType === "one-time"
                              ? "bg-blue-50 border-blue-400 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          One-time export
                        </button>
                        <button
                          onClick={() => updateChannel("linkedin", { syncType: "daily" })}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                            channels.linkedin.syncType === "daily"
                              ? "bg-blue-50 border-blue-400 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          Ongoing sync (daily)
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-1.5 block">Name in LinkedIn Ads</label>
                      <input
                        type="text"
                        value={channels.linkedin.name}
                        onChange={(e) => updateChannel("linkedin", { name: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <p className="text-[10px] text-gray-500 mt-1">We'll create or update this audience in LinkedIn Ads.</p>
                    </div>
                  </div>
                )}
              </ChannelCard>

              {/* CSV Export Channel */}
              <ChannelCard
                logo="↓"
                name="CSV / S3 export"
                status="New"
                isEnabled={channels.csv.enabled}
                onToggle={() => toggleChannel("csv")}
              >
                {channels.csv.enabled && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Export type</label>
                      <div className="flex gap-2">
                        <button className="flex-1 px-3 py-2 text-xs font-medium rounded-md border bg-blue-50 border-blue-400 text-blue-700">
                          Download CSV
                        </button>
                        <button className="flex-1 px-3 py-2 text-xs font-medium rounded-md border bg-white border-gray-300 text-gray-700 hover:bg-gray-50">
                          Export to S3
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-700 mb-2 block">Sync type</label>
                      <div className="flex gap-2">
                        <button className="flex-1 px-3 py-2 text-xs font-medium rounded-md border bg-blue-50 border-blue-400 text-blue-700">
                          One-time
                        </button>
                        <button className="flex-1 px-3 py-2 text-xs font-medium rounded-md border bg-white border-gray-300 text-gray-700 hover:bg-gray-50">
                          Daily export
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </ChannelCard>
            </div>

            <div className="ml-8 mt-4">
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                + Add another channel
              </button>
            </div>
          </div>

          {/* SECTION 3: Review & Confirm */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">3</span>
                  <h3 className="text-base font-semibold text-gray-900">Review & start</h3>
                </div>
                <div className="ml-8">
                  <p className="text-sm text-gray-900 mb-1">
                    <span className="font-semibold">{selectedSegments.length} {selectedSegments.length === 1 ? 'segment' : 'segments'}</span>
                    {includeEntireAudience && ' + entire audience'} selected.
                  </p>
                  <p className="text-sm text-gray-600">
                    Syncing to: {enabledChannels.map(([name, config]) => {
                      const channelName = name === 'meta' ? 'Meta Ads' : name === 'google' ? 'Google Ads' : name === 'linkedin' ? 'LinkedIn Ads' : 'CSV export';
                      const syncType = config.syncType === 'daily' ? 'ongoing' : 'one-time';
                      return `${channelName} (${syncType})`;
                    }).join(', ')}.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={onBackToLineage}
                  className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel and go back to Lineage
                </button>
                <button
                  onClick={handleStartActivation}
                  disabled={isActivating}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-lg shadow-sm transition-opacity ${
                    isActivating ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
                  }`}
                  style={{ background: 'linear-gradient(to right, #2563EB, #4F46E5)', color: 'white' }}
                >
                  {isActivating ? "Starting..." : "Start activation"}
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900 hover:underline">
                  Save as activation template
                </button>
              </div>
            </div>

            <div className="ml-8 pt-4 border-t border-gray-200">
              <div className="flex items-start gap-2">
                <Checkbox 
                  checked={hashEmails}
                  onCheckedChange={(checked) => setHashEmails(checked as boolean)}
                />
                <div>
                  <label className="text-sm font-medium text-gray-900 cursor-pointer">
                    Hash email addresses before sending
                  </label>
                  <p className="text-xs text-gray-600 mt-1">
                    Moonbrush will send only the fields required for matching, using recommended privacy practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="fixed bottom-0 left-[300px] right-0 border-t border-gray-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="text-xs text-gray-600">
          {isActivating ? (
            <span className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              Starting activation...
            </span>
          ) : (
            "Activation changes are not yet saved."
          )}
        </div>
      </div>
    </div>
  );
}

function ChannelCard({
  logo,
  name,
  status,
  isEnabled,
  onToggle,
  children,
}: {
  logo: string;
  name: string;
  status: "New" | "Active" | "Paused";
  isEnabled: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}) {
  const statusColors = {
    New: "bg-blue-50 text-blue-700 border-blue-200",
    Active: "bg-green-50 text-green-700 border-green-200",
    Paused: "bg-gray-100 text-gray-600 border-gray-300",
  };

  return (
    <div className={`bg-white border rounded-lg transition-all ${
      isEnabled ? "border-blue-300 shadow-sm" : "border-gray-200"
    }`}>
      <div className="p-4 flex items-center gap-3 border-b border-gray-100">
        <Checkbox checked={isEnabled} onCheckedChange={onToggle} />
        <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
          {logo}
        </div>
        <div className="flex-1">
          <div className="text-sm font-semibold text-gray-900">{name}</div>
        </div>
        <div className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusColors[status]}`}>
          {status}
        </div>
      </div>
      {isEnabled && children && (
        <div className="p-4">
          {children}
        </div>
      )}
    </div>
  );
}