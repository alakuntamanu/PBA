import { AlertTriangle, MapPin, Shield, DollarSign, Clock, Smartphone } from 'lucide-react';

export default function CaseStudy() {
  return (
    <div className="bg-gradient-to-br from-red-950/30 to-orange-950/30 rounded-lg border-2 border-red-500/30 p-6">
      <div className="flex items-start gap-4 mb-6">
        <div className="bg-red-500/20 p-3 rounded-lg">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-1">🔴 LIVE CASE: SBI/HDFC Fraud Pattern Detected</h3>
          <p className="text-sm text-gray-400">Real-time detection of suspicious banking activity</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Normal Behavior */}
        <div className="bg-gray-900/50 rounded-lg p-4 border border-green-500/30">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-green-500" />
            <h4 className="font-semibold text-green-400">✅ Normal Behavior Pattern</h4>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gray-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Usual Location</p>
                <p className="text-sm text-white font-medium">Hyderabad</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <DollarSign className="w-4 h-4 text-gray-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Typical Transaction Amount</p>
                <p className="text-sm text-white font-medium">₹3,000 - ₹7,000</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-gray-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Usual Device</p>
                <p className="text-sm text-white font-medium">Mobile App - Android</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gray-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Transaction Pattern</p>
                <p className="text-sm text-white font-medium">Daytime, 2-3 per week</p>
              </div>
            </div>
          </div>
        </div>

        {/* Suspicious Activity */}
        <div className="bg-gray-900/50 rounded-lg p-4 border border-red-500/50">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h4 className="font-semibold text-red-400">🚨 Suspicious Activity Detected</h4>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-red-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">New Location</p>
                <p className="text-sm text-white font-medium">Delhi (800 km away) ⚠️</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <DollarSign className="w-4 h-4 text-red-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Transaction Amount</p>
                <p className="text-sm text-white font-medium">₹2,50,000 (50x normal) ⚠️</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-red-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Device Used</p>
                <p className="text-sm text-white font-medium">Internet Banking - Unknown Browser ⚠️</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-red-400 mt-1" />
              <div>
                <p className="text-xs text-gray-500">Additional Context</p>
                <p className="text-sm text-white font-medium">5 failed login attempts ⚠️</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detection Logic */}
      <div className="mt-6 bg-gray-900/70 rounded-lg p-4 border border-yellow-500/30">
        <h4 className="font-semibold text-yellow-400 mb-3">🧠 AI Detection Logic Applied:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-red-500/10 rounded p-3 border border-red-500/30">
            <p className="text-xs text-red-400 font-semibold mb-1">Location Mismatch (Risk: 88)</p>
            <p className="text-xs text-gray-400">Delhi ≠ Hyderabad</p>
          </div>
          <div className="bg-red-500/10 rounded p-3 border border-red-500/30">
            <p className="text-xs text-red-400 font-semibold mb-1">Sudden High Value (Risk: 85)</p>
            <p className="text-xs text-gray-400">₹2.5L &gt; 10x average</p>
          </div>
          <div className="bg-red-500/10 rounded p-3 border border-red-500/30">
            <p className="text-xs text-red-400 font-semibold mb-1">Failed Login Attempts (Risk: 92)</p>
            <p className="text-xs text-gray-400">5 attempts detected</p>
          </div>
        </div>
      </div>

      {/* System Response */}
      <div className="mt-4 bg-orange-500/10 rounded-lg p-4 border border-orange-500/50">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            SYSTEM ACTION
          </div>
          <p className="text-sm text-white">
            <span className="font-semibold">Transaction BLOCKED</span> • Customer SMS sent •
            Manual verification required • Security team alerted
          </p>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-4 p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
        <p className="text-xs text-blue-300">
          <strong>💡 How Real Banks Work:</strong> SBI/HDFC use similar rule-based + ML systems to detect fraud patterns.
          Your Java application implements the <strong>rule-based detection engine</strong> - the core educational prototype
          that processes transactions, applies polymorphic fraud rules, and generates alerts.
        </p>
      </div>
    </div>
  );
}
