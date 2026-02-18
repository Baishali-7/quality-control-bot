import { useState, useCallback } from "react";
import { Upload, ScanLine, XCircle, Camera } from "lucide-react";

const POSSIBLE_ISSUES = [
  "Minor surface scratch detected (Zone A2)",
  "Color inconsistency in sector B1 (ΔE: 2.3)",
  "Edge roughness exceeds tolerance by 0.02mm",
  "Micro-fracture detected at joint C4",
  "Label misalignment: 1.2° offset",
  "Coating thickness variance: ±0.05mm",
  "Thread pitch deviation: 0.01mm",
  "Surface contamination particles detected",
];

const ImageAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);

  // Default values
  const productType = "Electronics Assembly";
  const tolerance = 2;
  const strictMode = true;

  const generateResult = useCallback(() => {
    const baseConfidence = 85 + Math.random() * 14;
    const numIssues = strictMode
      ? Math.floor(Math.random() * 4) + 1
      : Math.floor(Math.random() * 3);

    const shuffled = [...POSSIBLE_ISSUES].sort(() => 0.5 - Math.random());
    const issues = shuffled.slice(0, numIssues);

    const adjustedConfidence = Math.max(
      70,
      baseConfidence - numIssues * 2 - (strictMode ? 3 : 0)
    );

    const threshold = strictMode ? 92 : 85;

    const status =
      adjustedConfidence >= threshold && numIssues <= Math.ceil(tolerance)
        ? "pass"
        : "fail";

    return {
      status,
      confidence: Math.round(adjustedConfidence * 10) / 10,
      issues,
    };
  }, [tolerance, strictMode]);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(selectedFile);
  };

  const analyze = () => {
    if (!file) return;

    setScanning(true);
    setProgress(0);
    setResult(null);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + Math.random() * 8 + 2);
      });
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      setTimeout(() => {
        setScanning(false);
        setResult(generateResult());
      }, 300);
    }, 2500);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex items-center justify-center p-14"
      id="visualizer"
    >
      {/* Main Card */}
      <div className="w-full max-w-lg">
        {/* Card Header - OUTSIDE the main box but attached */}
        <div className="mb-2 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Camera className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Vision Scanner Pro
            </h1>
            <p className="text-xs text-gray-500 font-mono">
              AI-Powered Quality Inspection System
            </p>
          </div>
        </div>

        {/* Main Component Box */}
        <div className="bg-gray-950/90 backdrop-blur-sm border border-cyan-500/20 rounded-2xl shadow-[0_0_50px_#22d3ee20] p-6 text-white">
          {/* Status Badge */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-xs font-mono text-gray-500">
                System Ready
              </span>
            </div>
            <div className="text-xs font-mono px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              v2.5.1
            </div>
          </div>

          {/* Product Info Section */}
          <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <ScanLine className="w-3 h-3" />
              Current Scan Configuration
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-gray-900/80 p-2 rounded-lg">
                <span className="text-gray-500 text-xs block">
                  Product Line
                </span>
                <span className="text-cyan-400 font-mono font-semibold">
                  {productType}
                </span>
              </div>
              <div className="bg-gray-900/80 p-2 rounded-lg">
                <span className="text-gray-500 text-xs block">Tolerance</span>
                <span className="text-cyan-400 font-mono font-semibold">
                  ±{tolerance}mm
                </span>
              </div>
              <div className="bg-gray-900/80 p-2 rounded-lg col-span-2">
                <span className="text-gray-500 text-xs block">
                  Inspection Mode
                </span>
                <span className="text-cyan-400 font-mono font-semibold">
                  {strictMode
                    ? "🔬 Strict Quality Control"
                    : "📊 Standard Inspection"}
                </span>
              </div>
            </div>
          </div>

          {/* Scanner Interface */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-cyan-400" />
              Image Scanner Interface
            </h3>

            {/* Upload Area */}
            {!preview ? (
              <div>
                <h4 className="text-xs font-medium text-gray-500 mb-2">
                  Upload Image
                </h4>
                <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-gray-700 rounded-xl cursor-pointer hover:border-cyan-400 transition-all bg-gray-900/50 hover:bg-gray-900/80 group">
                  <Upload className="w-8 h-8 text-gray-500 group-hover:text-cyan-400 mb-2 transition-colors" />
                  <span className="text-sm text-gray-400 group-hover:text-cyan-400 transition-colors">
                    Drop image or click to upload
                  </span>
                  <span className="text-xs text-gray-600 mt-1">
                    PNG, JPG up to 10MB
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>
              </div>
            ) : (
              <div>
                <h4 className="text-xs font-medium text-gray-500 mb-2">
                  Preview Image
                </h4>
                <div className="relative">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-xl border border-gray-800"
                  />
                  <button
                    onClick={() => {
                      setFile(null);
                      setPreview(null);
                      setResult(null);
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-gray-900 border border-gray-700 text-gray-400 hover:text-cyan-400 hover:border-cyan-400 transition-all"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Progress Section */}
            {scanning && (
              <div className="mt-4">
                <h4 className="text-xs font-medium text-gray-500 mb-2">
                  Scan Progress
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-gray-400">
                    <span>Analyzing {productType}...</span>
                    <span className="text-cyan-400">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_10px_#22d3ee] transition-all duration-200 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-600 text-center mt-1">
                    Detecting surface anomalies • Measuring tolerances •
                    Analyzing defects
                  </p>
                </div>
              </div>
            )}

            {/* Action Button */}
            {preview && !scanning && (
              <div className="mt-4">
                <h4 className="text-xs font-medium text-gray-500 mb-2">
                  Actions
                </h4>
                <button
                  onClick={analyze}
                  className="w-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400 py-3 rounded-xl flex items-center justify-center gap-2 hover:from-cyan-500/30 hover:to-blue-500/30 hover:shadow-[0_0_20px_#22d3ee70] transition-all font-semibold"
                >
                  <ScanLine className="w-5 h-5" />
                  Start Quality Analysis
                </button>
              </div>
            )}
          </div>

          {/* Results Section */}
          {result && !scanning && (
            <div className="mt-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
              <h3 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    result.status === "pass" ? "bg-green-400" : "bg-red-400"
                  } animate-pulse`}
                ></span>
                Analysis Results
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Status:</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono ${
                      result.status === "pass"
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {result.status === "pass" ? "✓ PASSED" : "✗ FAILED"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Confidence:</span>
                  <span className="text-cyan-400 font-mono font-bold">
                    {result.confidence}%
                  </span>
                </div>
                {result.issues.length > 0 && (
                  <div>
                    <span className="text-gray-400 text-sm">Issues Found:</span>
                    <ul className="mt-2 space-y-1">
                      {result.issues.map((issue, i) => (
                        <li
                          key={i}
                          className="text-xs text-gray-300 font-mono bg-gray-800/50 p-2 rounded-lg border border-gray-700"
                        >
                          ⚠️ {issue}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-gray-800 flex justify-between items-center">
            <p className="text-[10px] text-gray-600">
              © 2024 Vision Scanner Pro • v2.5.1
            </p>
            <p className="text-[10px] text-gray-600 font-mono">
              AI Accuracy: 99.7%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageAnalyzer;
