import { X, ExternalLink } from "lucide-react";
import { Button } from "../ui/button";

export function CampaignDrillInDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;
  
  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 z-40" onClick={onClose} />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-[420px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white text-xs">H</div>
              <h2 className="text-gray-900">Q3 Finance Nurture</h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <p className="text-sm text-gray-500">Campaign performance for this audience.</p>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Section A - Summary */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="text-lg text-gray-900 mb-2">4.2% reply rate · 1.2k sent</div>
            <div className="space-y-1 text-sm text-gray-600">
              <div>Audience: Q4 Finance VPs in CA (Email {'>'} 0.95)</div>
              <div>Sent via: HubSpot · Last run: Oct 3, 2025</div>
            </div>
          </div>
          
          {/* Section B - Persona Breakdown */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Persona Breakdown</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
                <div className="flex-1">
                  <div className="text-sm text-gray-900">Value-Driven Decision Makers</div>
                  <div className="text-xs text-gray-600">Best performer</div>
                </div>
                <div className="text-sm text-indigo-700">6.1% reply</div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" />
                <div className="flex-1">
                  <div className="text-sm text-gray-900">Brand-Loyal Advocates</div>
                </div>
                <div className="text-sm text-gray-700">5.7% reply</div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
                <div className="flex-1">
                  <div className="text-sm text-gray-900">Deal-Driven Opportunists</div>
                </div>
                <div className="text-sm text-gray-700">3.4% reply</div>
              </div>
            </div>
          </div>
          
          {/* Section C - Lever Breakdown */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Lever Breakdown</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-violet-50 border border-violet-200 rounded-lg">
                <div>
                  <div className="text-sm text-gray-900">High Value-First Buyers</div>
                  <div className="text-xs text-gray-600">VALUE_SEEKER_SCORE ≥ 0.75</div>
                </div>
                <div className="text-sm text-violet-700">5.8% reply</div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm text-gray-900">Low Value-First Buyers</div>
                  <div className="text-xs text-gray-600">VALUE_SEEKER_SCORE {'<'} 0.75</div>
                </div>
                <div className="text-sm text-gray-700">2.1% reply</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
          <Button variant="outline" className="flex-1">
            Create lookalike segment
          </Button>
          <Button variant="outline" className="flex-1 gap-2">
            Open in HubSpot
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
