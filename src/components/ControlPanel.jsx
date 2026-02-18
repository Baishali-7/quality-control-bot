import { useState } from "react";
import {
  Settings,
  ToggleLeft,
  ToggleRight,
  Sliders,
  Gauge,
  Shield,
  Zap,
  Cpu,
} from "lucide-react";

const ControlPanel = () => {
  // Local state for the control panel
  const [productType, setProductType] = useState("Electronics");
  const [tolerance, setTolerance] = useState(2.5);
  const [strictMode, setStrictMode] = useState(true);

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center p-16"
      id="control"
    >
      {/* Main Container */}
      <div className="w-full max-w-lg">
        {/* Header - OUTSIDE the control panel */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30">
              <Settings className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                System Control Center
              </h1>
              <p className="text-xs text-gray-500 font-mono flex items-center gap-2">
                <Cpu className="w-3 h-3" />
                Quality Inspection Parameters • Real-time Configuration
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 border border-gray-800">
            <div className="flex items-center gap-1 mb-1">
              <Zap className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] text-gray-500">Mode</span>
            </div>
            <span className="text-xs font-bold text-cyan-400 block">
              {strictMode ? "Strict" : "Normal"}
            </span>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 border border-gray-800">
            <div className="flex items-center gap-1 mb-1">
              <Gauge className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] text-gray-500">Tolerance</span>
            </div>
            <span className="text-xs font-bold text-cyan-400 block">
              {tolerance}%
            </span>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 border border-gray-800">
            <div className="flex items-center gap-1 mb-1">
              <Shield className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] text-gray-500">Standard</span>
            </div>
            <span className="text-xs font-bold text-cyan-400 block">
              ISO 9001
            </span>
          </div>
        </div>

        {/* Main Control Panel */}
        <div className="bg-gray-950/90 backdrop-blur-sm border border-cyan-500/20 rounded-2xl shadow-[0_0_50px_#22d3ee20] p-6 space-y-6 text-white">
          {/* Panel Header */}
          <div className="flex items-center justify-between pb-2 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_6px_#22d3ee]" />
              <span className="font-mono text-sm">Control Panel</span>
            </div>
            <span className="text-xs font-mono text-gray-500 px-2 py-1 rounded-full bg-gray-900 border border-gray-800">
              v2.5.1
            </span>
          </div>

          {/* Product Type */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-3 h-3" />
                Product Type
              </label>
              <span className="text-[10px] text-gray-600">Required field</span>
            </div>

            <select
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-800 font-mono text-sm text-white focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_#22d3ee55] transition-all cursor-pointer appearance-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2322d3ee' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                backgroundPosition: "right 1rem center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "1.5em 1.5em",
                paddingRight: "2.5rem",
              }}
            >
              <option value="Electronics" className="bg-gray-900">
                📱 Electronics
              </option>
              <option value="Mechanical Parts" className="bg-gray-900">
                ⚙️ Mechanical Parts
              </option>
              <option value="Textiles" className="bg-gray-900">
                🧵 Textiles
              </option>
              <option value="Food Products" className="bg-gray-900">
                🍎 Food Products
              </option>
              <option value="Pharmaceuticals" className="bg-gray-900">
                💊 Pharmaceuticals
              </option>
              <option value="General" className="bg-gray-900">
                📦 General
              </option>
            </select>

            {/* Product Type Description */}
            <p className="text-[10px] text-gray-600 font-mono">
              Current selection:{" "}
              <span className="text-cyan-400">{productType}</span> • Optimized
              parameters applied
            </p>
          </div>

          {/* Tolerance Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Gauge className="w-3 h-3" />
                Defect Tolerance
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-gray-500">
                  Current:
                </span>
                <span className="text-sm font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  {tolerance.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="relative pt-2">
              <input
                type="range"
                min={0}
                max={5}
                step={0.1}
                value={tolerance}
                onChange={(e) => setTolerance(Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-gray-800 accent-cyan-400 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:shadow-[0_0_10px_#22d3ee] [&::-webkit-slider-thumb]:cursor-pointer"
              />

              {/* Slider Markers */}
              <div className="flex justify-between px-1 mt-2">
                {[0, 1, 2, 3, 4, 5].map((mark) => (
                  <div key={mark} className="flex flex-col items-center">
                    <div
                      className={`w-0.5 h-1 ${
                        mark <= tolerance ? "bg-cyan-400" : "bg-gray-700"
                      }`}
                    />
                    <span
                      className={`text-[8px] font-mono ${
                        mark <= tolerance ? "text-cyan-400" : "text-gray-700"
                      }`}
                    >
                      {mark}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between text-[10px] font-mono">
              <span className="text-gray-600 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-400"></span>
                0% (Zero defects)
              </span>
              <span className="text-gray-600 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-green-400"></span>
                5% (Lenient)
              </span>
            </div>
          </div>

          {/* Strict Mode Toggle */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-gray-500 uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-3 h-3" />
                Inspection Mode
              </label>
              <span className="text-[10px] text-gray-600">
                Quality standard
              </span>
            </div>

            <button
              onClick={() => setStrictMode(!strictMode)}
              className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all duration-300 ${
                strictMode
                  ? "border-cyan-400 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 shadow-[0_0_20px_#22d3ee40]"
                  : "border-gray-800 bg-gray-900 hover:border-gray-700"
              }`}
            >
              <div className="flex items-center gap-3">
                {strictMode ? (
                  <ToggleRight className="w-6 h-6 text-cyan-400 animate-pulse" />
                ) : (
                  <ToggleLeft className="w-6 h-6 text-gray-600" />
                )}

                <div className="text-left">
                  <span className="text-sm font-mono text-white block">
                    {strictMode ? "Strict Mode" : "Normal Mode"}
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    {strictMode
                      ? "Enhanced inspection with tighter tolerances"
                      : "Standard quality control process"}
                  </span>
                </div>
              </div>

              <div
                className={`text-right px-2 py-1 rounded text-[10px] font-mono ${
                  strictMode
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                    : "bg-gray-800 text-gray-500 border border-gray-700"
                }`}
              >
                {strictMode ? "ISO 9001:2024" : "Standard QC"}
              </div>
            </button>

            {/* Mode Benefits */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div
                className={`text-[10px] p-2 rounded border ${
                  strictMode
                    ? "border-cyan-500/30 bg-cyan-500/5 text-cyan-400"
                    : "border-gray-800 bg-gray-900/50 text-gray-500"
                }`}
              >
                ✓ 99.7% accuracy
              </div>
              <div
                className={`text-[10px] p-2 rounded border ${
                  strictMode
                    ? "border-cyan-500/30 bg-cyan-500/5 text-cyan-400"
                    : "border-gray-800 bg-gray-900/50 text-gray-500"
                }`}
              >
                ⚡ Real-time analysis
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="pt-4 mt-2 border-t border-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-xs font-mono text-gray-400">
                  System Ready
                </span>
              </div>
              <div className="flex gap-3">
                <span className="text-[10px] text-gray-600">
                  Last calibrated: 2min ago
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-mono hover:from-cyan-500/30 hover:to-blue-500/30 hover:shadow-[0_0_15px_#22d3ee55] transition-all">
            Apply Changes
          </button>
          <button className="px-4 py-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-400 text-sm font-mono hover:border-gray-700 hover:text-gray-300 transition-all">
            Reset to Default
          </button>
        </div>

        {/* Footer */}
        <div className="mt-4 flex justify-between items-center">
          <p className="text-[10px] text-gray-600 font-mono">
            © 2024 Control Center • v2.5.1
          </p>
          <div className="flex gap-3">
            <span className="text-[10px] text-gray-600">Settings</span>
            <span className="text-[10px] text-gray-600">Profile</span>
            <span className="text-[10px] text-gray-600">Help</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
