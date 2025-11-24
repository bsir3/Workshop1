import { useState } from "react";
import { ZoomIn, ZoomOut, ArrowRight, X } from "lucide-react";
import { Checkbox } from "./ui/checkbox";

type NodeType = "source" | "audience" | "segment" | "destination";

interface NodeData {
  id: string;
  type: NodeType;
  name: string;
  peopleCount?: string;
  percentOfAudience?: string;
  owner?: string;
  createdOn?: string;
  status?: string;
  rule?: string;
  connectedDestinations?: string;
  connectedSegments?: string;
  receivingCount?: string;
  syncType?: string;
}

interface AudienceLineageViewProps {
  onActivateInChannels: () => void;
}

export function AudienceLineageView({ onActivateInChannels }: AudienceLineageViewProps) {
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<Set<string>>(new Set(["segment-1", "segment-2"]));
  const [includeEntireAudience, setIncludeEntireAudience] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);

  const toggleCheckbox = (nodeId: string) => {
    const newSet = new Set(selectedCheckboxes);
    if (newSet.has(nodeId)) {
      newSet.delete(nodeId);
    } else {
      newSet.add(nodeId);
    }
    setSelectedCheckboxes(newSet);
  };

  const removeFromSelection = (nodeId: string) => {
    const newSet = new Set(selectedCheckboxes);
    newSet.delete(nodeId);
    setSelectedCheckboxes(newSet);
  };

  const handleNodeClick = (node: NodeData) => {
    setSelectedNode(node);
  };

  // Mock selected segments data
  const allSegments = [
    { id: "segment-1", name: "Q4 High-Intent Value-First VPs", count: "~13,100 people" },
    { id: "segment-2", name: "Q4 Test Cohort", count: "~8,400 people" },
    { id: "segment-3", name: "Silent but loyal buyers", count: "~5,600 people" },
  ];

  const selectedSegments = allSegments.filter(s => selectedCheckboxes.has(s.id));
  const selectedCount = selectedCheckboxes.size;
  const hasSelection = selectedCount > 0 || includeEntireAudience;

  return (
    <div className="flex h-full overflow-hidden bg-[#FAFAFA]">
      {/* LEFT SIDEBAR */}
      <div className="w-[300px] bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* A. This Audience Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="text-[11px] font-medium text-gray-500 mb-3">This audience</div>
            <div className="flex items-start gap-2 mb-3">
              <div className="flex-1">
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
            </div>
            <div className="space-y-1.5 mb-3">
              <div className="text-sm font-semibold text-gray-900">42,318 people</div>
              <div className="text-xs text-gray-600">From 3 sources</div>
              <div className="text-xs text-gray-600">2 active destinations</div>
            </div>
            <p className="text-[11px] text-gray-500 mb-3 leading-relaxed">
              Behavioral lineage for this audience.
            </p>
            <button className="w-full px-3 py-2 text-xs font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
              View in Workshop
            </button>
          </div>

          {/* C. Selection Module - increased top spacing to 24px */}
          <div className="pt-2">
            <h4 className="text-xs font-semibold text-gray-900 mb-2">Selection</h4>
            <p className="text-[11px] text-gray-600 mb-3">
              Choose which audience and segments you want to activate.
            </p>
            
            <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
              {/* Include Entire Audience Checkbox */}
              <div className="flex items-start gap-2 pb-3 border-b border-gray-100">
                <Checkbox 
                  checked={includeEntireAudience}
                  onCheckedChange={(checked) => setIncludeEntireAudience(checked as boolean)}
                />
                <div className="flex-1">
                  <label className="text-xs font-medium text-gray-900 cursor-pointer">
                    Include entire audience
                  </label>
                  <div className="text-[11px] text-gray-500 mt-0.5">42,318 people</div>
                </div>
              </div>

              {/* Selected Segments Chips */}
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
                          onClick={() => removeFromSelection(segment.id)}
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

          {/* D. Legend */}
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

          {/* E. Primary Actions */}
          <div className="pt-4 border-t border-gray-200">
            <button
              disabled={!hasSelection}
              onClick={onActivateInChannels}
              className={`w-full px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors mb-2 ${
                hasSelection
                  ? "text-white shadow-sm hover:opacity-90"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
              style={hasSelection ? { background: 'linear-gradient(to right, #2563EB, #4F46E5)' } : {}}
            >
              Activate in channels
            </button>
            
            {hasSelection && (
              <div className="text-[11px] text-gray-600 mb-2 text-center">
                Selected nodes: {selectedCount} {selectedCount === 1 ? "segment" : "segments"}
                {includeEntireAudience && " + entire audience"}
              </div>
            )}
            
            {!hasSelection && (
              <div className="text-[11px] text-gray-500 mb-2 text-center">
                No nodes selected
              </div>
            )}

            <button 
              disabled={!hasSelection}
              className={`w-full text-xs transition-colors ${
                hasSelection 
                  ? "text-gray-600 hover:text-gray-900 hover:underline" 
                  : "text-gray-400 cursor-not-allowed"
              }`}
            >
              Create new audience from selection
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CANVAS */}
      <div className="flex-1 relative overflow-auto flex flex-col">
        {/* Canvas Area */}
        <div 
          className="flex-1 relative px-12 py-8"
          style={{
            backgroundImage: 'radial-gradient(circle, #E5E7EB 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        >
          {/* Four-Column Layout */}
          <div className="grid grid-cols-4 gap-8 max-w-[1400px] mx-auto">
            {/* COLUMN 1: SOURCES */}
            <div>
              <div className="flex items-center gap-1.5 mb-4 pb-2">
                <h4 className="text-xs font-semibold text-gray-700">Sources</h4>
                <ArrowRight className="w-3 h-3 text-gray-400" />
              </div>
              <div className="space-y-3">
                <NodeCard
                  id="source-1"
                  type="source"
                  title="Upload: Q4 Finance VP list"
                  subtitle="42,318 people"
                  footer="Owner: Brendan · Created: Oct 2"
                  isSelected={selectedNode?.id === "source-1"}
                  onClick={() => handleNodeClick({
                    id: "source-1",
                    type: "source",
                    name: "Upload: Q4 Finance VP list.csv",
                    peopleCount: "42,318 people",
                    percentOfAudience: "100%",
                    owner: "Brendan",
                    createdOn: "2025-10-02",
                    status: "Complete",
                  })}
                />
                <NodeCard
                  id="source-2"
                  type="source"
                  title="People search: Finance VPs"
                  subtitle="18,400 people"
                  footer="Owner: Brendan · Created: Oct 15"
                  isSelected={selectedNode?.id === "source-2"}
                  onClick={() => handleNodeClick({
                    id: "source-2",
                    type: "source",
                    name: "People search: Finance VPs",
                    peopleCount: "18,400 people",
                    percentOfAudience: "43%",
                    owner: "Brendan",
                    createdOn: "2025-10-15",
                    status: "Complete",
                  })}
                />
                <NodeCard
                  id="source-3"
                  type="source"
                  title="Intent search: Market Pulse"
                  subtitle="10,200 matched people"
                  footer="Owner: Brendan · Created: Oct 20"
                  isSelected={selectedNode?.id === "source-3"}
                  onClick={() => handleNodeClick({
                    id: "source-3",
                    type: "source",
                    name: "Intent search: Market Pulse",
                    peopleCount: "10,200 people",
                    percentOfAudience: "24%",
                    owner: "Brendan",
                    createdOn: "2025-10-20",
                    status: "Complete",
                  })}
                />
              </div>
            </div>

            {/* COLUMN 2: AUDIENCE */}
            <div>
              <div className="flex items-center gap-1.5 mb-4 pb-2">
                <h4 className="text-xs font-semibold text-gray-700">Audience</h4>
                <ArrowRight className="w-3 h-3 text-gray-400" />
              </div>
              <div className="pt-8">
                <AudienceCard
                  isSelected={selectedNode?.id === "audience"}
                  onClick={() => handleNodeClick({
                    id: "audience",
                    type: "audience",
                    name: "Q4 – Finance VPs in CA (Email > 0.95)",
                    peopleCount: "42,318 people",
                    status: "Current scope after filters",
                  })}
                />
              </div>
            </div>

            {/* COLUMN 3: SEGMENTS */}
            <div>
              <div className="flex items-center gap-1.5 mb-4 pb-2">
                <h4 className="text-xs font-semibold text-gray-700">Segments</h4>
                <ArrowRight className="w-3 h-3 text-gray-400" />
              </div>
              <div className="space-y-3">
                <SegmentCard
                  id="segment-1"
                  name="Q4 High-Intent Value-First VPs"
                  rule="EMAIL_ENGAGEMENT_SCORE ≥ 0.8 · VALUE_SEEKER_SCORE ≥ 0.7"
                  count="~13,100 people (31%)"
                  status="live"
                  isSelected={selectedNode?.id === "segment-1"}
                  isChecked={selectedCheckboxes.has("segment-1")}
                  onCheckboxChange={() => toggleCheckbox("segment-1")}
                  onClick={() => handleNodeClick({
                    id: "segment-1",
                    type: "segment",
                    name: "Q4 High-Intent Value-First VPs",
                    peopleCount: "~13,100 people",
                    percentOfAudience: "31%",
                    status: "Live",
                    rule: "EMAIL_ENGAGEMENT_SCORE ≥ 0.8 · VALUE_SEEKER_SCORE ≥ 0.7",
                    connectedDestinations: "Meta Ads, LinkedIn Ads",
                  })}
                />
                <SegmentCard
                  id="segment-2"
                  name="Q4 Test Cohort"
                  rule="DEAL_HUNTING_SCORE ≥ 0.75 · IMPULSE_BUY_SCORE ≥ 0.6"
                  count="~8,400 people (20%)"
                  status="live"
                  isSelected={selectedNode?.id === "segment-2"}
                  isChecked={selectedCheckboxes.has("segment-2")}
                  onCheckboxChange={() => toggleCheckbox("segment-2")}
                  onClick={() => handleNodeClick({
                    id: "segment-2",
                    type: "segment",
                    name: "Q4 Test Cohort",
                    peopleCount: "~8,400 people",
                    percentOfAudience: "20%",
                    status: "Live",
                    rule: "DEAL_HUNTING_SCORE ≥ 0.75 · IMPULSE_BUY_SCORE ≥ 0.6",
                    connectedDestinations: "Meta Ads",
                  })}
                />
                <SegmentCard
                  id="segment-3"
                  name="Silent but loyal buyers"
                  rule="EMAIL_ENGAGEMENT_SCORE ≥ 0.3 · BRAND_LOYALTY_SCORE ≥ 0.8"
                  count="~5,600 people (13%)"
                  status="draft"
                  isSelected={selectedNode?.id === "segment-3"}
                  isChecked={selectedCheckboxes.has("segment-3")}
                  onCheckboxChange={() => toggleCheckbox("segment-3")}
                  onClick={() => handleNodeClick({
                    id: "segment-3",
                    type: "segment",
                    name: "Silent but loyal buyers",
                    peopleCount: "~5,600 people",
                    percentOfAudience: "13%",
                    status: "Draft",
                    rule: "EMAIL_ENGAGEMENT_SCORE ≥ 0.3 · BRAND_LOYALTY_SCORE ≥ 0.8",
                    connectedDestinations: "None",
                  })}
                />
              </div>
            </div>

            {/* COLUMN 4: DESTINATIONS */}
            <div>
              <div className="flex items-center gap-1.5 mb-4 pb-2">
                <h4 className="text-xs font-semibold text-gray-700">Destinations</h4>
              </div>
              <div className="space-y-3">
                <DestinationCard
                  id="destination-1"
                  platform="Meta Ads"
                  syncType="Sync daily"
                  status="Active"
                  stat="Receiving 2 segments"
                  isSelected={selectedNode?.id === "destination-1"}
                  onClick={() => handleNodeClick({
                    id: "destination-1",
                    type: "destination",
                    name: "Meta Ads",
                    receivingCount: "Receiving 2 segments",
                    status: "Active",
                    syncType: "Ongoing daily",
                    connectedSegments: "Q4 High-Intent Value-First VPs, Q4 Test Cohort",
                  })}
                />
                <DestinationCard
                  id="destination-2"
                  platform="LinkedIn Ads"
                  syncType="One-time export (Nov 10)"
                  status="Active"
                  stat="Receiving 1 segment"
                  isSelected={selectedNode?.id === "destination-2"}
                  onClick={() => handleNodeClick({
                    id: "destination-2",
                    type: "destination",
                    name: "LinkedIn Ads",
                    receivingCount: "Receiving 1 segment",
                    status: "Active",
                    syncType: "One-time export",
                    connectedSegments: "Q4 High-Intent Value-First VPs",
                  })}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="border-t border-gray-200 bg-white px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-700">Selected nodes</span>
            <div className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200">
              {selectedCount} {selectedCount === 1 ? "segment" : "segments"}
            </div>
          </div>
          
          {/* Zoom Controls */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm flex items-center gap-2 px-3 py-2">
            <button
              onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <ZoomOut className="w-4 h-4 text-gray-600" />
            </button>
            <span className="text-xs font-medium text-gray-700 min-w-[40px] text-center">
              {zoomLevel}%
            </span>
            <button
              onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <ZoomIn className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Node Card Components

function NodeCard({ 
  id,
  type,
  title, 
  subtitle, 
  footer,
  isSelected,
  onClick,
}: { 
  id: string;
  type: NodeType;
  title: string; 
  subtitle: string; 
  footer: string;
  isSelected: boolean;
  onClick: () => void;
}) {
  const borderColors = {
    source: "border-l-gray-300",
    audience: "border-l-gray-400",
    segment: "border-l-blue-500",
    destination: "border-l-green-500",
  };

  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-lg p-4 shadow-sm transition-all cursor-pointer border border-gray-200 border-l-4 ${borderColors[type]} ${
        isSelected 
          ? "ring-2 ring-blue-500 shadow-md" 
          : "hover:shadow-md"
      }`}
    >
      <div className="text-sm font-semibold text-gray-900 mb-1 leading-tight">{title}</div>
      <div className="text-xs text-gray-600 mb-2">{subtitle}</div>
      <div className="text-[10px] text-gray-500">{footer}</div>
    </div>
  );
}

function AudienceCard({
  isSelected,
  onClick,
}: {
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-lg p-4 shadow-md transition-all cursor-pointer border border-gray-200 border-l-4 border-l-gray-400 ${
        isSelected 
          ? "ring-2 ring-blue-500 shadow-lg" 
          : "hover:shadow-lg"
      }`}
    >
      <h3 className="text-sm font-semibold text-gray-900 mb-2 leading-tight">
        Q4 – Finance VPs in CA (Email {'>'} 0.95)
      </h3>
      <p className="text-[11px] text-gray-500 mb-1">Current scope after filters</p>
      <div className="text-base font-bold text-gray-900 mb-1">42,318 people</div>
      <div className="text-xs text-gray-600">From 3 sources · 2 segment filters applied</div>
    </div>
  );
}

function SegmentCard({
  id,
  name,
  rule,
  count,
  status,
  isSelected,
  isChecked,
  onCheckboxChange,
  onClick,
}: {
  id: string;
  name: string;
  rule: string;
  count: string;
  status: "live" | "draft";
  isSelected: boolean;
  isChecked: boolean;
  onCheckboxChange: () => void;
  onClick: () => void;
}) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-lg p-4 shadow-sm transition-all cursor-pointer relative border border-gray-200 border-l-4 border-l-blue-500 ${
        isChecked || isSelected
          ? "ring-2 ring-blue-500 shadow-md" 
          : "hover:shadow-md"
      }`}
    >
      {/* Checkbox in top-right corner */}
      <div 
        className="absolute top-3 right-3 z-10"
        onClick={(e) => {
          e.stopPropagation();
          onCheckboxChange();
        }}
      >
        <Checkbox checked={isChecked} />
      </div>
      
      <div className="flex items-center gap-2 mb-2">
        {status === "draft" && (
          <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[9px] rounded border border-gray-200">
            Draft
          </span>
        )}
      </div>
      
      <h4 className="text-sm font-semibold text-gray-900 mb-2 pr-6 leading-tight">{name}</h4>
      <p className="text-[10px] text-gray-500 mb-2 leading-relaxed truncate">
        {rule}
      </p>
      <div className="text-xs text-gray-700 font-medium">{count}</div>
    </div>
  );
}

function DestinationCard({
  id,
  platform,
  syncType,
  status,
  stat,
  isSelected,
  onClick,
}: {
  id: string;
  platform: string;
  syncType: string;
  status: string;
  stat: string;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-lg p-4 shadow-sm transition-all cursor-pointer border border-gray-200 border-l-4 border-l-green-500 ${
        isSelected 
          ? "ring-2 ring-blue-500 shadow-md" 
          : "hover:shadow-md"
      }`}
    >
      <div className="text-sm font-semibold text-gray-900 mb-1">{platform}</div>
      <div className="text-[11px] text-gray-600 mb-1">{syncType}</div>
      <div className="text-[11px] text-gray-500 mb-1">Status: {status}</div>
      <div className="text-xs text-gray-700 font-medium">{stat}</div>
    </div>
  );
}